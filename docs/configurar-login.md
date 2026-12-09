# Configurar el ingreso con Google

La base de datos ya está creada en Supabase (proyecto **pierrot**, región São Paulo) con las tablas, las reglas de acceso y las funciones de grupos (`supabase/migrations/`). Lo que falta son tres configuraciones que solo puede hacer el dueño de las cuentas, desde el navegador.

## 1. Publicar la app (Cloudflare Pages)

Google necesita una dirección web fija a la que volver después del login.

1. En el panel de Cloudflare: **Workers & Pages → Create → Pages → Connect to Git**.
2. Elegí el repo `jqnorg/pierrot`.
3. Configuración: *Framework preset* **None**, *Build command* vacío, *Build output directory* **`app`**.
4. Guardá. Queda en `https://pierrot.pages.dev` (o el nombre que Cloudflare asigne). Cada merge a `main` se publica solo, y cada pull request tiene su propia dirección de prueba.

## 2. Crear el cliente de Google

1. Entrá a [console.cloud.google.com](https://console.cloud.google.com) y creá un proyecto nuevo llamado **Pierrot**.
2. **APIs y servicios → Pantalla de consentimiento de OAuth**: tipo *Externo*, nombre de la app **Pierrot**, tu mail de contacto, logo `brand/logo/pierrot-icon-512.png`. Alcances: solo `email`, `profile` y `openid`.
3. **Credenciales → Crear credenciales → ID de cliente de OAuth → Aplicación web**.
   - *Orígenes de JavaScript autorizados*: la dirección de Cloudflare (por ejemplo `https://pierrot.pages.dev`).
   - *URI de redireccionamiento autorizados*: `https://agokhocpvccmnhvjwrzs.supabase.co/auth/v1/callback`
4. Copiá el **ID de cliente** y el **secreto**.

## 3. Activar Google en Supabase

1. En [supabase.com/dashboard](https://supabase.com/dashboard), proyecto **pierrot** → **Authentication → Sign In / Providers → Google**.
2. Activalo y pegá el ID de cliente y el secreto. Guardá.
3. **Authentication → URL Configuration**:
   - *Site URL*: la dirección de Cloudflare.
   - *Redirect URLs*: la dirección de Cloudflare y también `https://*.pierrot.pages.dev/**` (para las direcciones de prueba de cada pull request).
4. En **Sign In / Providers**, dejá desactivado todo lo demás (mail, teléfono, etc.): Pierrot entra solo con Google.

Con eso, el botón «Continuar con Google» funciona. Mientras la pantalla de consentimiento esté en modo *Prueba*, solo pueden entrar los mails que agregues como usuarios de prueba en Google Cloud; para abrirla a todos, tocá **Publicar app** en esa pantalla.

## Qué no hace falta tocar

- La clave de `app/config.js` es la clave *publicable* de Supabase: es pública a propósito. Lo que protege los datos son las reglas de acceso de la base.
- La clave secreta de Supabase (*service role*) **nunca** va al repo.
