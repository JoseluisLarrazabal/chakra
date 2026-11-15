# Plan: mejoras antes de la entrega y APK v5

Escrito el 15-nov-2026, 06:35. Pedido por el CTO el mismo día: «arma un plan de implementación y
agrega lo que recomiendas y lo que pedí». **Estado: propuesto, sin aprobar. No se ha tocado
código.**

## Objetivo

Que la app que ve el jurado se sienta más cuidada sin poner en riesgo la entrega (23:59 de hoy).
Dos pedidos del CTO y cuatro recomendaciones de Claude.

Un dato que ordena todo: el APK es un `WebView` de https://chakra-wheat.vercel.app. Lo que se
cambia en `web/` llega al APK v4 ya instalado, sin compilar. Solo lo que vive en `app/` pide un
APK v5.

## Qué entra

| # | Qué | Quién lo pidió | Dónde | ¿Pide APK v5? |
|---|---|---|---|---|
| 1 | Deslizar el campo 3D para pasar de una zona a otra | CTO | `web/` | No |
| 2 | Selector de zona más discreto | CTO | `web/` | No |
| 3 | El botón «atrás» de Android cierra el asistente, no la app | Claude | `web/` | No (por comprobar, ver trampas) |
| 4 | Pantalla de entrada con la marca | Claude | `app/` | Sí |
| 5 | Indicador de carga con el color de la marca | Claude | `app/` | Sí |
| 6 | Movimiento sobrio: chakras que entran una tras otra, panel del asistente que sube | Claude | `web/` | No |

Ya está en `main` y también espera al v5: la pantalla nueva de «sin conexión» (NAS-63).

## Qué no entra, y por qué

- **Cambiar la paleta.** Las láminas y el video ya muestran esta. La lectura al sol se probó con
  estos colores. Cambiarla hoy deja el pitch mostrando otra app.
- **Animación de entrada larga (logo animado, Lottie).** Pide una dependencia nueva y retrasa
  cada apertura.
- **Que el campo siga al dedo mientras se arrastra.** Obliga a pintar dos campos a la vez y a
  manejar el arrastre a mano. Se hace el gesto con umbral y una entrada lateral; ver fase 1.
- **APK nativo.** Ya se respondió: 8 a 12 horas, no cabe.

## Fases

Cada fase es un issue de Linear, una rama y un PR. Código por subagentes Sonnet; Claude revisa
el diff, corre las comprobaciones y despliega.

### Fase 1: deslizar entre zonas y selector discreto (puntos 1 y 2)

Decisiones:

- **El gesto.** Deslizar el dedo en horizontal sobre el campo cambia la zona. Cuenta como gesto
  si el dedo recorre 48 px o más y el recorrido horizontal es al menos 1,5 veces el vertical. Al
  llegar a la última zona, vuelve a la primera: con tres zonas, un gesto que no hace nada parece
  un fallo.
- **La zona es de toda la app.** El gesto usa el mismo `useZona()` que el selector: cambiar de
  zona en la portada la cambia también en Comparar, Calendario y Confianza, igual que hoy.
- **Un control a la vista, siempre.** Un gesto solo no se descubre y no sirve con teclado ni con
  lector de pantalla. Bajo el campo va una fila: botón «zona anterior», tres puntos que marcan
  la posición, el nombre de la zona y botón «zona siguiente». Botones de 44 px con nombre
  accesible; los puntos son decorativos. El cambio se anuncia con `role="status"`.
- **Animación.** El campo nuevo entra desde el lado del gesto, solo `transform` y opacidad,
  con `--dur-2`. Con `prefers-reduced-motion` no se mueve (regla que ya está en `index.css`).
- **Al cambiar de zona** la ficha muestra la chakra más urgente de la zona nueva y se quita el
  filtro por nivel.
- **Selector discreto.** Sigue siendo un `<select>` nativo en `DataStamp` (las otras tres
  pantallas no tienen campo que deslizar, y el nativo ya resuelve teclado y lector de pantalla).
  Pierde la caja: fondo transparente, sin borde, subrayado punteado como el «(~10 km)» de al
  lado y una flecha chica. Conserva 44 px de alto y 16 px de texto. La palabra «Zona» pasa a ser
  nombre accesible; el icono de mapa queda.

Archivos: `web/src/pages/MisChakras.tsx`, `web/src/components/ChakraField.tsx`,
`web/src/components/DataStamp.tsx`, `web/src/index.css`, `web/src/i18n/es.json` y `en.json`,
un archivo nuevo en `web/src/lib/` con las dos funciones puras y su prueba,
`docs/design/DESIGN.md` (secciones de `DataStamp`, campo 3D y Mis chakras).

Pruebas: la función que decide si un recorrido es gesto (casos: corto, diagonal, vertical,
izquierda, derecha) y la que da la zona vecina (primera, última, una sola zona).

### Fase 2: «atrás» cierra el asistente (punto 3)

- Al abrir el panel se añade una entrada al historial del navegador. «Atrás» la consume y el
  panel se cierra. Cerrar con la X retrocede esa entrada, para no dejar una de sobra.
