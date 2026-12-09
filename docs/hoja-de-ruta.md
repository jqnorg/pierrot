# Hoja de ruta: de la web a las tiendas

Hoy Pierrot es una página que vive como artifact de Claude. Para estar en App Store y Google Play faltan estas etapas, en este orden.

## 1. Backend propio

Los votos hoy se guardan en la base de datos del artifact (`window.claude`), que solo existe dentro de Claude. Hay que reemplazarla por un servicio propio. Propuesta: **Supabase** (base Postgres con tiempo real y cuentas de usuario; el plan gratis alcanza de sobra).

- Tabla `votos` con la misma forma que hoy: persona, rueda, murga, puntajes por rubro, comentario.
- Suscripción en tiempo real para que el ranking se actualice solo, como ahora.
- Reglas de acceso: cada uno escribe solo sus votos.

## 2. Barras y cuentas

Hoy la lista de amigos está fija en el código. En una app pública cada grupo necesita su propia barra:

- Entrar con Apple, Google o un enlace por mail.
- Crear una barra y compartir un código o enlace de invitación.
- Cada barra ve solo sus votos.
- Borrar la cuenta desde la app (Apple lo exige si hay cuentas).

## 3. App instalable

Empaquetar la web con **Capacitor** para iOS y Android. Ojo con la regla de Apple sobre "funcionalidad mínima": una web metida en una app puede ser rechazada. Ayuda sumar cosas propias de app, por ejemplo notificaciones (aviso de qué murgas salen esa noche) y funcionar sin conexión en el Teatro de Verano.

## 4. Lo que piden las tiendas

- **Cuentas de desarrollador:** Apple cobra US$ 99 por año; Google Play, US$ 25 una sola vez. Apple exonera el pago solo a organizaciones sin fines de lucro registradas, no a personas.
- **Google Play, cuentas personales nuevas:** antes de publicar hay que hacer una prueba cerrada con 12 personas durante 14 días seguidos. La barra de amigos sirve para eso.
- **Política de privacidad** publicada en una web (qué datos guardamos y cómo borrarlos).
- **Íconos y capturas:** el ícono ya está en `brand/logo/`; faltan capturas de pantalla para cada tamaño de teléfono.

## 5. Contenido

- Mantener `app/fichas.js` al día durante el carnaval (resultados por rueda, menciones).
- Ojo con nombres e imágenes: no usar logos de murgas ni fotos sin permiso.
