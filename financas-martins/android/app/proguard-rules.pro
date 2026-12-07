# Métodos chamados pelo JavaScript da página
-keepclassmembers class com.martins.financas.MainActivity$Bridge {
    @android.webkit.JavascriptInterface <methods>;
}

# Login com Google (Credential Manager)
-if class androidx.credentials.CredentialManager
-keep class androidx.credentials.playservices.** { *; }
