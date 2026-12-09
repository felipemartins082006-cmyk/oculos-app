# Ligar a nuvem do Finanças Martins (login com Google e e-mail)

A nuvem usa o **Firebase**, um serviço do Google. Ele guarda as contas e os dados de cada pessoa.
**Seu computador não vira servidor**: tudo fica no Google, no **plano gratuito (Spark)**, que não pede cartão.

Você faz isso **uma vez só**, de preferência no computador (as telas do Firebase são grandes). Leva uns 15 minutos.
No fim, você me manda dois textos (passo 6) e eu ligo tudo no app.

---

## 1. Criar o projeto

1. Entre em **console.firebase.google.com** com a sua conta Google.
2. Clique em **Criar um projeto** (ou "Adicionar projeto").
3. Nome: `financas-martins` → **Continuar**.
4. Google Analytics: **desligue** → **Criar projeto** → **Continuar**.

## 2. Registrar o site

1. Na página inicial do projeto, clique no ícone **`</>`** (Web).
2. Apelido: `site`. **Não** marque "Firebase Hosting". Clique em **Registrar app**.
3. Vai aparecer um bloco assim. **Copie e guarde** (é o primeiro texto que você vai me mandar):

   ```js
   const firebaseConfig = {
     apiKey: "AIza...",
     authDomain: "financas-martins-xxxx.firebaseapp.com",
     projectId: "financas-martins-xxxx",
     storageBucket: "...",
     messagingSenderId: "...",
     appId: "1:...:web:..."
   };
   ```
4. Clique em **Continuar no console**.

## 3. Ligar os tipos de login

1. No menu da esquerda: **Criação (Build) → Authentication → Vamos começar**.
2. Aba **Método de login**:
   - **E-mail/senha** → ative a primeira chave → **Salvar**. (Serve para Gmail, UOL, Outlook, Hotmail, qualquer e-mail.)
   - **Google** → ative → escolha seu e-mail de suporte → **Salvar**.
     Depois de salvar, abra o **Google** de novo e toque em **Configuração do SDK da Web**:
     copie o **ID do cliente da Web** (termina em `.apps.googleusercontent.com`). Esse é o **segundo texto** que você vai me mandar.
3. Aba **Configurações → Domínios autorizados → Adicionar domínio**:
   `felipemartins082006-cmyk.github.io` → **Adicionar**.

## 4. Criar o banco de dados

1. Menu da esquerda: **Criação (Build) → Firestore Database → Criar banco de dados**.
2. Local: **southamerica-east1 (São Paulo)** → **Avançar**.
3. Escolha **Iniciar no modo de produção** → **Criar**.
4. Abra a aba **Regras**, apague tudo o que estiver lá e cole isto:

   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /users/{uid}/{document=**} {
         allow read, write: if request.auth != null && request.auth.uid == uid;
       }
     }
   }
   ```
5. Clique em **Publicar**.

Essas regras garantem que **cada pessoa só enxerga os próprios dados**. Nem você, como dono do app, vê os dados dos outros pelo app.

## 5. Registrar o aplicativo Android (para o login com Google no APK)

1. Clique na **engrenagem** ao lado de "Visão geral do projeto" → **Configurações do projeto**.
2. Desça até **Seus apps → Adicionar app → Android**.
3. Nome do pacote: `com.martins.financas`
4. Apelido: `apk`
5. Certificado de assinatura SHA-1 (copie exatamente):

   ```
   EE:2A:B7:49:DF:6C:82:9B:36:16:D0:63:47:76:57:28:7E:14:CC:61
   ```
6. **Registrar app**. O arquivo `google-services.json` **não** precisa ser baixado: pode pular até o fim.

## 6. Me mandar os dois textos

Mande aqui na conversa:

1. O bloco **firebaseConfig** (passo 2).
2. O **ID do cliente da Web** (passo 3).

Esses dados **não são senhas**: são o "endereço" do seu projeto, e ficam visíveis em qualquer site que usa Firebase.
A proteção é feita pelas regras do passo 4. **Nunca** mande a senha da sua conta Google.

Com isso eu coloco no app, gero o APK novo e atualizo o site.

---

## Opcional: login com a conta Microsoft (Outlook/Hotmail)

Quem usa Outlook ou Hotmail **já consegue entrar** pelo "E-mail e senha".
O botão "Entrar com Microsoft" exige um cadastro a mais no portal da Microsoft (Azure). Se um dia você quiser, é só me pedir que eu te passo o passo a passo.

## Quanto custa

O plano gratuito aguenta folgado o uso de uma família e de amigos:

- 1 GB de dados guardados;
- 50 mil leituras e 20 mil gravações por dia.

Cada foto de gasto fica com uns 20 KB depois de reduzida pelo app. Se um dia passar do limite, o Firebase **não cobra sozinho**: ele só para de aceitar até o dia seguinte. O app continua funcionando no celular e sobe tudo depois.
