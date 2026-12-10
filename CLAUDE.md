# Pierrot — reglas para Claude

Pierrot es una app sin fines de lucro para puntuar murgas del Carnaval de Montevideo entre amigos. La hacen dos personas, cada una con su propio Claude sobre este repo.

## Forma de trabajo

- Nunca hagas commits en `main`. Creá una rama con nombre descriptivo en español (`fichas-la-justa`, `backend-supabase`) y abrí un pull request al terminar.
- Antes de empezar, traé lo último de `main`.
- Un pull request = un tema. Describí en el PR qué cambió y cómo probarlo.
- No borres trabajo del otro sin que la persona con la que hablás lo pida explícitamente.

## Idioma y tono

- Todo en español rioplatense: textos de la app, comentarios, commits, PRs.
- Voseo ("puntuá", "elegí"), sin "che". Tono de barra de carnaval: cálido, con humor, sin forzar lunfardo.
- Vocabulario de murga sin explicar de más: saludo, cuplé, popurrí, retirada, tablado, coro, batería, Liguilla, Prueba de Admisión.

## Datos de murgas (`app/fichas.js`)

- Ningún dato sin fuente. Cada ficha lista sus fuentes en `src`, con claves de `FU`.
- No inventes integrantes, años ni puntajes. Si algo no se sabe, se dice que no se sabe.
- Cuando las fuentes no coinciden, se muestran las dos versiones (ver fundación de Patos Cabreros).
- Los planteles 2027 no están publicados: los nombres son de temporadas recientes y la app lo aclara.
- Títulos: `"1989c"` = primer premio compartido. Fuente base: lista de ganadores de DAECPU.

## Diseño

- La app se usa casi siempre en el celular: diseñá primero para 375 px de ancho, después para escritorio.
- Seguí la marca de `brand/README.md`: colores, tipografías (Bowlby One + Archivo) y uso del logo. No inventes colores nuevos sin agregarlos ahí.
- Áreas táctiles de 44 px como mínimo. Contraste de texto 4.5:1.
- El logo no se redibuja a mano: se usa lo que está en `brand/logo/` o se regenera con `brand/herramientas/`.

## Usuarios y privacidad

- En la app cada uno se ve solo por su nombre de usuario (`perfiles.usuario`, único sin distinguir mayúsculas). No guardes ni muestres el nombre, la foto ni el mail de Google.
- Sin publicidad ni rastreo: no agregues analíticas ni SDKs de terceros sin que el dueño lo pida. Si cambia lo que se guarda, actualizá `app/privacidad.html`.

## Reglas del concurso que usa la app

Puntajes de 1 a 24 por sub-rubro (la app permite 0 como "sin puntuar"). Pesos efectivos, siguiendo el reglamento DAECPU 2026: Voces y arreglos ×8, Musicalidad ×4, Textos ×8, Interpretación ×4, Puesta en escena ×2, Acción escénica ×2, Vestuario ×2, Maquillaje ×1, Visión global ×14. Máximo 1080 por rueda. Ruedas: 1ª, 2ª y Liguilla.

## Cuándo se puede puntuar

- Solo se puntúan murgas que ya salieron: desde las 20:00 (hora de Montevideo) de la noche en que actúan y durante 24 horas. Antes y después, el voto queda de solo lectura.
- La regla vive en la base (`privado.voto_abierto`, usada por las reglas de acceso de `votos`) y la app la repite para mostrarla. Si se cambia la hora o la duración, hay que cambiar las dos: la migración y las constantes `APERTURA` y `VENTANA_H` de `app/index.html`.
- El calendario tiene dos tablas: `etapas` (cada noche: fecha, fecha original, si está suspendida, nota) y `fixture` (qué murga sale en qué etapa y en qué orden). La votación sigue a la etapa: si se mueve o se suspende, se corre sola.
- Las suspensiones y reprogramaciones se hacen desde la app: «Murgas» → «Calendario» → «Reprogramar» (con la opción de correr también las etapas siguientes). Solo pueden los mails de `privado.editores`; hoy, jqnorg@gmail.com. Sumar o sacar editores solo a pedido explícito del dueño del proyecto, con una migración.
- Cuando DAECPU publique la segunda rueda o la Liguilla, se cargan sus etapas y su fixture con una migración nueva en `supabase/migrations/`, citando la fuente en un comentario. Los nombres de murga tienen que ser idénticos a los de `app/fichas.js`.
