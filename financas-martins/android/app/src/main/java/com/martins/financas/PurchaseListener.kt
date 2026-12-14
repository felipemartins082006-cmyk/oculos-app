package com.martins.financas

import android.app.Notification
import android.content.Context
import android.service.notification.NotificationListenerService
import android.service.notification.StatusBarNotification
import org.json.JSONArray
import org.json.JSONObject
import java.io.File

/**
 * Registro automático de gastos: lê as notificações de compra e Pix que os bancos mostram
 * (só as que têm valor em R$ e falam de compra/pagamento). Elas ficam numa fila no próprio
 * celular; quando o app abre, a página transforma cada uma num lançamento.
 * Nada sai do celular por aqui.
 */
class PurchaseListener : NotificationListenerService() {

  override fun onNotificationPosted(sbn: StatusBarNotification) {
    runCatching {
      if (sbn.packageName == packageName || IGNORE.any { sbn.packageName.startsWith(it) }) return
      val ex = sbn.notification.extras
      val title = ex.getCharSequence(Notification.EXTRA_TITLE)?.toString().orEmpty()
      val text = (ex.getCharSequence(Notification.EXTRA_BIG_TEXT) ?: ex.getCharSequence(Notification.EXTRA_TEXT))?.toString().orEmpty()
      val all = "$title $text"
      // carteiras (Google Wallet, Samsung Wallet): a notificação é só "LOJA · R$ 12,50 com cartão ••1234"
      val wallet = WALLETS.any { sbn.packageName.startsWith(it) }
      if (!MONEY.containsMatchIn(all) || (!wallet && !WORDS.containsMatchIn(all.lowercase()))) return
      val label = runCatching { packageManager.getApplicationLabel(packageManager.getApplicationInfo(sbn.packageName, 0)).toString() }.getOrDefault(sbn.packageName)
      add(this, JSONObject().put("pkg", sbn.packageName).put("app", label).put("title", title).put("text", text).put("at", sbn.postTime))
    }
  }

  companion object {
    private val MONEY = Regex("""R\$\s?\d""")
    private val WORDS = Regex("compra|aprovad|pagamento|pago|pix|débito|debito|crédito|credito|transfer|gasto|cartão|cartao|receb|saque|enviou|enviado")
    // conversas e redes sociais nunca são lidas
    private val IGNORE = listOf("com.whatsapp", "org.telegram", "com.instagram", "com.facebook", "com.discord", "com.twitter", "com.zhiliaoapp", "com.google.android.gm", "com.microsoft.office.outlook", "com.snapchat")
    private val WALLETS = listOf("com.google.android.apps.walletnfcrel", "com.google.android.apps.wallet", "com.samsung.android.spay", "com.samsung.android.samsungpay")
    private const val MAX = 300

    fun file(ctx: Context) = File(ctx.filesDir, "notificacoes.json")

    @Synchronized
    fun add(ctx: Context, item: JSONObject) {
      val f = file(ctx)
      val arr = runCatching { JSONArray(f.readText()) }.getOrDefault(JSONArray())
      // a mesma notificação às vezes chega duas vezes (atualização): ignora repetida em 3 minutos
      for (i in 0 until arr.length()) {
        val o = arr.getJSONObject(i)
        if (o.optString("text") == item.optString("text") && o.optString("pkg") == item.optString("pkg") &&
            kotlin.math.abs(o.optLong("at") - item.optLong("at")) < 180_000) return
      }
      arr.put(item)
      while (arr.length() > MAX) arr.remove(0)
      f.writeText(arr.toString())
    }

    @Synchronized
    fun take(ctx: Context): String {
      val f = file(ctx)
      if (!f.exists()) return "[]"
      val t = f.readText()
      f.delete()
      return t.ifBlank { "[]" }
    }
  }
}
