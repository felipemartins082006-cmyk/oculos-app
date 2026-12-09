package com.martins.financas

import android.annotation.SuppressLint
import android.graphics.Color
import android.os.Build
import android.content.Intent
import android.net.Uri
import android.provider.DocumentsContract
import org.json.JSONObject
import android.os.Bundle
import android.provider.OpenableColumns
import android.view.ViewGroup
import android.webkit.JavascriptInterface
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.biometric.BiometricManager
import androidx.credentials.CredentialManager
import androidx.credentials.CustomCredential
import androidx.credentials.GetCredentialRequest
import androidx.lifecycle.lifecycleScope
import com.google.android.libraries.identity.googleid.GetSignInWithGoogleOption
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential
import kotlinx.coroutines.launch
import androidx.biometric.BiometricPrompt
import androidx.core.content.ContextCompat
import androidx.fragment.app.FragmentActivity
import androidx.activity.OnBackPressedCallback
import androidx.activity.SystemBarStyle
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.contract.ActivityResultContracts
import android.util.Base64
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.webkit.WebViewAssetLoader

/**
 * O app é a versão web (pasta financas-martins/) rodando dentro de um WebView,
 * servida a partir do próprio APK. Os dados ficam salvos no celular (a internet só é usada para
 * enviar o código de verificação por e-mail, quando a pessoa liga essa etapa).
 */
class MainActivity : FragmentActivity() {

  private lateinit var web: WebView

  // Seleção de extratos (vários arquivos de uma vez)
  private var filesCallback: ValueCallback<Array<Uri>>? = null
  // Pasta do backup automático semanal (escolhida uma vez; o Android lembra a permissão)
  private val prefs by lazy { getSharedPreferences("backup", MODE_PRIVATE) }
  private val pickFolder =
      registerForActivityResult(ActivityResultContracts.OpenDocumentTree()) { uri ->
        var name: String? = null
        if (uri != null) {
          runCatching {
            contentResolver.takePersistableUriPermission(
                uri, Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_GRANT_WRITE_URI_PERMISSION)
            prefs.edit().putString("tree", uri.toString()).apply()
            name = folderName(uri) ?: "pasta escolhida"
          }
        }
        web.evaluateJavascript("window.appFolderPicked && appFolderPicked(${JSONObject.quote(name ?: "")} || null)", null)
      }

  private fun folderName(tree: Uri): String? {
    val doc = DocumentsContract.buildDocumentUriUsingTree(tree, DocumentsContract.getTreeDocumentId(tree))
    contentResolver.query(doc, arrayOf(DocumentsContract.Document.COLUMN_DISPLAY_NAME), null, null, null)?.use {
      if (it.moveToFirst()) return it.getString(0)
    }
    return null
  }

  // Foto tirada na hora (câmera) para anexar a um gasto
  private var photoUri: Uri? = null
  private val takePhoto =
      registerForActivityResult(ActivityResultContracts.TakePicture()) { ok ->
        val u = photoUri
        filesCallback?.onReceiveValue(if (ok && u != null) arrayOf(u) else null)
        filesCallback = null
      }

  private val pickFiles =
      registerForActivityResult(ActivityResultContracts.OpenMultipleDocuments()) { uris ->
        filesCallback?.onReceiveValue(uris.toTypedArray())
        filesCallback = null
      }

  // Salvar backup / planilha: o Android pergunta onde guardar
  private var pendingContent: ByteArray? = null
  private var pendingMime = "application/octet-stream"
  private val createDoc =
      registerForActivityResult(ActivityResultContracts.CreateDocument("*/*")) { uri ->
        val content = pendingContent
        pendingContent = null
        if (uri == null || content == null) return@registerForActivityResult
        val ok =
            runCatching {
                  contentResolver.openOutputStream(uri)!!.use { it.write(content) }
                }
                .isSuccess
        web.evaluateJavascript("window.appSaved && appSaved($ok)", null)
      }

  @SuppressLint("SetJavaScriptEnabled")
  override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    // App sempre escuro: ícones claros na barra de status
    enableEdgeToEdge(
        statusBarStyle = SystemBarStyle.dark(Color.TRANSPARENT),
        navigationBarStyle = SystemBarStyle.dark(Color.TRANSPARENT),
    )
    if (Build.VERSION.SDK_INT >= 29) window.isNavigationBarContrastEnforced = false

