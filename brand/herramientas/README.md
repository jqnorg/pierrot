# Herramientas de marca

Regeneran los archivos de `../logo/` a partir de las tipografías reales. Los logos no se retocan a mano: si algo cambia, se cambia acá y se vuelve a generar.

```bash
cd brand/herramientas
npm install                      # baja Bowlby One y Archivo (@fontsource)
pip install fonttools brotli playwright && playwright install chromium
python3 mk.py                    # genera los SVG
python3 png.py                   # exporta los PNG de los íconos
```
