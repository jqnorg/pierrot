<p align="center"><img src="brand/logo/pierrot-lockup.svg" alt="Pierrot" width="420"></p>

# Pierrot

App para vivir el concurso de murgas del Carnaval de Montevideo con tu barra: cada uno puntúa las murgas como si fuera jurado, rubro por rubro y del 1 al 24, y la app arma tu ranking, el de los demás y el general. Además tiene una ficha de cada murga del concurso 2027: títulos, resultados recientes, historia, gente y fuentes.

Se entra con Google, cada uno crea o se une a un grupo (su barra) con un código de seis letras, y los votos se ven en vivo entre los integrantes.

Es un proyecto sin fines de lucro.

## Qué hay en el repo

```
app/            La app web (una sola página, pensada 100% para celular)
  index.html    Interfaz y lógica
  fichas.js     Datos de las 20 murgas del 2027 y sus fuentes
  img/          Logo e íconos que usa la app (copias de brand/logo)
  manifest.webmanifest  Nombre, colores e ícono para instalarla en el celular
  config.js     Dirección y clave publicable de Supabase
supabase/
  migrations/   La base de datos: perfiles, grupos, integrantes, votos y sus reglas de acceso
brand/          La marca
  README.md     Manual de marca: concepto, colores, tipografías, voz, uso del logo
  logo/         Logo, wordmark, íconos de app (SVG y PNG)
  herramientas/ Scripts que generan los logos
docs/
  hoja-de-ruta.md       Qué falta para publicar en App Store y Google Play
  configurar-login.md   Pasos para activar el ingreso con Google y publicar la web
CLAUDE.md       Reglas para Claude (lo lee el Claude de cada uno al trabajar acá)
```

## Probar la app

Los datos viven en Supabase (proyecto **pierrot**). Para que el ingreso con Google funcione, la app tiene que estar publicada en una dirección web y Google tiene que estar activado en Supabase: los pasos están en [docs/configurar-login.md](docs/configurar-login.md). Abriendo `app/index.html` directo desde la compu se ve la bienvenida, pero no se puede entrar.

Los cambios a la base se hacen siempre con una migración nueva en `supabase/migrations/`, nunca a mano en el panel.

## Cómo trabajamos de a dos

Cada uno trabaja con su propio Claude conectado a este repo. Para no pisarnos:

1. **Nunca se trabaja directo en `main`.** Cada cambio arranca en una rama nueva con un nombre que diga qué es: `fichas-agarrate`, `backend-supabase`, `arreglo-votar`.
2. **Los cambios entran por pull request.** El otro le echa un vistazo (o al menos lo abre en el celular) y se hace merge.
3. **Antes de empezar, actualizá `main`** para trabajar sobre lo último.
4. **Ramas chicas y cortas.** Mejor tres pull requests de un tema cada uno que uno gigante.
5. **Los datos de murgas llevan fuente.** Nada de inventar: si un dato no tiene fuente, no entra (ver `CLAUDE.md`).

Para pedirle algo a Claude alcanza con decirle qué querés; las reglas de `CLAUDE.md` se encargan del resto (rama, pull request, idioma, estilo).