    web = WebView(this)
    web.layoutParams =
        ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT)
    web.setBackgroundColor(getColor(R.color.page))
    setContentView(web)
    hideNavigationBar()

    // Barras do sistema e teclado: a página fica sempre na área visível
    ViewCompat.setOnApplyWindowInsetsListener(web) { v, insets ->
      val bars =
          insets.getInsets(
              WindowInsetsCompat.Type.systemBars() or
                  WindowInsetsCompat.Type.displayCutout() or
                  WindowInsetsCompat.Type.ime())
      v.setPadding(bars.left, bars.top, bars.right, bars.bottom)
      WindowInsetsCompat.CONSUMED
    }

    // o toque longo fica com o app (selecionar vários no extrato), não com a seleção de texto do sistema
    web.setOnLongClickListener { true }
    web.isLongClickable = false
    web.isHapticFeedbackEnabled = false
    web.settings.apply {
      javaScriptEnabled = true
      domStorageEnabled = true // localStorage: onde ficam os lançamentos
      allowFileAccess = false
      allowContentAccess = true
      cacheMode = WebSettings.LOAD_NO_CACHE
      textZoom = 100
      setSupportZoom(false)
    }

    // Serve os arquivos do APK num endereço https fixo, para o armazenamento ficar sempre no mesmo lugar
    val loader =
        WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()
    web.webViewClient =
        object : WebViewClient() {
          override fun shouldInterceptRequest(
              view: WebView,
              request: WebResourceRequest,
          ): WebResourceResponse? = loader.shouldInterceptRequest(request.url)

          // A página não navega para fora do app (exceto o link do app autenticador)
          override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
            if (request.url.scheme == "otpauth") runCatching { startActivity(Intent(Intent.ACTION_VIEW, request.url)) }
            return request.url.host != WebViewAssetLoader.DEFAULT_DOMAIN
          }

          override fun onPageFinished(view: WebView, url: String) {
            pageReady = true
            deliverPendingFile()
          }
        }

    web.webChromeClient =
        object : WebChromeClient() {
          override fun onShowFileChooser(
              webView: WebView,
              callback: ValueCallback<Array<Uri>>,
              params: FileChooserParams,
          ): Boolean {
            filesCallback?.onReceiveValue(null)
            filesCallback = callback
            // qualquer arquivo pode ser escolhido: o app confere o conteúdo (extrato ou backup)
            val image = params.acceptTypes.any { it.startsWith("image") }
            if (image && params.isCaptureEnabled) {
              val ok = runCatching {
                val dir = java.io.File(cacheDir, "fotos").apply { mkdirs() }
                dir.listFiles()?.forEach { it.delete() }
                val f = java.io.File(dir, "foto-${System.currentTimeMillis()}.jpg")
                photoUri = androidx.core.content.FileProvider.getUriForFile(this@MainActivity, "$packageName.fotos", f)
                takePhoto.launch(photoUri!!)
              }.isSuccess
              if (!ok) filesCallback = null
              return ok
            }
            val types = if (image) arrayOf("image/*") else arrayOf("*/*")
            runCatching { pickFiles.launch(types) }
                .onFailure {
                  filesCallback = null
                  return false
                }
            return true
          }
        }

    web.addJavascriptInterface(Bridge(), "Android")

    // Voltar: fecha janelas e volta ao Panorama antes de sair do app
    onBackPressedDispatcher.addCallback(
        this,
        object : OnBackPressedCallback(true) {
          override fun handleOnBackPressed() {
            web.evaluateJavascript("window.appBack ? appBack() : false") { handled ->
              if (handled != "true") {
                isEnabled = false
                onBackPressedDispatcher.onBackPressed()
                isEnabled = true
              }
            }
          }
        })

    // garante que o backup de 12 em 12 horas continua agendado
    if (prefs.getBoolean("auto", false) && prefs.getString("tree", null) != null) BackupWorker.schedule(this)

    handleOpenIntent(intent)
    if (savedInstanceState != null) web.restoreState(savedInstanceState)
    else web.loadUrl("https://${WebViewAssetLoader.DEFAULT_DOMAIN}/assets/web/index.html")
  }

  // Esconde a barra de navegação do Android (voltar / início / recentes).
  // Ela reaparece por um instante ao deslizar o dedo a partir da borda de baixo.
  private fun hideNavigationBar() {
    WindowCompat.getInsetsController(window, window.decorView).apply {
      systemBarsBehavior = WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
      hide(WindowInsetsCompat.Type.navigationBars())
      isAppearanceLightStatusBars = false
    }
  }

  // Ao voltar para o app, a página lança os gastos que chegaram por notificação
  override fun onResume() {
    super.onResume()
    if (::web.isInitialized) web.evaluateJavascript("window.appNotifs && appNotifs()", null)
  }

  override fun onWindowFocusChanged(hasFocus: Boolean) {
    super.onWindowFocusChanged(hasFocus)
    if (hasFocus) hideNavigationBar()
  }

  // ---- Arquivo aberto de fora ("Abrir com Finanças" / compartilhar com o app) ----
  private var pageReady = false
  private var pendingFile: Pair<String, String>? = null

  override fun onNewIntent(intent: Intent) {
    super.onNewIntent(intent)
    setIntent(intent)
    handleOpenIntent(intent)
  }

  private fun handleOpenIntent(intent: Intent?) {
    val uri: Uri =
        when (intent?.action) {
          Intent.ACTION_VIEW -> intent.data
          Intent.ACTION_SEND ->
              if (Build.VERSION.SDK_INT >= 33) intent.getParcelableExtra(Intent.EXTRA_STREAM, Uri::class.java)
              else @Suppress("DEPRECATION") intent.getParcelableExtra(Intent.EXTRA_STREAM)
          else -> null
        } ?: return
    runCatching {
          var name = "arquivo"
          contentResolver.query(uri, arrayOf(OpenableColumns.DISPLAY_NAME), null, null, null)?.use {
            if (it.moveToFirst()) it.getString(0)?.let { n -> name = n }
          }
          val bytes = contentResolver.openInputStream(uri)!!.use { it.readBytes() }
          if (bytes.size > 40 * 1024 * 1024) error("arquivo grande demais")
          pendingFile = name to String(bytes, Charsets.UTF_8)
        }
        .onFailure { pendingFile = null }
    deliverPendingFile()
  }

  private fun deliverPendingFile() {
    val (name, text) = pendingFile ?: return
    if (!pageReady) return
    pendingFile = null
    web.evaluateJavascript(
        "window.appOpenFile ? appOpenFile(${JSONObject.quote(name)}, ${JSONObject.quote(text)}) : 0", null)
  }

  override fun onSaveInstanceState(outState: Bundle) {
    super.onSaveInstanceState(outState)
    web.saveState(outState)
  }

  private val BIO = BiometricManager.Authenticators.BIOMETRIC_WEAK

  inner class Bridge {
    @JavascriptInterface
    fun saveFile(name: String, mime: String, content: String) {
      save(name, mime, content.toByteArray(Charsets.UTF_8))
    }

    // Planilha Excel (binária) vem da página em base64
    @JavascriptInterface
    fun saveBase64(name: String, mime: String, base64: String) {
      save(name, mime, Base64.decode(base64, Base64.DEFAULT))
    }

    @JavascriptInterface
    fun pickBackupFolder() {
      runOnUiThread { runCatching { pickFolder.launch(null) } }
    }

    // Grava um arquivo novo na pasta escolhida. Devolve false se a pasta sumiu ou perdeu a permissão.
    @JavascriptInterface
    fun writeBackup(name: String, content: String): Boolean = BackupWorker.write(this@MainActivity, content)

    // Cópia atualizada dos dados, para o backup de 12 em 12 horas funcionar com o app fechado
    @JavascriptInterface
    fun stashBackup(content: String) {
      runCatching {
        val f = BackupWorker.snapshot(this@MainActivity)
        val tmp = java.io.File(f.parentFile, f.name + ".tmp")
        tmp.writeText(content, Charsets.UTF_8)
        tmp.renameTo(f)
      }
    }

    // Liga/desliga o backup automático feito pelo sistema (a cada 12 horas)
    @JavascriptInterface
    fun setAutoBackup(on: Boolean) {
      prefs.edit().putBoolean("auto", on).apply()
      if (on) BackupWorker.schedule(this@MainActivity) else BackupWorker.cancel(this@MainActivity)
    }

    // Biometria do celular (digital ou rosto, o que estiver cadastrado): "ok", "none" (sem sensor) ou "unenrolled"
    @JavascriptInterface
    fun bioStatus(): String =
        when (BiometricManager.from(this@MainActivity).canAuthenticate(BIO)) {
          BiometricManager.BIOMETRIC_SUCCESS -> "ok"
          BiometricManager.BIOMETRIC_ERROR_NONE_ENROLLED -> "unenrolled"
          else -> "none"
        }

    // Mostra a janela de biometria do sistema; a resposta volta em window.onBio(id, ok, mensagem)
    @JavascriptInterface
    fun bioAuth(id: String, title: String, subtitle: String) {
      runOnUiThread {
        fun reply(ok: Boolean, msg: String) =
            web.evaluateJavascript("window.onBio && onBio(${JSONObject.quote(id)}, $ok, ${JSONObject.quote(msg)})", null)
        runCatching {
          val prompt =
              BiometricPrompt(
                  this@MainActivity,
                  ContextCompat.getMainExecutor(this@MainActivity),
                  object : BiometricPrompt.AuthenticationCallback() {
                    override fun onAuthenticationSucceeded(result: BiometricPrompt.AuthenticationResult) = reply(true, "")
                    override fun onAuthenticationError(code: Int, err: CharSequence) = reply(false, err.toString())
                  })
          val info =
              BiometricPrompt.PromptInfo.Builder()
                  .setTitle(title)
                  .setSubtitle(subtitle)
                  .setAllowedAuthenticators(BIO)
                  .setNegativeButtonText("Cancelar")
                  .build()
          prompt.authenticate(info)
        }.onFailure { reply(false, it.message ?: "Biometria indisponível") }
      }
    }

    // Login com Google pela conta do próprio Android; o token volta em window.onGoogle(id, token, erro)
    @JavascriptInterface
    fun googleSignIn(clientId: String, id: String) {
      runOnUiThread {
        fun reply(token: String?, err: String?) =
            web.evaluateJavascript(
                "window.onGoogle && onGoogle(${JSONObject.quote(id)}, ${if (token == null) "null" else JSONObject.quote(token)}, ${if (err == null) "null" else JSONObject.quote(err)})", null)
        if (clientId.isBlank()) { reply(null, "Login com Google ainda não configurado"); return@runOnUiThread }
        lifecycleScope.launch {
          runCatching {
            val option = GetSignInWithGoogleOption.Builder(clientId).build()
            val req = GetCredentialRequest.Builder().addCredentialOption(option).build()
            val cred = CredentialManager.create(this@MainActivity).getCredential(this@MainActivity, req).credential
            if (cred is CustomCredential && cred.type == GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_CREDENTIAL)
                GoogleIdTokenCredential.createFrom(cred.data).idToken
            else null
          }.onSuccess { reply(it, if (it == null) "Conta Google não reconhecida" else null) }
              .onFailure { reply(null, if (it.javaClass.simpleName.contains("Cancel")) "Login cancelado" else "Não consegui entrar com o Google") }
        }
      }
    }

    // Registro automático pelas notificações do banco
    @JavascriptInterface
    fun notifStatus(): String {
      // versão "normal" do APK: não tem o leitor de notificações
      val has = runCatching { packageManager.getServiceInfo(android.content.ComponentName(this@MainActivity, PurchaseListener::class.java), 0) }.isSuccess
      if (!has) return "none"
      return if (androidx.core.app.NotificationManagerCompat.getEnabledListenerPackages(this@MainActivity).contains(packageName)) "on" else "off"
    }

    @JavascriptInterface
    fun openNotifSettings() {
      runOnUiThread {
        runCatching { startActivity(Intent(android.provider.Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS)) }
      }
    }

    // Entrega as notificações de compra guardadas e limpa a fila
    @JavascriptInterface
    fun takeNotifs(): String = runCatching { PurchaseListener.take(this@MainActivity) }.getOrDefault("[]")

    // Quando foi o último backup automático (milissegundos; 0 = nunca)
    @JavascriptInterface
    fun lastAutoBackup(): Double = prefs.getLong("lastAuto", 0L).toDouble()

    private fun save(name: String, mime: String, bytes: ByteArray) {
      runOnUiThread {
        pendingContent = bytes
        pendingMime = mime
        createDoc.launch(name)
      }
    }
  }
}
