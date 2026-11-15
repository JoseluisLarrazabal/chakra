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
   formulario. Resuelto en el APK v5, ver más abajo.

### Arreglo del fallo 1 (NAS-63), visto en Expo Go

El mismo día se cambió `app/App.tsx`: la pantalla muestra siempre español e inglés, trata de
«usted», ya no habla del servidor y el botón usa el color de marca. Captura:
`9-sin-conexion-nueva.jpg` (a la izquierda la pantalla sin red; a la derecha, tras «Reintentar ·
Retry» con la red de vuelta).

Se vio con Expo Go 58 en el mismo emulador, no con un APK: el bundle se sirvió por `adb reverse`
con el emulador en modo avión. El engranaje de la esquina es de Expo Go, no de la app. **El APK
v4 sigue con la pantalla vieja** hasta que se compile uno nuevo. No se probó con TalkBack si lee
cada bloque en su idioma.

## Deslizar el campo para cambiar de zona (NAS-66), en el APK v4

Mismo día, 06:45, tras desplegar `main` en `dbfaabc`. El APK no se recompiló: carga la web
pública. Gestos con `adb shell input swipe` (250 ms) y toques con `adb shell input tap`. Captura:
`11-deslizar-zonas.jpg` (portada; tres gestos a la izquierda: Distrito 9, Distrito 13 y vuelta a
La Maica; toque en la chakra 9 justo después de un gesto).

| Qué se probó | Resultado |
|---|---|
| Deslizar a la izquierda sobre el campo, tres veces | Bien. La Maica, Distrito 9, Distrito 13 y vuelve a La Maica. |
| Deslizar a la derecha | Bien. De La Maica pasa a Distrito 13, la última. |
| Recorrido corto (100 px de pantalla, 38 px de página) | Bien. No cambia de zona. |
| Deslizar en vertical con el dedo sobre el campo | Bien. La página se desplaza y la zona no cambia. |
| Gesto que empieza sobre una chakra (la 8) | Bien. Cambia de zona y no elige esa chakra. |
| Toque en una chakra justo después de un gesto | Bien. La elige a la primera. |
| Flechas «zona anterior» y «zona siguiente» | Bien. |
| Gesto que empieza pegado al borde de la pantalla | **Cierra la app.** Ver abajo. |

**El borde de la pantalla es de Android.** Con navegación por gestos (la de este emulador), un
deslizamiento que empieza a menos de unos 75 px de pantalla del borde (unos 28 px de página) lo
toma el sistema como «atrás», y en la portada «atrás» cierra la app. Medido: desde 70 px cierra,
desde 80 px cambia de zona; por la derecha, desde 1010 cierra y desde 1000 cambia. El campo
empieza a 12 px de página del borde, así que hay una franja de unos 16 px por lado donde el gesto
no sirve. Desde la web no se puede evitar. Se puede suavizar en el cascarón (que el primer
«atrás» en la portada no cierre), y eso pide APK nuevo. Con navegación de tres botones no pasa.

Un toque en (475, 1125) no eligió la chakra 3: esa coordenada cae sobre el bloque elevado de la
6. No es un fallo de la app.

No se probó: dedo real, otro tamaño de pantalla, Distrito 9 y 13 más allá de verlos cargar,
TalkBack.

## «Atrás» con el asistente abierto (NAS-67), en el APK v4

Mismo día, 06:53, tras desplegar `main` en `6e36118`. Sin recompilar. Tecla con
`adb shell input keyevent KEYCODE_BACK`. Captura: `12-atras-cierra-asistente.jpg` (panel abierto
en la portada; tras «atrás»; panel abierto en Comparar; tras «atrás»; tras el segundo «atrás»).

| Qué se probó | Resultado |
|---|---|
| App recién abierta, panel abierto en la portada, «atrás» | Bien. Se cierra el panel y la app sigue abierta. Antes cerraba la app. |
| Panel abierto en Comparar, «atrás» | Bien. Se cierra el panel y sigue en Comparar. |
| Segundo «atrás» | Bien. Vuelve a la portada. |
| Pregunta sugerida en inglés | Dice «plot 6». |

El `WebView` sí avisa al cascarón de la entrada de historial que añade el panel: no hizo falta
tocar `app/`.

No se probó: cerrar con la X y luego «atrás» en el APK (sí en navegador); escribir una pregunta
con el teclado abierto y pulsar «atrás» (Android cierra primero el teclado).

## Mascota y nombre del asistente (NAS-68), en el APK v4

Mismo día, 10:02, tras desplegar `main` en `50a2b62`. Sin recompilar. Captura:
`13-mascota-chakarero.jpg` (portada con el botón flotante; panel abierto).

| Qué se probó | Resultado |
|---|---|
| Botón flotante | Muestra el gato granjero. |
| Cabecera del panel | Gato, «Chakarero», «AI assistant» y «Experimental». El aviso de IA sigue. |

Antes, a las 09:40 y con `main` en `cb9178b` (mascota anterior), una pregunta sugerida recibió
respuesta del modelo dentro del APK. Con la mascota nueva no se repitió la pregunta en el APK;
el modelo se probó por la dirección pública.

No se probó: el salto de la mascota mientras espera (visto solo en navegador, con la anterior).

## APK v5: «atrás» en la portada y pantalla sin conexión (NAS-70, NAS-63)

Mismo día, 10:26. APK v5 (EAS, commit `5ae0464`), instalado con `adb install -r` encima del v4.
Captura: `14-apk-v5-atras-y-sin-conexion.jpg` (aviso tras el primer «atrás»; aviso tras un gesto
desde el borde; app abierta en modo avión).

| Qué se probó | Resultado |
|---|---|
| «Atrás» en la portada, app recién abierta | Bien. Sale «Presione atrás otra vez para salir · Press back again to exit» y la app sigue abierta. |
| Otro «atrás» 5 segundos después | Bien. Vuelve a avisar, no cierra. |
| Dos «atrás» seguidos (0,5 s) | Bien. La app se cierra. |
| Gesto desde el borde de la pantalla (empieza en x = 30) | Bien. Sale el aviso y la app sigue abierta. En el v4 cerraba. |
| Abrir en modo avión | Bien. Pantalla nueva en español e inglés, trato de «usted», botón morado. |

No se probó: «Reintentar» al volver la red (se tocó, no se miró el resultado), instalación limpia
sin el v4 debajo, teléfono real, TalkBack.

## Observaciones que no son fallos

- **El APK no abre sin red.** Ya se sabía: es un `WebView` de la web pública, sin copia dentro.
  NAS-40 y NAS-30 lo pedían y no se hizo. El README lo declara como límite.
- **«Atrás» con el asistente abierto cerraba la app.** Resuelto el mismo día (NAS-67), ver arriba.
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
