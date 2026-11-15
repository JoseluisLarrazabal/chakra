# Prueba del APK en emulador, 15-nov-2026

Recorrido de la lista de NAS-51 y de las cuatro pantallas de NAS-40, con y sin red. La pidió el
CTO el 15-nov. La hizo Claude con `adb` sobre un emulador; nadie tocó un teléfono en esta prueba.

## Con qué se probó

- Emulador Android 14 (API 34), AVD `quivo_trufi3`, 1080 × 2400 px a 420 dpi, sin ventana.
- WebView del sistema: 113.0.5672.136.
- App `com.chakra.app` 1.0.0, instalada el 14-nov a las 23:10 (el APK v4 según el handoff; no se
  comparó el archivo con el del enlace de Expo). Carga https://chakra-wheat.vercel.app, con `main`
  en `5f312a2`.
- Toques con `adb shell input tap`, capturas con `adb exec-out screencap`.

## Resultado

| # | Qué se probó | Resultado | Captura |
|---|---|---|---|
| 1 | Portada: cada bloque responde al primer toque | Bien. Tocar la chakra 3 y la 7 cambia la ficha de abajo a la primera. | `1-portada-y-filtros.jpg` |
| 2 | Los contadores filtran el campo | Bien. «Watch» y «Act now» atenúan las demás chakras; un segundo toque quita el filtro. | `1-portada-y-filtros.jpg` |
| 3 | Comparar: tipo de año, abrir y cerrar una tarjeta | Bien. «Wet year» cambia la falta de agua de 320 a 120 mm; la tarjeta B abre y cierra. | `4-…`, `5-…` |
| 4 | Calendario y Confianza se leen sin zoom | Bien en esta pantalla. Confianza muestra «Part of the agreement comes from the season» (NAS-62). | `2-…`, `3-…`, `4-…` |
| 5 | Cambiar a español, inglés y quechua | Bien. En quechua sale el aviso «por validar» y lo no traducido queda en español. | `6-idiomas.jpg` |
| 6 | Girar el teléfono | No gira: `app/app.json` fija `"orientation": "portrait"`. Es lo configurado, no un fallo. | sin captura |
| 7a | Modo avión con la app ya abierta | Bien. Las cuatro pantallas siguen funcionando. | `7-modo-avion.jpg` |
| 7b | Abrir la app en modo avión | No abre. Sale una pantalla de error solo en español. Ver fallo 1. | `7-modo-avion.jpg`, `8-reintentar.jpg` |
| 7c | «Reintentar» | Sin red, sigue el error. Con la red de vuelta, carga la portada. | `8-reintentar.jpg` |
| — | Botón «atrás» de Android (NAS-30, punto 4) | Bien. De Comparar vuelve a Confianza, la pantalla anterior; no cierra la app. | `5-tarjeta-y-boton-atras.jpg` |

## Fallos

1. **Pantalla de «sin conexión» (NAS-63).** Al abrir sin red sale «No se pudo abrir CHAKRA. Revisa
   tu conexión a internet y que el servidor de la app esté encendido.» Solo en español aunque la
   app estuviera en inglés, con un mensaje pensado para quien desarrolla y tratando de «tú». El
   texto está en `app/App.tsx`: arreglarlo pide otro APK y cambiar su enlace en el README y en el
   formulario.

### Arreglo del fallo 1 (NAS-63), visto en Expo Go

El mismo día se cambió `app/App.tsx`: la pantalla muestra siempre español e inglés, trata de
«usted», ya no habla del servidor y el botón usa el color de marca. Captura:
`9-sin-conexion-nueva.jpg` (a la izquierda la pantalla sin red; a la derecha, tras «Reintentar ·
Retry» con la red de vuelta).

Se vio con Expo Go 58 en el mismo emulador, no con un APK: el bundle se sirvió por `adb reverse`
con el emulador en modo avión. El engranaje de la esquina es de Expo Go, no de la app. **El APK
v4 sigue con la pantalla vieja** hasta que se compile uno nuevo. No se probó con TalkBack si lee
cada bloque en su idioma.

## Observaciones que no son fallos

- **El APK no abre sin red.** Ya se sabía: es un `WebView` de la web pública, sin copia dentro.
  NAS-40 y NAS-30 lo pedían y no se hizo. El README lo declara como límite.
- **Filtro y ficha.** Con la chakra 7 elegida, al filtrar por «Act now» la ficha sigue mostrando
  la 7, que no es de ese nivel. La elección no sigue al filtro. Sin issue: decide el CTO si
  molesta.
- **La cabecera no queda fija.** Para cambiar de idioma hay que volver arriba de la página. En
  `docs/design/DESIGN.md` consta que no es fija.
- **Primera carga.** La primera captura de Comparar, a 2 s de tocar la pestaña, salió a medio
  fundido. No se repitió en tres capturas a 0,3, 1,3 y 4 s. Puede ser el emulador sin
  aceleración gráfica.

## Lo que esta prueba no dice

- **Nada sobre el sol.** Un emulador no mide brillo ni reflejos. La lectura al sol consta solo por
  lo que dijo el CTO.
- **Nada sobre el dedo.** Los toques van a una coordenada exacta. No se sabe si un dedo real
  acierta a la primera en los bloques chicos del campo.
- Un solo tamaño de pantalla y una sola versión de Android y de WebView.
- No se probó con red lenta ni inestable, solo con red y sin red.
- No se probaron Distrito 9 ni Distrito 13 en el APK, ni el selector de zona.
- No se probó un lector de pantalla (TalkBack).
