# Pierrot — manual de marca

## La idea

Pierrot es el payaso triste de la commedia dell'arte: cara blanca, gorro negro, gola de volados y una lágrima. Su cara pintada es pariente directa del maquillaje murguero, y su mezcla de fiesta y melancolía es la de toda retirada.

En nuestro Pierrot la lágrima es una **lamparita amarilla**: la luz del tablado y la emoción del que mira desde la tribuna, en un solo gesto. Es el detalle que hace propia a la marca; se repite en el punto de la *i* del wordmark.

**Frase de marca:** La murga se vive en barra.

## Logo

| Archivo | Para qué |
| --- | --- |
| `logo/pierrot-icon.svg` | Ícono con esquinas redondeadas (web, redes, favicon grande) |
| `logo/pierrot-icon-square.svg` · `pierrot-icon-1024.png` | Ícono para App Store (Apple redondea solo; no le agregues esquinas) |
| `logo/pierrot-icon-512.png` | Ícono para Google Play |
| `logo/pierrot-icon-android-fg.svg` · `pierrot-adaptive-fg-432.png` | Primer plano del ícono adaptativo de Android, sobre fondo Telón |
| `logo/pierrot-mark.svg` | La cara sola, con contorno, para fondos claros |
| `logo/pierrot-wordmark.svg` · `-white.svg` | El nombre, en tinta o en blanco |
| `logo/pierrot-lockup.svg` | Cara + nombre sobre Telón (encabezados, banners) |

**Reglas**

- El nombre va siempre en minúscula en el logo: **pierrot**. En texto corrido, con mayúscula: Pierrot.
- Aire alrededor del logo: como mínimo el alto de la lágrima.
- Tamaño mínimo del ícono: 24 px. Por debajo de 48 px, usá el ícono, no el lockup.
- No cambies los colores de la cara, no le agregues sombras ni contornos, no lo deformes, no pongas el wordmark sobre fotos sin un fondo liso detrás.
- Los archivos se regeneran con `herramientas/mk.py` (logos) y `herramientas/png.py` (PNG). No se retocan a mano.

## Colores

| Nombre | Hex | Uso |
| --- | --- | --- |
| **Telón** | `#C8102E` | Color de marca. Fondos de encabezado, botón principal, el ícono. Texto blanco encima (5.9:1). |
| **Telón para texto** | `#C8102E` (claro) · `#FF7083` (oscuro) | Enlaces y textos en rojo sobre el fondo. En modo oscuro el Telón no llega a 4.5:1, por eso se aclara (7:1). En CSS: `--red-txt`. |
| **Lamparita** | `#FFC629` | Acento. La lágrima, títulos ganados, destacados. Texto en Galera encima, nunca blanco. Sobre Telón, solo en tamaños de 24 px o más. |
| **Albayalde** | `#FFFAF0` | La cara de Pierrot y superficies claras especiales. |
| **Papel** | `#FBF7F0` | Fondo de la app en modo claro. |
| **Galera** | `#1B1114` | Texto principal, el gorro, contornos. |
| **Tablado** | `#170A0E` | Fondo en modo oscuro. |
| **Bambalina** | `#6D5A5F` (claro) · `#C9B4AE` (oscuro) | Texto secundario. |
| **Hilo** | `#E8DDD2` (claro) · `#3D2229` (oscuro) | Bordes y divisores. |
| **Lentejuela** | `#0B6E69` (claro) · `#4FD1C5` (oscuro) | Acento secundario y estados "guardado". Usarlo poco. |

En CSS ya están definidos en `app/index.html` como `--red`, `--bulb`, `--ink`, `--bg`, `--soft`, `--line`, `--teal`, con modo claro y oscuro.

## Tipografías

- **Bowlby One** (Google Fonts, OFL) — títulos, números grandes, el wordmark. Pesada y de cartel, como los carteles de tablado. Nunca para párrafos.
- **Archivo** 400 / 600 / 800 (Google Fonts, OFL) — todo lo demás. 800 para botones y etiquetas, 400 para texto corrido.
- Números con cifras tabulares en rankings y puntajes.

## Voz

Pierrot habla como alguien de la barra que sabe de murga, no como una app.

- **Voseo siempre**: "Puntuá", "Elegí tu murga", "Guardá antes de irte".
- **Corto y con gracia**, sin chistes en cada pantalla. La emoción va en los momentos que la merecen (cerrar una rueda, ver el ranking final).
- **Vocabulario de murga sin traducir**: cuplé, retirada, saludo, Liguilla.
- **Nunca "usuario"**: decimos "vos", "tu barra", "los demás".
- **Datos con respeto**: si no sabemos algo, lo decimos; si las fuentes dicen cosas distintas, mostramos las dos.

| Mejor así | En vez de |
| --- | --- |
| ¿Quién sos? | Seleccione su perfil |
| Todavía no puntuaste ninguna murga. | No hay datos disponibles. |
| Guardado. | La operación se completó con éxito. |
| La murga se vive en barra. | La mejor app de carnaval. |

## Para las tiendas

- **Nombre:** Pierrot (si la tienda lo rechaza por repetido, "Pierrot · Carnaval").
- **Subtítulo (App Store, 30 caracteres):** Puntuá murgas con tu barra
- **Descripción corta (Google Play, 80):** Puntuá las murgas del Carnaval con tus amigos y armá el ranking de tu barra.
- **Categoría:** Entretenimiento.
