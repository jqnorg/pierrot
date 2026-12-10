# Hoja de ruta: de la web a las tiendas

Hoy Pierrot es una página que vive como artifact de Claude. Para estar en App Store y Google Play faltan estas etapas, en este orden.

## 1. Backend propio ✅

Hecho: Supabase con perfiles, grupos, integrantes y votos, reglas de acceso y tiempo real (`supabase/migrations/`).

## 2. Cuentas y grupos

- ✅ Entrar con Google (falta activarlo: [configurar-login.md](configurar-login.md)).
- ✅ Crear un grupo, compartir código o enlace, unirse, cambiar de grupo, salir.
- ✅ Nombre de usuario único: en la app nadie ve tu nombre real ni tu mail.
- ✅ Borrar la cuenta desde la app (Apple lo exige si hay cuentas). Los grupos que creaste pasan a quien esté hace más tiempo.
- ⬜ En iOS, Apple pide ofrecer también «Iniciar sesión con Apple» cuando la app tiene login con Google. Hay que sumarlo antes de mandarla al App Store.

## 3. App instalable

Empaquetar la web con **Capacitor** para iOS y Android. Ojo con la regla de Apple sobre "funcionalidad mínima": una web metida en una app puede ser rechazada. Ayuda sumar cosas propias de app, por ejemplo notificaciones (aviso de qué murgas salen esa noche) y funcionar sin conexión en el Teatro de Verano.

## 4. Lo que piden las tiendas

- **Cuentas de desarrollador:** Apple cobra US$ 99 por año; Google Play, US$ 25 una sola vez. Apple exonera el pago solo a organizaciones sin fines de lucro registradas, no a personas.
- **Google Play, cuentas personales nuevas:** antes de publicar hay que hacer una prueba cerrada con 12 personas durante 14 días seguidos. La barra de amigos sirve para eso.
- **Política de privacidad** publicada en una web (qué datos guardamos y cómo borrarlos): ✅ `app/privacidad.html`. Falta el mail de contacto.
- **Íconos y capturas:** el ícono ya está en `brand/logo/`; faltan capturas de pantalla para cada tamaño de teléfono.

## 5. Contenido

- Mantener `app/fichas.js` al día durante el carnaval (resultados por rueda, menciones).
- Ojo con nombres e imágenes: no usar logos de murgas ni fotos sin permiso.
