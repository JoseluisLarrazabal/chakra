#!/usr/bin/env bash
# Regenera los PNG de app/assets desde chakra.svg. Requiere rsvg-convert y ImageMagick (convert).
# Marca #4a1942, fondo crema #f7f5f0 (web/src/styles/tokens.css).
set -euo pipefail
cd "$(dirname "$0")"
BRAND='#4a1942'; GROUND='#f7f5f0'
# Anillo (3 arcos + punto) centrado en (12,12) y dentro de la zona segura del icono adaptable: el punto más lejano está a 10,4 u del centro; 10,4 / 38,2 = 0,272, bajo el radio seguro de 0,305 (33/108). Sin el rectángulo redondeado.
glyph() { # $1 = color, $2 = tamaño
  printf '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-7.1 -7.1 38.2 38.2"><path d="M17.95 17.35A8 8 0 0 1 7.53 18.63M6.05 17.35A8 8 0 0 1 5.87 6.86M7.3 5.53A8 8 0 0 1 17.75 6.44" fill="none" stroke="%s" stroke-width="4"/><circle cx="20" cy="12" r="2.4" fill="%s"/></svg>' "$1" "$1" \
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
