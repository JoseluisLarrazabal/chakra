#!/usr/bin/env bash
# Regenera los PNG de app/assets desde chakra.svg. Requiere rsvg-convert y ImageMagick (convert).
# Marca #4a1942, fondo crema #f7f5f0 (web/src/styles/tokens.css).
set -euo pipefail
cd "$(dirname "$0")"
BRAND='#4a1942'; GROUND='#f7f5f0'
# Dibujo (barras + círculo) centrado y dentro de la zona segura (esquina más lejana a 10,66 u del centro = 0,279 × 38,2), sin el rectángulo redondeado.
glyph() { # $1 = color, $2 = tamaño
  printf '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-7.1 -7.45 38.2 38.2"><g fill="%s"><rect x="4" y="15.5" width="16" height="3.2"/><rect x="4" y="10.8" width="11" height="3.2"/><rect x="4" y="6.1" width="6" height="3.2"/><circle cx="17.2" cy="7.2" r="2.6"/></g></svg>' "$1" \
    | rsvg-convert -w "$2" -h "$2"
}
glyph "$GROUND" 512 > android-icon-foreground.png
glyph '#000000' 432 > android-icon-monochrome.png
convert -size 512x512 "xc:$BRAND" PNG32:android-icon-background.png
glyph "$GROUND" 1024 > /tmp/chakra-glyph.png
convert -size 1024x1024 "xc:$BRAND" /tmp/chakra-glyph.png -composite -alpha off -depth 8 icon.png
rm /tmp/chakra-glyph.png
# Splash: símbolo completo sobre transparente (el fondo crema lo pone app.json).
rsvg-convert -w 1024 -h 1024 chakra.svg > splash-icon.png
rsvg-convert -w 48 -h 48 chakra.svg > favicon.png