- En el mismo PR, porque es el mismo componente: la pregunta sugerida en inglés dice
  «chakra 6» y la interfaz dice «Plot 6».

Archivos: `web/src/components/AsistenteIA.tsx`, `web/src/i18n/en.json`.

### Fase 3: cascarón Android y APK v5 (puntos 4 y 5, más NAS-63)

- Pantalla de entrada: fondo `#4a1942` con `app/assets/splash-icon.png`, que hoy está sin usar.
- Indicador de carga: el `ActivityIndicator` de `app/App.tsx` pasa al color de marca sobre el
  fondo de la app (`#F7F5F0`).
- Un solo build con EAS. Después: instalar en el emulador, repetir la lista de
  `docs/pruebas/emulador-2026-11-15/README.md`, y cambiar el enlace del APK en el README y en
  el formulario.

Archivos: `app/app.json`, `app/App.tsx`, quizá `app/package.json`.

### Fase 4: movimiento (punto 6), solo si sobra tiempo

- Las chakras entran una tras otra al abrir la portada (cada celda ya lleva su índice `--i`).
- El panel del asistente sube desde abajo en vez de solo aparecer.
- Nada en bucle ni de más de 500 ms, como manda `DESIGN.md`.

Archivos: `web/src/index.css`, `web/src/components/AsistenteIA.tsx`.

## Orden y cortes

1. Fase 1, fase 2, y recién ahí la fase 3. La fase 4 va última y es la primera que se cae.
2. Cada fase de `web/` sigue el mismo camino: PR, comprobaciones, merge, despliegue con la CLI
   de Vercel a una dirección protegida, prueba ahí, y luego producción. Vercel sigue sin
   reaccionar a GitHub.
3. **Corte del APK:** si a las 18:00 el v5 no está compilado y probado en el emulador, se
   entrega el v4. No se pierde nada de las fases 1, 2 y 4, que llegan por la web.
4. Para volver atrás en la web: «Promote» del despliegue anterior en Vercel
   (`chakra-a4hn5zzt4-…`, `main` en `333236f`).

## Trampas

- **Gesto contra toque.** Un deslizamiento que empieza y termina sobre la misma chakra puede
  contar además como toque y cambiar la ficha. Hay que anular el `click` que sigue a un gesto.
- **Gesto contra el desplazamiento de la página.** El campo necesita `touch-action: pan-y`: el
  desplazamiento vertical sigue siendo del navegador y el horizontal llega al código.
- **Gesto contra el «atrás» del sistema.** En Android con navegación por gestos, deslizar desde
  el borde de la pantalla es «atrás». El campo no llega al borde, pero hay que probarlo en el
  emulador.
- **Las tres zonas comparten forma.** Si los identificadores de chakra se repiten entre zonas,
  la selección anterior sobrevive al cambio. Por eso la ficha se reinicia al cambiar de zona.
- **«Atrás» en el `WebView`.** El cascarón solo retrocede si el `WebView` avisa de que hay
  historial (`canGoBack`). Con cambios de pestaña funciona (probado el 15-nov). No se sabe si
  avisa también de una entrada añadida sin cambiar la dirección. Si no avisa, la fase 2 se
  resuelve cambiando la dirección (`#…`) o pasa a depender del v5.
- **Pantalla de entrada.** `expo-splash-screen` no está entre las dependencias de `app/`. No se
  comprobó si Expo SDK 58 la configura solo desde `app.json`. Si hace falta instalarla, la
  aprueba el CTO (`AGENTS.md`).
- **Láminas y video.** Las capturas del pitch muestran el selector con caja. Tras la fase 1 la
  app se verá distinta en ese detalle.
- **Cola de Expo.** No se sabe cuánto tarda hoy un build.

## Cómo se verifica

- Cada PR de `web/`: `cd web && npx tsc -b && npm test && npm run build`.
- Fase 1, navegador a 390 px y a 320 px: gesto a izquierda y derecha, vuelta de la última zona
  a la primera, toque en una chakra tras un gesto, desplazamiento vertical sobre el campo,
  botones con teclado, selector en las cuatro pantallas, español e inglés, sin errores en
  consola.
- Fase 1 y 2 en el APK v4 del emulador, tras desplegar: `adb shell input swipe` sobre el campo
  y la tecla «atrás» con el panel abierto.
- Fase 3: el v5 instalado en el emulador, apertura con red y sin red.
- Revisión antes de cada merge: `/code-review` y `/ponytail-review`. Codex sigue sin cuota.

## Qué decide el CTO

1. Si el plan va como está.
2. Si aprueba instalar `expo-splash-screen` en caso de que haga falta.
3. Cuándo se compila el v5. Sigue vigente «no lo generes aún»: Claude no lanza el build sin que
   lo pida.

## No verificado al escribir este plan

- Tiempos: no hay estimación medida de ninguna fase.
- Cómo se ve hoy la pantalla de entrada del v4.
- Si las chakras ya entran con alguna animación (se vio el índice `--i` en el código, no su uso).
