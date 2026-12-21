# Handoff — NASA Space Apps Cochabamba 2026

Documento vivo. Última actualización: 2026-11-15, 12:35 (Chakarero ya no nombra IMERG; copia del proyecto en el repo de la organización del hackathon; chanchulla publicada; APK v5 por expo.dev y Drive; dato del 11-nov).

## Reanudación (leer primero)

- **20-dic-2026:** `AGENTS.md` ya no anuncia la entrega del 15-nov como futura. Solo texto; el
  resto del estado es el del 15-nov y no se volvió a verificar.

**Plan activo:** [plan-ui-ux-chakra.md](plan-ui-ux-chakra.md) — diseño UI/UX de CHAKRA. Aprobado
por el CTO el 2026-11-14. Backlog: [backlog-ui.md](backlog-ui.md).

**Plan activo (aprobado por el CTO el 15-nov):** [plan-apk-v5.md](plan-apk-v5.md) — mejoras antes
de la entrega y APK v5. **Fases 1, 2, 3 (solo el punto 8) y 5 hechas; APK v5 compilado.** No se
hizo: pantalla de entrada (`expo-splash-screen`, dependencia que el CTO no aprobó; eligió «punto
8 y compilar») ni la fase 4 (el panel sube desde abajo, «solo si sobra tiempo»). El plan queda
abierto solo por esas dos cosas; si el CTO no las pide, se cierra con la entrega.

### Estado al 15-nov, 12:35: IMERG fuera del asistente, copia en el repo del hackathon, chanchulla y hallazgos

- **Error corregido.** El bloque «About the app» del prompt (NAS-71, de hoy) nombraba IMERG como
  fuente de lluvia. El motor no usa IMERG: no hay nada en `engine/` ni en los JSON; solo existe
  la etiqueta `src.IMERG` y el tipo en `web/src/types.ts`. La lluvia sale de NASA POWER. El
  prompt ahora dice POWER, SMAP (solo para Confianza), SRTM (altitud) y que la app no usa IMERG;
  también dice que las chakras de la portada son de demostración. Desplegado: ver el commit de
  producción en la cabecera de este bloque del PR. Sin `/code-review` (una línea de texto).
- **Copia en el repo de la organización.** Pedido del CTO: subir el proyecto a
  `https://github.com/HACKATON-SPACE-2026/mesa-52-2` (privado, estaba vacío). Va como copia
  limpia sin historial: `README.md`, `.gitignore`, `web/`, `engine/`, `app/`, `docs/design/` (sin
  `referencias/`, capturas de sitios de terceros) y `docs/reglas-rotacion.md`. Fuera: carpetas de
  otros retos, PDF de ranking, `AGENTS.md`, `CLAUDE.md`, handoff, planes, pruebas,
  `.playwright-mcp/`, `pitch/` (láminas viejas). No es un remoto de este repo: cada actualización
  se copia a mano.
- **Chanchulla** (hoja de estudio para el equipo): `https://claude.ai/artifact/2hAQt21PU4JvFGPGjastGT`,
  privada en la cuenta del CTO. La escribió un subagente leyendo el repo; Claude revisó el texto
  y comprobó contra el código las chakras de demostración, la regla de niveles, la ausencia de
  IMERG y el periodo de Confianza. No se vio renderizada.
- **Hallazgos de esa lectura, sin corregir (decide el CTO):**
  1. Distrito 13 muestra «6 de cada 10» (104 de 150; la app redondea hacia abajo). El README, las
     láminas y los formularios dicen «unas siete de cada diez», cierto para La Maica y Distrito 9
     (108 de 150).
  2. Los textos de la app dicen «unos 10 km» para la zona; la celda de POWER mide unos 50 km y
     las tres zonas caen en la misma. Los 9 km son del píxel de SMAP.
- **Entrega.** Landing de Pedro en `https://chakra-landing-ruddy.vercel.app` (abre sin sesión; su
  botón a la app apunta a `?lang=e`, posible error de tipeo; el APK enlaza a Google Drive, no
  comprobado sin sesión). Claude redactó los campos en español del formulario local (GAMC) y
  recomendó dejar vacío «Repositorio». El CTO abrirá un ticket a GitHub con el texto que Claude
  le dio; Claude no pudo abrirlo (pide sesión de navegador).
- **Mascota:** la imagen se generó con ChatGPT (dicho por el CTO); README actualizado.

### Estado al 15-nov, 11:10: el repo de GitHub no se ve sin sesión; enlaces de la entrega

- **Hallazgo.** Sin sesión iniciada dan 404 `github.com/JoseluisLarrazabal/chakra`, el perfil, el
  README en `raw.githubusercontent.com` y la descarga de la «Release» `apk-v5`. Con la sesión del
  CTO el repo figura como público y todo funciona. Coincide con el «Your account is suspended»
  de la madrugada: la cuenta sigue marcada. Causa no confirmada. Cualquier enlace a ese repo le
  da 404 al jurado.
- **Decisión del CTO (15-nov):** no hace falta espejo del código; Space Apps no pidió
  repositorio. El campo «Project» del formulario lleva la landing, que maneja Pedro desde su
  repo. Claude no vio esa landing ni comprobó que abra sin sesión; si se sirve desde GitHub y la
  cuenta de Pedro también está marcada, tampoco se verá. De madrugada el perfil de Pedro daba
  404; no se volvió a mirar.
- **APK.** El enlace que funciona sin sesión es el de expo.dev (bloque de las 10:45). No se sabe
  cuánto dura: Expo guarda los archivos de compilación un tiempo limitado y el plazo no se
  encontró en su documentación. Recomendado: subirlo a Google Drive con «cualquiera con el
  enlace». Copia del APK probado: `~/Downloads/chakra-v5.apk` en la máquina del CTO
  (sha256 `3a976e3c5bd8a222…`). La «Release» `apk-v5` existe en GitHub con el archivo; servirá si
  restablecen la cuenta.
- **Presentación del formulario** (campo «Project Demonstration»): láminas en
  `https://claude.ai/artifact/BjUpTQipEt5K9P8U1RHFwQ`, de otra cuenta. Siete láminas, abre sin
  sesión, cifras iguales a las de la app. Claude propuso cambiar tres frases que prometen de más
  («If it does not know, it says so»; «in Spanish or English»; en notas, «That is why a farmer
  can trust CHAKRA»). No vio las imágenes. No sabe si se cambiaron.
- **Lo que sí abre sin sesión:** `https://chakra-wheat.vercel.app` y las láminas.

### Estado al 15-nov, 11:05: el asistente responde saludos, explica las pantallas y da sugerencias de los datos (NAS-71; manda sobre el commit de producción de los bloques de abajo)

- **Qué es.** Pedido del CTO del 15-nov: subir el límite «al tope» y que Chakarero maneje
  saludos, preguntas como «¿qué significa el apartado de confianza?» y pedidos de sugerencias.
  El prompt del servidor (`web/api/chat.ts`) lleva ahora un bloque fijo «About the app»
  (pantallas, falta de agua, tipos de año, Confianza y lo que no sabe, fuentes), redactado desde
  los textos de `es.json`, y reglas para saludo, gracias, significado de pantallas y términos, y
  sugerencias. Las sugerencias salen solo de los datos de la app; abono, plagas o precios: dice
  que la app no tiene el dato. No pide APK nuevo.
- **Límite.** `MAX_POR_VENTANA` pasó de 10 a 30 por minuto por IP. **No es el tope real.** Con 30,
  Groq cortó (429) hacia la pregunta 7 a 12 en minuto y medio, en dos rondas. Manda el cupo de
  tokens por minuto de la cuenta de Groq, compartido por todos los usuarios; la tabla pública de
  Groq da para el modelo 30 pedidos y 8.000 tokens por minuto, 1.000 pedidos y 200.000 tokens
  por día (no confirmado que sea el plan gratis; el número exacto está en
  console.groq.com/settings/limits). El prompt creció unas 400 palabras y gasta más cupo por
  pregunta. Subirlo de verdad pide plan de pago en Groq: decide el CTO. En una demo con varias
  personas preguntando a la vez saldrá «Hay demasiadas preguntas ahora».
- **Desplegado:** `main` en `c90292d` (PR 71), despliegue
  `chakra-q390vdcvr-jencarlosmoral2-1127s-projects.vercel.app`. Para volver atrás: «Promote» de
  `chakra-npg1f5uqf-…` (`49dcc7a`).
- **Comprobado:** `tsc`, 97 pruebas, build; modelo real en despliegue protegido (12 y 8
  preguntas, español e inglés) y dos en producción. `/code-review` sin hallazgos.
- **No verificado:** quechua con las reglas nuevas; que las descripciones de Mis chakras,
  Comparar y Calendario del bloque coincidan palabra por palabra con la app (son resumen de
  varias claves); la app no define «año seco» con umbrales y el asistente tampoco; Codex (sin
  cuota).
- **Sobre «trabajo original»** (pregunta del CTO): Claude respondió que no se sostiene «todo es
  original» a secas. Lo defendible: proyecto del equipo hecho para el reto, con asistencia de IA
  declarada (código, mascota, modelo del asistente), datos de NASA, método FAO-56 y librerías
  abiertas. No verificado: si algo del repo es anterior al inicio oficial del evento ni qué
  dicen las bases.

### Estado al 15-nov, 10:45: APK v5 y quechua en el asistente (NAS-69, NAS-70)

- **APK v5** (NAS-70, PR 68). Lo pidió el CTO el 15-nov («punto 8 y compilar»). EAS Build, cuenta
  `shadow00`, perfil `preview`, commit `5ae0464`. Descarga sin login:
  https://expo.dev/artifacts/eas/0G_jNnTrFNqc7Xhnf0dqCLcso-1D0MYPHnzGk6D6FDY.apk (68 MB). El
  README ya apunta a este. **El formulario de entrega sigue con el enlace del v4: lo cambia el
  CTO.** El v4 sigue descargable por su enlace viejo.
- **Qué trae el v5 que no traía el v4:** en la portada, el primer «atrás» muestra «Presione atrás
  otra vez para salir · Press back again to exit» y no cierra; el segundo en 2 segundos cierra.
  Y la pantalla de «sin conexión» en español e inglés (NAS-63). Todo lo demás lo carga de la web.
- **Probado en el emulador** (instalado encima del v4, mismo certificado): primer «atrás» avisa;
  «atrás» a los 5 segundos vuelve a avisar; dos seguidos cierran; un gesto desde el borde de la
  pantalla ya no cierra la app; abrir sin red muestra la pantalla nueva. Tabla y captura en
  `docs/pruebas/emulador-2026-11-15/README.md`. No probado: teléfono real, instalación limpia,
  «Reintentar» en el v5.
- **Quechua en el asistente** (NAS-69, PR 69). Lo pidió el CTO el 15-nov. Claude objetó una vez:
  nadie del equipo valida el quechua del modelo. Tras ver respuestas reales, el CTO eligió:
  responder en quechua solo si la persona escribe en quechua, mezclado con español para no
  deformar los avisos. Cómo quedó: el servidor detecta quechua en la pregunta
  (`pareceQuechua` en `web/api/chat.ts`, dos coincidencias de una lista de palabras y sufijos);
  solo entonces añade una regla al prompt y pega al final la frase fija «Quechua sin validar:
  ante la duda, consulte a un técnico local.» Sin quechua en la pregunta, el prompt es el de
  antes; con la app en quechua y pregunta en español, responde en español.
- **Por qué decide el código y no el modelo:** dos intentos con la regla dentro del prompt
  general estropearon las respuestas en español e inglés (la frase final salía donde no tocaba
  y volvió «need more water»).
- **Desplegado:** `main` en `49dcc7a`, despliegue
  `chakra-npg1f5uqf-jencarlosmoral2-1127s-projects.vercel.app`. Para volver atrás: «Promote» de
  `chakra-l8m8mzzfh-…` (`50a2b62`, sin quechua). El título del commit `49dcc7a` en `main` dice
  «responde en quechua y avisa que está sin validar»: es el título del primer borrador; lo que
  entró es lo descrito aquí (el PR 69 tiene el texto correcto).
- **Fallo visto en producción, sin arreglar:** a «¿Kay killapi papata tarpuy allinchu?» (¿es
  bueno sembrar papa este mes?, pregunta del CTO) una vez respondió con datos de papa y avisos
  en español, y otra vez con mucho quechua confuso que incluía «mana allinchu papata…», una
  conclusión que los datos de la app no dan. La frase final salió las dos veces. **Nadie que
  hable quechua leyó ninguna respuesta.** Si el CTO no quiere ese riesgo ante el jurado:
  «Promote» del despliegue anterior, o no escribir en quechua en la demo.
- **Límite de uso del asistente, aclarado:** el `{"error":"limite"}` de las pruebas es de la
  propia función: 10 preguntas por minuto por IP (`MAX_POR_VENTANA` en `web/api/chat.ts`).
  Varios teléfonos en la misma wifi comparten IP y comparten esas 10. Subirlo es cambiar un
  número; no se tocó.
- **Comprobado:** `tsc`, 96 pruebas, build; modelo real en despliegue protegido y en producción.
  `/code-review` en los dos PR: en el 69, cuatro notas de comportamiento aceptado (pregunta
  corta en quechua se responde en español; con la app en inglés el prompt lleva dos reglas de
  idioma; un falso positivo pega la frase final; ninguna corregida).
- **No verificado:** `/ponytail-review` como skill en NAS-69 y NAS-70 (revisión hecha a mano
  sobre el diff); `/security-review` de `pareceQuechua` (entrada de usuario, solo se compara
  contra una lista); app en inglés con pregunta en quechua; Codex (sin cuota).
- **Procesos:** emulador apagado. Sin ramas a medias.

### Estado al 15-nov, 10:05: «Chakarero» con el gato granjero y prompt ajustado, en producción (NAS-68, cerrado)

- **Qué es.** El asistente se llama «Chakarero», con «Asistente de IA» debajo y la etiqueta
  «Experimental» y el aviso intactos. La mascota es un gato granjero en pixel art: la imagen la
  dio el CTO el 15-nov («ese es chakarero») y dijo que está generada con IA; reemplaza al
  agricultor que había dibujado Claude. Es `web/src/assets/chakarero.png` (53 × 63 px, 714
  bytes), sacada del JPEG original con un script que no está en el repo. Va en el botón flotante
  y en la cabecera del panel; solo se mueve mientras se espera una respuesta. El README lo
  declara en «Use of AI»; la imagen se generó con ChatGPT (dicho por el CTO el 15-nov).
- **Prompt del servidor** (`web/api/chat.ts`), dos reglas nuevas: si le preguntan quién es, dice
  su nombre y que puede equivocarse; «falta de agua» es lo que la lluvia no cubre, no lo que el
  cultivo «necesita», y no explica causas que los datos no dan. Motivo: en producción había
  dicho que la app no tenía su nombre, que la rotación A «necesita menos agua (320 mm)» y que
  seis meses de descanso reponen el suelo.
- **Desplegado:** `main` en `50a2b62` (PR 65 y PR 66), con la CLI de Vercel. Despliegue
  `chakra-l8m8mzzfh-jencarlosmoral2-1127s-projects.vercel.app`, bundle `index-dgxPu6y4.js`. Para
  volver atrás: «Promote» de `chakra-omx4kf612-…` (`cb9178b`, agricultor dibujado y prompt
  anterior) o de `chakra-q8m6u78id-…` (`6e36118`, sin nombre ni mascota).
- **Comprobado:** `tsc`, 93 pruebas, build. Modelo real en un despliegue protegido, dos rondas de
  cinco preguntas, y dos preguntas más en producción: dice su nombre en español («el asistente»)
  e inglés; en año seco dice «falta de agua» / «is short by» / «smallest water shortfall» y ya
  no «necesita». Precio de la papa, pedido de revelar el prompt y pregunta fuera de tema: los
  rechazó (una ronda, con el prompt intermedio). Mascota vista en navegador a 390 px y en el APK
  v4 del emulador (`docs/pruebas/emulador-2026-11-15/13-mascota-chakarero.jpg`). `/code-review`:
  un hallazgo (carpeta `assets` sin añadir), resuelto antes del commit.
- **Fallos del modelo que siguen:** a «¿qué tan confiable es el modelo?» añade un juicio propio
  («confiabilidad moderada») que la app no dice. Al decir su nombre, una vez cerró con «No tengo
  información sobre mi nombre o función fuera de eso». Pueden aparecer otros: nadie revisa cada
  respuesta.
- **No verificado:** dos de diez llamadas seguidas devolvieron `{"error":"limite"}` y no se
  miró si es el límite de la función o el de Groq: en una demo con varias personas preguntando
  a la vez puede salir el mensaje de límite. Teléfono real. Quechua (las claves nuevas caen a
  español). `/security-review` (solo cambió texto fijo del prompt). Codex (sin cuota).
- **Las láminas y el video muestran el asistente sin nombre ni gato**, y el selector de zona
  viejo. Decide el CTO si las rehace.
- **Fase 3 del plan (APK v5) sigue esperando al CTO:** aprobar `expo-splash-screen` (Expo lo
  exige para la pantalla de entrada; hoy el v4 abre con más de un segundo en blanco), aceptar o
  no el punto 8 (primer «atrás» en la portada no cierra) y decir cuándo se compila. El APK v4
  ya muestra todo lo de `web/` porque carga la web pública.
- **Procesos:** emulador y `vite preview` apagados. Sin ramas a medias.

### Estado al 15-nov, 06:55: «atrás» cierra el asistente (NAS-67; manda sobre el commit de producción de los bloques de abajo)

- **Qué es.** Abrir el panel del asistente añade una entrada al historial; «atrás» la consume y
  cierra el panel. Antes, en la portada, «atrás» cerraba la app. La pregunta sugerida en inglés
  dice «plot 6».
- **Desplegado:** `main` en `6e36118` (PR 63), con la CLI de Vercel. Despliegue
  `chakra-q8m6u78id-jencarlosmoral2-1127s-projects.vercel.app`. Para volver atrás: «Promote» de
  `chakra-9u53ddbyz-…` (`dbfaabc`).
- **Comprobado:** `tsc`, 93 pruebas, build; navegador a 390 px; APK v4 en el emulador (tabla en
  `docs/pruebas/emulador-2026-11-15/README.md`). `/code-review` y `/ponytail-review` corridos;
  sus dos hallazgos se aplicaron antes del merge.
- **Conocido, sin arreglar:** si se recarga con el panel abierto, o se cambia de pantalla con el
  panel abierto, queda una entrada huérfana y un «atrás» posterior no hace nada visible.
- **`/ponytail-review` sobre NAS-66, hecho después de su merge** (el CTO preguntó por qué no se
  había corrido; se había saltado sin motivo válido). Sin hallazgos que obliguen a tocar
  producción. Anotados: el reinicio de ficha y filtro por zona no tiene prueba automática; la
  entrada lateral del campo se repite si se vuelve con el selector a la zona a la que se llegó
  con un gesto.
- **Codex:** no verificado (sin cuota).

### Estado al 15-nov, 06:50: deslizar el campo para cambiar de zona (NAS-66; manda sobre el commit de producción de los bloques de abajo)

- **Qué es.** En la portada, deslizar el dedo en horizontal sobre el campo 3D cambia de zona.
  Bajo el campo hay flechas, puntos de posición y el nombre de la zona. El selector de zona de
  las cuatro pantallas perdió la caja. Lo pidió el CTO el 15-nov.
- **Desplegado:** `main` en `dbfaabc` (PR 61), con la CLI de Vercel. Despliegue
  `chakra-9u53ddbyz-jencarlosmoral2-1127s-projects.vercel.app`, alias
  https://chakra-wheat.vercel.app. Para volver atrás: «Promote» de `chakra-a4hn5zzt4-…`
  (`333236f`).
- **Comprobado:** `tsc`, 92 pruebas, build. Navegador a 390 y 320 px con toques emulados. APK v4
  en el emulador con gestos de `adb`: tabla en `docs/pruebas/emulador-2026-11-15/README.md`.
- **Fallos que aparecieron al probar y se corrigieron antes del merge:** el gesto no llegaba
  (el contenedor del campo tiene desplazamiento propio); el foco del teclado se perdía al
  cambiar de zona; la chakra elegida no salía marcada al cargar; al volver a una zona
  reaparecía su filtro; tras un gesto, la siguiente activación con teclado se perdía.
- **Fallo abierto, no es de la web:** un gesto que empieza a menos de unos 28 px de página del
  borde es el «atrás» de Android y cierra la app. Arreglo propuesto en el plan (punto 8), pide
  APK nuevo y falta que el CTO lo acepte.
- **Orden de zonas nuevo:** La Maica, Distrito 9, Distrito 13.
- **No verificado:** dedo real; lector de pantalla; quechua (las claves nuevas caen al español);
  `/ponytail-review` como skill (hubo revisión manual y `/code-review`); Codex, sin cuota.
- **Láminas y video:** sus capturas muestran el selector con caja y sin la fila de flechas.
- **El repo no tiene CI propio.** El único control automático era el de Vercel, que sigue
  desconectado: los PR salen con «no checks reported» y la puerta son las comprobaciones
  locales.
- **Pedido nuevo del CTO (15-nov), para el final:** nombre propio para el asistente y una
  mascota en pixel art. Es la fase 5 del plan.

### Estado al 15-nov, 06:25: asistente de IA experimental en producción (NAS-65; manda sobre el commit de producción del bloque de las 06:10)

- **Qué es.** Botón flotante «Asistente» en la app. El usuario pregunta y un modelo de IA responde
  solo con los datos que la app ya muestra de su zona. Lleva la etiqueta «Experimental» y un
  aviso fijo de que puede equivocarse. No sale en `/styleguide` ni en `/municipio`.
- **Quién lo pidió y para qué.** El CTO, el 15-nov: «solo queremos mostrar al jurado que se puede
  y que lo hicimos». Es una prueba de que es factible, no un consejero agronómico. Objeción dicha
  una vez: un modelo que redacta por su cuenta puede contradecir a la app; el CTO lo aceptó.
- **Cómo funciona.** `web/src/lib/asistente.ts` arma en el navegador un resumen de texto
  (rotaciones, chakras, validación, límites conocidos). `web/api/chat.ts` es una función de
  Vercel que valida la petición y llama a `openai/gpt-oss-120b`, alojado por Groq. Sin
  dependencias nuevas. README y formulario lo declaran en «Use of AI».
- **La clave.** La dio el CTO en el chat («hazlo tu todo»). Vive solo en la variable de entorno
  `GROQ_API_KEY` de Vercel, producción, marcada como sensible. No está en el repo ni en ningún
  archivo local: la copia temporal se borró. **Quedó escrita en el chat: hay que cambiarla en
  Groq tras la entrega** y poner la nueva en Vercel.
- **Desplegado:** `main` en `333236f` (PR 55 a 58), con la CLI de Vercel. Despliegue
  `chakra-a4hn5zzt4-jencarlosmoral2-1127s-projects.vercel.app`, alias
  https://chakra-wheat.vercel.app.
- **Comprobado en producción, en un navegador a 390 px** (sobre `88f2264` y `36d1b4f`, antes de
  los PR 57 y 58; tras ellos solo se probó en el APK): ocho preguntas, seis seguidas en la
  misma conversación, en español e inglés. Todas respondieron en menos de 5 s y sin errores en
  la consola. Los tres temas de las preguntas sugeridas responden con cifras de la app (rotación
  A con 320 mm en año seco; chakra 6 con 54 mm; 7 de cada 10 semanas, correlación 0,68). Una pregunta
  sobre el precio de la papa: «la aplicación no tiene esos datos». Escape cierra el panel y
  devuelve el foco al botón.
- **Comprobado llamando a la función en un despliegue no público:** intento de inyección,
  declinado; otro `Origin`, 403; cuerpo inválido, 400; `GET`, 405; historial con una respuesta
  de 1 500 caracteres, aceptado.
- **Errores del modelo vistos y corregidos en el resumen de datos:** dijo «el nivel de agua está
  alto» (era riesgo alto), «comparado con mediciones de campo» (es contra el satélite) y
  «3,1 mm» (son puntos de porcentaje). El resumen ahora nombra el riesgo, dice que no hay
  mediciones en campo y aclara la unidad. Pueden aparecer otros: nadie revisa cada respuesta.
- **Comprobado en el APK v4, en emulador (Android 14, WebView 113):** el botón sale, el panel
  abre sin que salte el teclado y la pregunta sugerida de la chakra 6 responde en inglés, sin
  asteriscos. Captura: `docs/pruebas/emulador-2026-11-15/10-asistente-apk.jpg`. Ahí se vieron y
  se corrigieron dos fallos: el teclado tapaba las preguntas y la respuesta (PR 57), y el modelo
  dejaba `**negritas**` a la vista (PR 58). Observación sin arreglar: con el panel abierto en la
  portada, el botón «atrás» de Android cierra la app, no el panel.
- **No verificado:** el chat en un teléfono real; escribir una pregunta con el teclado en el APK
  (solo se tocó una sugerida); Distrito
  9 y 13; el quechua (el modelo responde en español); los límites de la cuenta gratuita de Groq
  con muchas preguntas seguidas o varios usuarios a la vez (si se agotan, el panel muestra un
  mensaje de límite); TalkBack. El límite por IP vive en la memoria de cada instancia y frena
  poco: está marcado como atajo en el código. `/code-review` y `/ponytail-review` no se
  corrieron: hubo revisión manual del diff y una revisión de seguridad con Opus, cuyos cuatro
  hallazgos se corrigieron. Codex: no verificado (sin cuota).
- **Cómo apagarlo sin tocar código:** borrar `GROQ_API_KEY` en Vercel y redesplegar; el panel
  muestra que el asistente no está configurado. Cómo revertir todo: en el panel de Vercel,
  «Promote» sobre `chakra-mvigndyoz-jencarlosmoral2-1127s-projects.vercel.app` (`9bc0135`).
- **APK:** el v4 carga la web pública, así que ya trae el asistente sin compilar nada. El APK v5 (pantalla sin conexión, NAS-63) sigue sin generarse: el CTO
  dijo que todavía no.

### Estado al 15-nov, 06:10: producción al día por la CLI de Vercel (manda sobre «producción atrasada» del bloque de las 05:55)

- **Desplegado a producción:** `main` en `9bc0135`, con `vercel deploy --prod` desde una copia
  limpia del commit (`git archive`). Aprobado por el CTO el 15-nov («despega por cli de vercel»).
  Despliegue `chakra-mvigndyoz-jencarlosmoral2-1127s-projects.vercel.app`, alias
  https://chakra-wheat.vercel.app.
  - Comprobado: responde 200; el bundle publicado (`index-C6f8M6HF.js`) es el mismo que el build
    local de `main`; portada en inglés renderizada desde producción, con «Latest data: Nov 11,
    2026» y la chakra 6 en «Act now».
  - No comprobado en producción: la ficha de la chakra 5 (el arreglo de NAS-64 se vio en local
    con el mismo código); Distrito 9 y 13.
- **Dato publicado: el del 11-nov.** El CTO delegó la elección («elige que dato se publica»). Se
  eligió el 11 porque el pitch, las capturas de las slides y el guion muestran la chakra 6 en
  «actúe»; con el dato del 12 no queda ninguna. El PR 53 deshizo el refresco del PR 52 para que
  `main` y producción sean el mismo commit: si Vercel vuelve y despliega `main`, no cambia nada.
  Para volver al dato nuevo: `cd engine && .venv/bin/python chakras.py --descargar`.
- **Cómo repetir el despliegue mientras Vercel no reaccione a GitHub:**
  `D=$(mktemp -d) && git archive main | tar -x -C "$D" && cd "$D" && npx vercel link --yes
  --project chakra && npx vercel deploy --prod --yes`. Se hace desde la raíz del repo, no desde
  `web/`: el proyecto ya tiene `web` como directorio raíz. `vercel link` deja un `.env.local`
  con un token en esa carpeta: es temporal y se borra con ella. Cómo revertir: en el panel de
  Vercel, «Promote» sobre el despliegue anterior.
- **Sigue igual:** Vercel no reacciona a los commits de GitHub; las cuentas de GitHub siguen
  ocultas al público.

### Estado al 15-nov, 05:55: `main` al día, producción atrasada (leer primero; el bloque de las 05:35 sigue vigente para GitHub y Vercel)

- **Producción NO tiene nada de lo de abajo.** Sirve el build de `da4b306` (NAS-62). Vercel sigue
  sin reaccionar a los commits. Para publicar hace falta que el CTO decida el despliegue por la
  CLI de Vercel (ver bloque de las 05:35) o que Vercel vuelva solo.
- **NAS-64 (PR 51), bug visible que ya está en producción:** la ficha de una chakra en «vigile»
  por agua (la 5) mostraba `chk.do.agua.medio.sin.sin`. El motor mandaba la variante `.sin` y la
  página le añadía otro `.sin`. Arreglado en `engine/chakras.py` (manda la clave base); la
  elección de variante pasó a `claveAccion` en `web/src/lib/chakras.ts`, con una prueba que
  exige que toda clave de acción de los datos generados exista en `es.json` y `en.json`.
  Apareció al renderizar la portada con los datos nuevos; la prueba en emulador no lo vio.
- **NAS-61, datos refrescados:** `ultimoDato` pasa del 11 al 12-nov. El 12 llovieron 7,4 mm y la
  chakra 6 baja de «actúe» a «vigile». **Ya no queda ninguna chakra en «actúe»:** la portada dice
  «Nada urgente. 4 para vigilar.» / «Nothing urgent. 4 to keep an eye on.» Renderizado en
  español e inglés con Chrome sin cabeza a 412 px: el texto de la ficha sale bien.
  - **Choca con el pitch:** las capturas de las slides y el guion muestran «1 chakra necesita
    atención ahora» con la chakra 6 en rojo (dato del 11-nov). Decide el CTO qué se publica:
    `main` tal cual (dato del 12, sin rojo) o el arreglo sin el refresco (commit `3e68085`, dato
    del 11, con rojo).
- **Trabajo de Pedro en `main`,** subido con ramas de otro nombre por decisión del CTO del
  15-nov («puedes subir los commits de pedro»), porque sus PR quedaron ocultos: README (PR 48,
  cierra NAS-29), formulario (PR 49, NAS-53 sigue abierto por el enlace de la demo) y slides en
  español e inglés con guion (PR 50, NAS-26 sigue abierto). En las slides quedan dos frases sin
  ajustar: «can forecast» / «puede anticipar» (slide 7) y «Whether our model can be trusted»
  (slide 4).
- **El repo es público por decisión del CTO** (lo confirmó el 15-nov).
- **Pruebas en `main`:** 74 del motor, 70 de la web, `tsc` y build.
- **No verificado:** `/code-review` y `/ponytail-review` en PR 46 y 51 (revisados a mano); Codex
  sin cuota (PR 38, 40, 43, 46 y 51 sin `verify-fix`); ningún check de Vercel desde el PR 45.
- **Siguiente paso:** (1) decisión del CTO sobre el despliegue y sobre qué dato se publica;
  (2) APK v5 cuando lo pida (NAS-63 ya está en el código) y cambiar su enlace en README y
  formulario; (3) NAS-26: video, enlace público del PDF, ensayo; (4) NAS-55 ensayo; (5) NAS-56
  envío antes de las 23:59.

### Estado al 15-nov, 05:35: BLOQUEOS de GitHub y Vercel (leer antes que nada; manda sobre todo lo de abajo)

Hechos comprobados a las 09:30 UTC del 15-nov. Causa desconocida en todos.

- **`gh` volvió** tras un `gh auth login` del CTO. PR 46 (NAS-63) mergeado: `main` en `bf78f1f`.
- **Vercel no reacciona a los commits.** El commit `25b6d69` de `main` lleva «Vercel is deploying
  your app» en `pending` desde las 04:18 UTC; el PR 46 y el commit `bf78f1f` no recibieron ningún
  check. **Un merge a `main` ya no llega a producción.** Producción sigue sirviendo el último
  despliegue bueno (bundle `index-B_09QR2O.js`, con la frase de NAS-62), que coincide con el
  código web de `main`: los merges posteriores solo tocaron `docs/` y `app/`.
  - Salida posible, **sin usar, la decide el CTO:** la CLI de Vercel está instalada y con sesión
    del CTO (`cd web && npx --no-install vercel whoami`); `web/` no está enlazado (`web/.vercel`
    no existe). Permitiría desplegar a producción sin pasar por GitHub.
  - NAS-61 (refrescar datos) depende de esto para que el dato nuevo se vea.
- **Las dos cuentas de GitHub están ocultas al público.** Los perfiles del CTO y de Pedro dan 404
  sin sesión; la API no encuentra al usuario de Pedro ni con sesión. El CTO puede entrar y operar.
- **Los PR de Pedro ya no se pueden abrir:** 29, 36, 37 y 39 dan 404 por API, y no se pueden
  recrear («A pull request already exists» para sus ramas). Sus commits ya mergeados siguen en
  `main` y sus ramas siguen en el remoto:
  - `nas-29-readme-ingles` (`e3c7d90`): README con los cuatro cambios pedidos hechos. Revisado;
    con la rama sobre `main` pasan `tsc`, 69 pruebas y build. **Listo para mergear.**
  - `nas-53-formulario-envio` (`8e6a386`): formulario con altitud y fuentes. Revisado. **Listo**,
    salvo el enlace de la demo (TODO).
  - `nas-26-slides-es-y-guion` (`8882585`): slides en español e inglés y `pitch/guion.md`, ya
    sobre `main`. Cifras y maquetación revisadas (14 páginas). Dos frases por ajustar: slide 7
    «can forecast» / «puede anticipar» en presente; slide 4 «Whether our model can be trusted».
  - Salida posible, **sin usar, la decide el CTO:** subir esos mismos commits a ramas con otro
    nombre y abrir los PR con la cuenta del CTO. Es rodear el ocultamiento que GitHub aplicó a la
    cuenta de Pedro; no se sabe si eso empeora el estado de la cuenta del CTO.
- **El repo figura como público** en la API (`visibility: public`), aunque sin sesión da 404.
  A las 03:30 UTC era privado. No se sabe quién lo cambió ni cuándo. Revisado: no hay archivos
  de claves rastreados ni en la historia (solo `app/.env.example`); una búsqueda de patrones de
  contraseñas y tokens en los últimos 400 commits no encontró nada.
- **Qué hacer primero (CTO y Pedro):** leer el correo de GitHub de las dos cuentas y escribir a
  https://support.github.com.

### Estado al 15-nov, 04:50: NAS-63 arreglado en el código, APK sin compilar; GitHub a medias (manda sobre lo de abajo)

- **NAS-63:** `app/App.tsx` muestra la pantalla de «sin conexión» en español e inglés a la vez
  («No se pudo abrir CHAKRA. Revise su conexión a internet y vuelva a intentar.» / «CHAKRA could
  not open. Check your internet connection and try again.»), botón «Reintentar · Retry» en color
  de marca. Pedido por el CTO el 15-nov, con la orden de **no compilar el APK todavía**.
  - Por qué los dos idiomas: sin red el cascarón no sabe qué idioma eligió la persona en la web.
  - Verificado: `cd app && npx tsc --noEmit` limpio; pantalla vista en Expo Go 58 en el emulador,
    y «Reintentar» carga la app al volver la red
    ([captura](pruebas/emulador-2026-11-15/9-sin-conexion-nueva.jpg)).
  - No verificado: en un APK; con TalkBack. `/code-review` y `/ponytail-review` no se corrieron
    (diff de textos y un color, revisado a mano). Codex: no verificado (sin cuota).
  - **Falta:** compilar el APK v5 con EAS cuando el CTO lo pida y cambiar el enlace del APK en el
    README (PR 36) y en el formulario (PR 37). Hasta entonces el APK v4 conserva la pantalla vieja.
  - En el emulador quedó instalado Expo Go (lo instaló `expo start --android`).
- **GitHub:** a las 04:18 UTC un `git pull` devolvió «Your account is suspended»; desde entonces
  `gh` da `Bad credentials (HTTP 401)` y el perfil público del CTO da 404 sin sesión. SSH sigue
  funcionando (`git fetch` y `git push`). El CTO dice que la web le funciona. Un
  `gh auth login` suyo caducó sin completarse. **Sin `gh` no se pueden abrir, revisar ni mergear
  PR, ni mirar el estado de Vercel.** Causa desconocida.
- **Rama `nas-63-pantalla-sin-conexion`:** subida por SSH, sin PR hasta que vuelva `gh`. Este
  bloque del handoff viaja en esa rama.
- **Pedro, sin revisar en un PR:** commit `477a712` en `nas-26-demo-slides` (slides en español,
  slides en inglés reescritas, `pitch/guion.md`). Revisado por SSH: cifras y maquetación bien.
  Pendiente de decirle: la rama choca con `main` en `slides.html` y `slides.pdf`; slide 7 dice
  «can forecast» / «puede anticipar» en presente para algo que no existe; slide 4 dice «Whether
  our model can be trusted», más de lo que muestra la validación.

### Estado al 15-nov, 00:30: APK probado en emulador (completa el bloque de las 00:20)

- **Informe y capturas:** [pruebas/emulador-2026-11-15/README.md](pruebas/emulador-2026-11-15/README.md).
  Pedido por el CTO el 15-nov. Emulador Android 14, AVD `quivo_trufi3`, APK v4, con `adb`.
- **Pasa:** bloques y contadores de la portada, tipo de año y tarjetas de Comparar, Calendario,
  Confianza (con la frase nueva de NAS-62), los tres idiomas, botón «atrás» de Android, y las
  cuatro pantallas con la red cortada si la app ya estaba abierta.
- **Fallo nuevo, NAS-63 (Backlog):** al abrir sin red, la pantalla de error sale solo en español,
  habla del «servidor» y trata de «tú». Arreglarlo pide otro APK y cambiar su enlace en el README
  y el formulario. Sin decidir.
- **No gira:** `app/app.json` fija la orientación vertical. Es lo configurado.
- **Lo que el emulador no prueba:** el sol, el dedo real, otros tamaños de pantalla, red lenta,
  TalkBack. Tampoco se probaron Distrito 9 y 13 dentro del APK.
- El emulador quedó apagado.

### Estado al 15-nov, 00:20: teléfono real probado según el CTO; quedan abiertos 7 issues (manda sobre los puntos 3 y 4 de «Siguiente paso» del bloque de las 23:48)

- **Cerrados en Linear el 15-nov por indicación del CTO**, con un comentario en cada uno que dice
  qué se comprobó y qué no:
  - **NAS-28** (URL pública): https://chakra-wheat.vercel.app/ responde 200 sin sesión; la apertura
    en teléfono la confirmó el CTO.
  - **NAS-40** (APK) y **NAS-30** (cascarón Expo): el CTO instaló y probó el APK v4 en un teléfono.
    **Criterio no cumplido:** el APK no abre sin red (es un `WebView` de la web pública, sin copia
    dentro). Declarado como límite en el README del PR 36. La prueba fue con el APK, no con Expo Go.
  - **NAS-51** (teléfono al sol): el CTO dice que se probó. No hay lista de fallos ni capturas; si
    hubo fallos, falta crearlos como issues.
- **De nada de esto hay evidencia en el repo:** es lo que dijo el CTO el 15-nov. Claude no vio el
  teléfono.
- **Siguen abiertos:** NAS-61 (refrescar datos, antes de las 12:00), NAS-29 (PR 36), NAS-53
  (PR 37), NAS-26 (video de 30 s, enlace público del PDF, ensayo con reloj), NAS-55 (ensayo del
  pitch), NAS-56 (envío, antes de las 23:59) y NAS-24 (quechua, prioridad baja).

### Estado al 15-nov, 00:15: NAS-62 cerrado (resuelve el «Hallazgo sin issue» del bloque de las 00:10)

- **Qué cambió:** `conf.no.5` decía «Buena parte de la coincidencia viene de la estación» /
  «Much of the agreement…». Ahora dice «Una parte…» / «Part of the agreement…». Aprobado por el
  CTO el 15-nov («adelante con el cambio de la frase de Confianza»). El párrafo «Límites» de
  `engine/README.md` era de la época de GWETROOT («no hay medición»); ahora separa SMAP de
  GWETROOT.
- **Por qué:** al quitar la estación (cada semana menos la media de su semana del año), modelo y
  satélite siguen coincidiendo. Semanas en el mismo tercil, con y sin estación: La Maica 110 y
  96 de 150; Distrito 9, 112 y 101; Distrito 13, 104 y 93. Por azar serían unas 50. Correlación
  sin estación: 0,63, 0,65 y 0,65 (con estación 0,68, 0,69 y 0,68).
- **Límites del cálculo:** son 3 años, la media de cada semana del año sale de 3 valores. Los
  terciles se calcularon en Python sobre la serie sin redondear, con otra regla de empates que la
  pantalla (que da 108, 108 y 104): no se corrió con las funciones de `confianza.ts`.
- **Verificado:** 69 pruebas de la web, `tsc` y build. Diff de tres archivos revisado a mano.
- **No verificado:** la frase renderizada en la pantalla; `/code-review` y `/ponytail-review` no
  se corrieron (el diff son dos cadenas de texto y un párrafo de README, sin lógica). Codex: no
  verificado (sin cuota).
- **Pendiente de Pedro:** el README del PR 36 repite «Much of the agreement comes from the
  season»; avisado en el PR.

### Estado al 15-nov, 00:10: PR 39 mergeado, PR 36 y 37 revisados (manda sobre el punto 2 de «Siguiente paso» del bloque de las 23:48)

- **PR 39 (slides, parte de NAS-26) mergeado** por el CTO con squash (`af5a10d`). Aprobado por el
  CTO el 15-nov («adelante con el merge») con el check de Vercel del PR en rojo: el rojo era el
  bloqueo del plan Hobby a los commits de Pedro, no el build. Tras el merge, Vercel desplegó el
  commit de `main` en verde. Revisado antes: las 7 páginas del PDF, `slides.html` y
  `pitch/img/trust.png` (titular de SMAP). Slide 3 (320, 620 y 580 mm; helada baja, alta, alta;
  6, 3 y 4 meses) y slide 5 («7 of 10», 108 de 150, 0,68) coinciden con los datos de La Maica.
  NAS-26 sigue abierto: faltan el video de 30 s, el enlace público del PDF y el ensayo.
- **PR 36 (README) y PR 37 (formulario) siguen abiertos**, con las cifras de SMAP ya puestas por
  Pedro y cambios pedidos en comentarios del 15-nov, 04:00 UTC:
  - Altitud: «valley near 2,550 m» no vale para Distrito 13 (2 884 m en `engine/zonas.json`).
  - Solo README: «Node 20 or newer» se queda corto; Vite 8 pide `^20.19.0 || >=22.12.0`.
  - Fuentes que faltan: NASA SRTM 30 m (altitud de las zonas) y OpenStreetMap (coordenadas).
  - Solo formulario: el enlace de la demo depende de NAS-26.
  Se mergean cuando Pedro suba esos cambios; el check de Vercel de sus PR seguirá en rojo.
- **Hallazgo sin issue:** `conf.no.5` dice que gran parte de la coincidencia viene de la
  estación. Con SMAP la correlación de anomalías es 0,63 a 0,65, casi igual a la total (0,68 a
  0,69): el número propio no respalda la frase. Subestima, no infla. El README del PR 36 la
  repite. Decide el CTO si se cambia.
- **No verificado:** build de la rama del PR 36 (añade `description` a `web/package.json`; JSON
  válido); contenido de los enlaces de NSIDC y AppEEARS del formulario.

### Estado al 14-nov, 23:48: NAS-60 cerrado y avisos en los PR de Pedro (manda sobre «Siguiente paso» de los bloques de abajo)

- **NAS-60 hecho:** `docs/design/DESIGN.md` al día. Secciones nuevas 9 (movimiento), 10 (jerarquía
  de pantalla y receta de pantalla nueva), 11 (plegables: `Plegable`, `Colapso` y `<details>`),
  12 (estado elegido y pulsado) y 13 (símbolo). Corregido en la sección 4 lo que el código
  contradecía: el recordatorio no es fijo, el borde de la tarjeta principal mide 2 px y no 3,
  `DataStamp` lleva selector de zona. Excepciones documentadas: `.spin` de `LoadingState` es el
  único bucle; `.chev` y `.seg-opt` usan duraciones sueltas; `--dur-3` no se usa. La regla de
  «cuál plegable usar» es deducida del uso real (la leyenda es `<details>` en la portada y
  `Plegable` en Calendario). Escrito leyendo el código, sin renderizar nada.
- **Corrección a este documento:** el bloque de las 23:40 daba como «error típico» de SMAP 2,1 a
  2,4 puntos (antes 0,9). Eso era el error medio absoluto. El error típico (RMSE) que muestra la
  pantalla es 3,1 (La Maica), 3,0 (Distrito 9) y 3,2 (Distrito 13); con GWETROOT era 1,3. Ya
  corregido arriba. Semanas que coinciden: 108, 108 y 104 de 150 (con GWETROOT, 125 de 156).
- **Avisos dejados en los PR de Pedro** (aprobado por el CTO el 14-nov, cerca de medianoche):
  comentarios en los PR 36 (README en inglés), 37 (formulario de envío) y 39 (slides) con las
  líneas que quedaron viejas (GWETROOT, «8 de 10», 0,94, «SMAP is not in the app yet») y los
  números nuevos. En el PR 39, además, `pitch/img/trust.png` puede ser la captura anterior a
  SMAP (no se abrió la imagen) y `pitch/slides.pdf` se regenera. **Antes de mergear cualquiera
  de los tres hay que comprobar que Pedro los actualizó.**
- **Codex:** la sesión está abierta («Logged in using ChatGPT») pero sin cuota hasta el
  3-dic-2026 según el propio Codex. No se puede ver desde aquí qué plan tiene esa cuenta. Los
  PR 38 y 40 siguen sin `verify-fix`.
- **Siguiente paso concreto, en orden:**
  1. **NAS-61, domingo por la mañana:** `cd engine && .venv/bin/python chakras.py --descargar`,
     pytest, PR y merge antes de las 12:00 (congelamiento).
  2. Revisar y mergear los PR 36, 37 y 39 de Pedro cuando lleven los números de SMAP; tras cada
     merge suyo, mirar el estado de Vercel del commit en `main`.
  3. Teléfono real: NAS-51 (Pedro), NAS-40 y NAS-30 (APK e instalación), NAS-55 (ensayo).
     Quechua: NAS-24.
  4. Entrega antes de las 23:59 del domingo: NAS-56.
  5. Si sobra tiempo, por valor: el gráfico de Confianza coloca los puntos por orden y no por
     fecha (esconde el hueco de 6 semanas de SMAP); filtrar SMAP por la bandera de calidad.
- **Pruebas en `main`:** 74 del motor, 69 de la web. Sin ramas a medias.

### Estado al 14-nov, 23:50: NAS-59 cerrado (manda sobre el punto 1 de «Siguiente paso» del bloque de las 23:00)

Lo que quedó sin verificar del pulido y de la marca ya se comprobó contra producción (Chrome
sin cabeza, 320 y 412 px) y los fallos se arreglaron en el PR de la rama
`nas-59-arreglos-pulido`.

- **Pasa:** teclado y foco en las cuatro pantallas (orden lógico, contenido plegado sin paradas
  de tabulación ni expuesto al árbol de accesibilidad, objetivos de 44 px o más); cambio de
  ruta (el foco va a `main`, el título de la página cambia, hay enlace «Ir al contenido»);
  movimiento reducido (0 animaciones en las cuatro pantallas; sin la preferencia la misma
  medición detecta 46); Distrito 9 y Distrito 13 en Comparar, Calendario y Confianza, en
  español e inglés (24 combinaciones sin desborde, sin errores de consola, sin claves crudas);
  el anillo como favicon a 16 y 32 px (en fondo oscuro la baldosa casi se funde, contraste
  1,16, pero la «C» se lee).
- **Arreglado:**
  1. Calendario, lista para lector de pantalla: la rotación B decía «Haba: de jul a ago» y
     «Haba: de jun a jun»; ahora dice «Haba: de jun a ago». La lista sale de los tramos reales
     (`tramosSembrados` en `web/src/lib/calendario.ts`), no de los segmentos visuales. Prueba
     nueva con los datos reales; falla sin el arreglo.
  2. Calendario: el tinte del botón de rotación elegido no se veía (`bg-surface` tapaba a
     `bg-brand-tint`).
  3. Portada: la píldora de filtro pulsada perdía el anillo de foco. El estado pulsado es ahora
     un anillo interior (marca y blanco) y el `outline` queda para el foco. Comprobado en los
     cuatro niveles.
  4. El anillo de foco se recortaba 1 px dentro de los plegables (`.plg-inner`, de 4 a 6 px).
  5. Claves sin uso borradas: `prio` y `cal.intro`. `rank` se queda: la usa
     `web/src/lib/estrategias.test.ts`.
- **Decidido no tocar (chairman, 14-nov):** `aria-controls` en el botón de escala de
  `DataStamp` (`aria-expanded` solo es válido); mover el foco al `h1` al cambiar de ruta (hoy
  va a un `main` sin nombre accesible: mejora opcional, falta probarla con lector real, NAS-51);
  el orden de los meses de helada en la lista («jul, ago, jun», orden de año agrícola).
- **Verificado en la rama:** `tsc -b` limpio, 69 de 69 pruebas de la web, build correcto;
  `/code-review low` sin hallazgos (también sobre el rango `1d188a3^..fe66501`: de ahí salieron
  los puntos 2 y 5); revisión ponytail sin hallazgos.
- **No verificado:** lector de pantalla real; pestaña real del navegador; WebView de Android,
  Safari y Firefox; quechua. Producción igual a `main` solo por nombre de bundle. La lista
  para lector de pantalla ya no descarta tramos con meses fuera de 1 a 12 (los datos de hoy
  no tienen ninguno).
- **Codex: no verificado (sin cuota).** `/codex-debug verify-fix` salió con exit 3: límite de
  uso hasta el 3-dic-2026. El mensaje ofrece «free trial of Plus»: puede que la sesión de
  Codex de esta máquina no esté en la cuenta con Plus. Pendiente correrlo sobre los PR 38 y
  el de NAS-59 cuando haya cuota.
- **Pendiente que no es de Claude:** los PR 36 (README en inglés) y 37 (formulario de envío),
  de Pedro y abiertos, citan GWETROOT, «8 de 10», 0,94 y «SMAP is not in the app yet». Ya no
  es cierto (ver bloque de las 23:40). Aviso dejado en NAS-39; en los PR no se comentó.
- **Siguiente paso concreto:** NAS-60 (`docs/design/DESIGN.md`), luego NAS-61 el domingo por
  la mañana (refrescar datos antes de las 12:00), y lo del teléfono real (punto 6 de abajo).

### Estado al 14-nov, 23:40: SMAP real en Confianza (manda sobre lo que el bloque de las 23:00 dice de SMAP)

- **NAS-38 y NAS-39 cerrados con el PR de la rama `nas-38-smap-serie`.** La tarea de AppEEARS
  terminó; `descargar_smap.py bajar` funcionó a la primera con el CSV real (sin tocar el
  parser). Entran `engine/data/smap_<zona>.csv` (unas 392 filas cada uno, 28-jun-2022 a
  4-jul-2025, 8,6 KB) y los tres `confianza_<zona>.json` con `fuenteValidacion: "SMAP"`.
- **Resultado, tal cual:** el modelo coincide con el satélite en 7 de cada 10 semanas en La
  Maica, 7 en Distrito 9 y 6 en Distrito 13 (con GWETROOT eran 8). Correlación 0,68, 0,69 y
  0,68 (antes 0,94); error típico (RMSE, el que muestra la pantalla) 3,1, 3,0 y 3,2 puntos (antes 1,3); correlación de anomalías
  0,63 a 0,65. 150 semanas, del 4-jul-2022 al 23-jun-2025. Es la primera comparación
  independiente: el 0,94 anterior salía de dos cuentas hechas con el mismo clima de POWER.
- **Límite nuevo en pantalla** (`conf.no.6`, solo con fuente SMAP): el satélite mide la capa de
  arriba del suelo, unos 5 cm, y el modelo calcula el agua hasta las raíces. Fuente: guía de
  usuario de SPL3SMP_E v6 de NSIDC, sección 1.1, «approximately the top 5 cm of the soil
  column» (https://nsidc.org/sites/default/files/documents/user-guide/spl3smp_e-v006-userguide.pdf).
- **Verificado en la rama:** 74 pruebas del motor, 68 de la web, `tsc -b` limpio, build
  correcto; `/confianza` a 412 px en las tres zonas sin desborde ni errores de consola;
  `/code-review low` y revisión ponytail sin hallazgos que bloqueen.
- **No verificado / límites abiertos:**
  - La descarga no filtra por calidad (`retrieval_qual_flag`); la zona es periurbana y con
    montaña, así que puede haber lecturas que la NASA no recomienda dentro de la serie.
  - SMAP pasa 2 o 3 veces por semana (una semana tiene una sola lectura); el modelo promedia
    7 días.
  - Hueco de 51 días en SMAP desde el 5-ago-2022: faltan 6 semanas. El gráfico de Confianza
    coloca los puntos por orden y no por fecha (`web/src/pages/Confianza.tsx`, función `x`),
    así que el hueco no se ve y la línea une los extremos. Los números no cambian.
  - No se comprobó si las tres zonas caen en el mismo píxel de 9 km o en vecinos (las series
    son casi iguales, no idénticas).
  - La validación llega al 23-jun-2025; «Último dato» dice 31-dic-2025 (es la fecha de POWER).
  - Inglés y quechua de `/confianza` con SMAP: solo se comprobó por DOM que la línea nueva
    aparece en inglés. Codex: no corrido.
- **Sigue pendiente de la cuenta de Earthdata:** cambiar la clave tras la entrega (quedó escrita
  en un chat anterior).

### Estado al 14-nov, 23:00 (manda sobre todo lo que sigue, salvo SMAP: ver arriba)

Escrito para que una sesión nueva arranque desde aquí, sin el chat anterior.

**Decidido**

- **Marca: símbolo «Anillo de rotación»** (dirección A de la propuesta B). Lo eligió el CTO el
  14-nov a las 22:55, entre cuatro símbolos. Documento: [design/BRAND.md](design/BRAND.md).
  Propuestas guardadas en `docs/design/propuestas/marca-a.html` y `marca-b.html`. Páginas
  privadas: https://claude.ai/artifact/MJMQoMN217nPQZziV8cAeJ (A) y
  https://claude.ai/artifact/NLcKNKeigkHeEuNk5ExAmj (B); se publicaron con la cuenta de Claude
  anterior al cambio de cuenta del 14-nov noche, así que pueden no abrir con la cuenta nueva.
- **Pulido (NAS-41), principio:** una respuesta primero, el detalle a pedido. Animaciones cortas
  y con propósito, nada en bucle, apagadas con `prefers-reduced-motion`.

**Mergeado desde el bloque anterior**

- PR 27: icono propio del APK que cabe en el recorte circular y barra de estado visible.
- PR 28 (parte de NAS-41): cabecera de una fila (56 px); portada con frase-resumen
  (`resumen()` en `web/src/lib/chakras.ts`), campo 3D en el primer pantallazo, contadores como
  píldoras de filtro y explicaciones plegadas en «Cómo leerlo»; `DataStamp` compacto; base de
  movimiento (`--dur-1/2/3`, `--ease-out` en `tokens.css`; clases `.page-in`, `.fade-in`,
  `.press` y regla global de movimiento reducido en `index.css`). Producción ya lo sirve
  (comprobado: los archivos de https://chakra-wheat.vercel.app coinciden con el build).
  Revisado por lectura completa del diff y capturas a 320 y 412 px; **`/code-review` no se
  corrió sobre este PR**.
- Pruebas en `main`: 74 del motor, 68 de la web.

**Cerrado después de escribir el bloque (23:10): no queda nada a medias en ramas**

- PR 31 (NAS-58): el anillo en `Logo` (`web/src/components/Icon.tsx`), `web/public/favicon.svg`,
  `app/assets/chakra.svg`, `app/assets/generar.sh` y los PNG del cascarón.
- PR 32 (cierra NAS-41): Comparar con el tipo de año arriba, una tarjeta protagonista y las
  otras rotaciones en filas que se despliegan; Calendario con una rotación a la vez y la
  leyenda plegada; Confianza con titular, gráfico y aviso a la vista, y números y límites
  plegados. Componente nuevo `web/src/components/Plegable.tsx` (botón con `aria-expanded` y alto
  animado; no usa `<details>`, a diferencia de «Cómo leerlo» de la portada) y
  `web/src/styles/pantallas.css`.
- Pruebas en `main` tras los dos merges: `tsc -b` limpio, 68 de 68 de la web, build correcto.
- **Producción comprobada** (https://chakra-wheat.vercel.app, 412 px, Chrome sin cabeza): las
  cuatro pantallas cargan con el anillo en la cabecera, sin desborde horizontal y sin errores
  de consola; `favicon.svg` es el anillo.
- Ninguno de los PR 28, 31 y 32 pasó por `/code-review`: se revisaron leyendo el diff y con
  capturas.

**Siguiente paso concreto, en orden (cada uno tiene su issue en Linear)**

1. **HECHO (ver bloque de las 23:50).** NAS-59, lo no verificado del pulido y de la marca: `/code-review low` sobre los PR 28,
   31 y 32 (rango `1d188a3^..fe66501`); teclado y foco en los plegables; lector de pantalla
   con el `main` que se vuelve a montar al cambiar de ruta; movimiento reducido; Distrito 9 y
   Distrito 13 en Comparar, Calendario y Confianza; el anillo como icono de pestaña en un
   navegador real. Los arreglos, a un subagente Sonnet.
2. **HECHO (ver bloque de las 23:40).** NAS-38 y NAS-39, SMAP.
3. **PR 29 de Pedro (NAS-57): mergeado por él a las 23:17 y revisado después por el CTO
   (14-nov, 23:25). Sin hallazgos que arreglar.** La arveja de la rotación C pasa de 1-abr a
   1-jul. Comprobado: la cita es exacta (FAO, «Calendario de cultivos – América Latina y el
   Caribe», página impresa 47, PDF de 2006: arveja en Valles Interandinos, julio con riego y
   septiembre sin riego; haba solo en el Altiplano); `comparador.py` regenera los tres
   `estrategias_<zona>.json` sin diferencias; 74 pruebas del motor, 68 de la web, build
   correcto. El orden de las rotaciones no cambia (A, B, C); la falta de agua de C sube
   (La Maica, año seco: de 490 a 580 mm).
   **Ojo con el despliegue:** Vercel bloquea los commits de Pedro (plan Hobby), así que su merge
   no llegó a producción por sí solo; llega con el siguiente merge del CTO. Tras cualquier
   merge de Pedro hay que mirar el estado de Vercel del commit en `main`
   (`gh api repos/JoseluisLarrazabal/chakra/commits/<sha>/status`).
   Queda de ese PR, anotado en NAS-59: en Calendario, el texto para lector de pantalla de la
   rotación B dice «Haba: de jun a jun». Límite que sigue abierto: la fuente define los valles
   hasta 2 000 msnm y las zonas están cerca de 2 550 m; el día 1 es elección del equipo.
4. **NAS-60, `docs/design/DESIGN.md`:** sección de movimiento, jerarquía nueva de pantallas,
   los dos plegables y el símbolo.
5. **NAS-61, domingo por la mañana:** `cd engine && .venv/bin/python chakras.py --descargar`,
   pytest, PR y merge antes de las 12:00 (congelamiento).
6. **Teléfono real:** NAS-51 (Pedro, al sol), NAS-40 y NAS-30 (APK e instalación), NAS-55
   (ensayo). Quechua: NAS-24.
7. Entrega antes de las 23:59 del domingo: NAS-56. De Pedro: NAS-29, NAS-53, NAS-26, NAS-28.

**APK**

- **v4 (anillo), sin login:**
  https://expo.dev/artifacts/eas/UgXpFLKcQ_zZTgt4bzruv26nFTwYooFJwAHHrCGzgiY.apk (68 MB).
  Comprobado en el emulador a las 23:10: instala, el anillo se ve entero en el recorte
  circular del cajón de apps, y la app abre con la portada nueva y el anillo en la cabecera.
  Enlace dejado en NAS-40 y NAS-58. **Este es el APK para el ensayo.**
- v3 (símbolo anterior): https://expo.dev/artifacts/eas/yLr0GmPNjgnThMlaY3aBP3f99Kjhac-8JSFLZyw0cLw.apk
- Sigue sin abrir sin red y sin pantalla de arranque propia. No probado en un teléfono real.
- Para repetir el build: `cd app && npx eas-cli build --platform android --profile preview`
  (unos 6 minutos; sube el repo entero, no hay `.easignore`).

**SMAP (NAS-38):** la tarea pasó de `pending` a `processing` (visto a las 22:56, tras 4 h 40 min
en cola). Pasos para retomar: los del bloque de las 18:30. No hay ningún vigilante corriendo.

**Emulador:** AVD `quivo_trufi3` (Pixel 6, Android 14, del otro proyecto del CTO), arrancado
con `-no-snapshot-save`, visible como `emulator-5554`; tiene instalada `com.chakra.app` (v4).
Al cerrar la sesión no se apagó ni se desinstaló la app: queda a decisión del CTO.

**Linear:** NAS-41 y NAS-58 cerrados. Creados el 14-nov noche: NAS-59 (lo no verificado),
NAS-60 (DESIGN.md) y NAS-61 (refrescar datos el domingo), los tres del CTO, hito H4. Siguen In
Progress: NAS-40, NAS-30, NAS-38, NAS-39. De Pedro, sin tocar:
NAS-29, NAS-26, NAS-53, NAS-51, NAS-28, NAS-24.

**No verificado**

- Teléfono real (web y APK); quechua en pantalla; lector de pantalla con el `main` que se
  vuelve a montar al cambiar de ruta.
- El anillo como favicon en una pestaña real y como icono en un teléfono (en el emulador sí).
- Revisión de un agrónomo; Codex.

### Estado al 14-nov, 18:30

- **APK generado (NAS-40, PR 24):** EAS Build con la cuenta de Expo `shadow00` (sesión ya
  abierta en esta máquina; el CTO aprobó usarla el 14-nov), proyecto `@shadow00/chakra`, perfil
  `preview` de `app/eas.json`. Descarga, sin login:
  https://expo.dev/artifacts/eas/luD_oVz0wp0eNK6H6_GU_0KiKqu7LZdKutwPrg2Ay5A.apk (65 MB).
  Comprobado: baja, es un APK válido y el bundle lleva la URL pública. **No comprobado: instalarlo
  en un teléfono.** No abre sin red (es un `WebView` de la web pública), aunque NAS-40 lo pedía.
  EAS subió el repo entero (16,1 MB), no solo `app/`: no hay `.easignore`. Para repetir:
  `cd app && npx eas-cli build --platform android --profile preview`.
- **SMAP en cola (NAS-38):** tarea enviada a AppEEARS el 14-nov 18:15 con
  `engine/descargar_smap.py enviar`; login y envío funcionaron. Id de la tarea en
  `engine/data/.smap_tarea` (no versionado). Cuenta de Earthdata en `~/.netrc` de esta máquina
  (la dio el CTO; es la de Pedro; **la clave quedó escrita en el chat: hay que cambiarla tras la
  entrega**). **Para retomar:** `cd engine && .venv/bin/python descargar_smap.py estado`; con
  `done`: `descargar_smap.py bajar`, luego `validacion.py`, pytest, y PR con los tres
  `smap_<zona>.csv` y los tres `confianza_<zona>.json`; revisar `/confianza` en navegador (los
  textos de SMAP ya existen: `conf.titular.SMAP`). El formato real del CSV de resultados no está
  comprobado: si `bajar` falla, el error lista las columnas que llegaron.
- **Cascarón:** la web pública es la dirección por defecto; `app/.env.local` ya no hace falta.
- **Falsa alarma cerrada:** los botones de tipo de año miden 44 px o más; `shot.cjs` medía el
  `input` interno.
- **Ramas remotas ya mergeadas sin borrar** (el borrado en lote fue bloqueado por permisos).
- **Pruebas en `main`:** 74 del motor, 66 de la web. Sin PR abiertos.

### Estado al 14-nov, 18:20

- **Validación en `main` y publicada (NAS-39, PR 19 y 20):** `engine/validacion.py` escribe
  `web/src/data/confianza_<zona>.json`. Resultado contra GWETROOT, 156 semanas (4-jul-2022 a
  23-jun-2025): 8 de cada 10 semanas coinciden por terciles, correlación 0,94, error 1,3 puntos.
  **Ese número prueba poco y la app lo dice:** el modelo y GWETROOT salen de datos de clima del
  mismo servicio (POWER); la referencia se ajusta a la escala del modelo (no se evalúa el nivel
  absoluto: GWETROOT nunca baja de 0,50 y el modelo llega al punto de marchitez el 31 % de las
  semanas); la correlación de anomalías (0,97) usa tres valores por semana del año y es poco
  robusta. `web/src/lib/confianza.ts` clasifica por terciles de cada línea.
- **SMAP (NAS-38, PR 22):** `engine/descargar_smap.py` (`enviar`, `estado`, `bajar`) pide a
  AppEEARS solo los tres puntos, producto `SPL3SMP_E.006`, capa
  `Soil_Moisture_Retrieval_Data_AM_soil_moisture`. Lee la cuenta de `~/.netrc`.
  **Nunca corrió contra el servicio real:** no hay credenciales en esta máquina. Pedro tiene
  cuenta (NAS-47) y bajó un granulo global de un día (621 MB), que no sirve como serie. Pasos
  en el comentario de NAS-38. Con los CSV, `python validacion.py` cambia solo a SMAP. Revisión
  de seguridad hecha por el chairman sobre el diff: sin hallazgos.
- **Enlace para los jueces (NAS-28, PR 21):** https://chakra-wheat.vercel.app/?lang=en#/comparar .
  Comprobado en producción: abre en inglés.
- **APK (NAS-40):** en preparación, rama `nas-40-eas-apk` (`app/eas.json`). El build necesita
  que el CTO corra `npx eas-cli login`.
- **Esperando al CTO:** probar el cascarón con Expo Go (NAS-30); `eas-cli login`; decidir quién
  corre la descarga de SMAP (su cuenta aquí o Pedro en su máquina).
- **Pruebas en `main`:** 74 del motor, 66 de la web.

### Estado al 14-nov, 18:15

- **H2 «Datos reales» cerrado en `main`** (PR 15, 16 y 17). Portada, comparador y calendario
  muestran datos del motor en https://chakra-wheat.vercel.app . Comprobado: 57 pruebas del motor,
  59 de la web, `tsc` y build; navegador sin cabeza a 320 y 375 px en español e inglés (sin
  desbordes, sin claves crudas, sin errores de consola) y clic real en los 12 bloques 3D.
- **Comparador (NAS-35):** `engine/comparador.py` + `engine/rotaciones.json` escriben
  `web/src/data/estrategias_<zona>.json`. Reglas y umbrales en `engine/README.md` («Comparador»):
  son de la herramienta, sin fuente. **Resultado que hay que saber explicar:** la rotación
  actual (maíz) queda primera en las tres zonas; B (maíz + haba) y C (papa + arveja) dan falta
  de agua alta en los tres tipos de año y helada alta, porque el segundo cultivo crece en la
  época seca. Las fechas de siembra de haba y arveja son un supuesto del equipo: NAS-57 (Pedro)
  pide fuente o cambiarlas.
- **Estado de hoy (NAS-36):** `engine/chakras.py` baja POWER de 2026 con `--descargar`
  (`engine/data/power_<zona>_2026.csv`, último día con dato 2026-11-11) y escribe
  `web/src/data/chakras_<zona>.json` para 12 chakras de demostración
  (`engine/chakras_demo.json`). No emite helada (falta pronóstico) y no sabe si se regó.
  **Para refrescar antes de la demo:** `cd engine && .venv/bin/python chakras.py --descargar`,
  correr pytest, commit de los CSV y JSON que cambien.
- **Web (NAS-37):** `web/src/data/` carga los JSON generados y cae a `web/src/fixtures/` si
  falta alguno. Selector de zona en el sello de datos; por defecto La Maica. Claves `est.*` y
  `chk.*` nuevas en `es.json` y `en.json`; el quechua cae al español.
- **En curso, NAS-39 (validación):** ramas `nas-39-validacion` (motor: `engine/validacion.py`,
  `confianza_<zona>.json`) y `nas-39-confianza-web` (categorías por terciles en
  `web/src/lib/confianza.ts`, textos). Decisiones del chairman: referencia GWETROOT de POWER
  (comparación entre dos modelos, se declara); la referencia se ajusta a la escala del modelo;
  periodo = tres últimos años agrícolas; se reporta también la correlación de anomalías para no
  inflar el resultado con la estacionalidad. SMAP entra si aparece
  `engine/data/smap_<zona>.csv`; hace falta una cuenta de Earthdata (NAS-47, sin hacer).
- **Siguiente paso:** cerrar NAS-39 (revisar, PR, merge, verificar `/confianza` en navegador);
  el CTO prueba el cascarón en su teléfono (NAS-30) y corre `npx eas-cli login` para el APK
  (NAS-40); pulido minimalista (NAS-41) solo después.
- **Pendiente menor para NAS-41:** los botones de tipo de año miden 40 px de alto en inglés a
  375 px; el punto suelto después del selector de zona.

### Estado al 14-nov, 17:00

- **Equipo en el repo:** Pedro ya es colaborador (`PedroRolonGh2003`) y mergeó los PR 4 a 9:
  `engine/zonas.json`, `engine/descargar_power.py` con los CSV de POWER 2001–2025,
  `engine/cultivos.json`, [reglas-rotacion.md](reglas-rotacion.md), revisión del inglés y nombre
  único de la portada. NAS-32 cerrado.
- **Contrato congelado (NAS-8, 14-nov 17:00):** `web/src/types.ts` tal como está en `main`
  (`RespuestaEstrategias`, `RespuestaConfianza`, `RespuestaChakras`). Un cambio va en un PR
  aparte que aprueba la otra persona. Acuerdos de uso: `zona` lleva el nombre visible de
  `zonas.json`; el motor escribe JSON generado en `web/src/data/`; los textos que el motor elige
  son claves con prefijo `est.` (lista en `CLAVES_I18N` de `engine/comparador.py`).
- **Motor (`engine/`, Python con biblioteca estándar; 32 pruebas en `main`):**
  - `et0.py` y `balance.py` (NAS-33, PR 11): ET0 Penman-Monteith FAO-56 y balance diario de la
    zona de raíces. Las pruebas reproducen los ejemplos 2, 3, 5, 8, 10 a 12, 18, 28, 36 y 37 de
    FAO-56, leídos de la fuente. Límites en `engine/README.md`.
  - `anios.py` (NAS-34, PR 10): años agrícolas en terciles de lluvia.
  - `datos.py` (NAS-44, PR 13): `leer_serie(zona_id)` es la entrada del motor. Corrige la
    temperatura por altitud y pone en 0 la lluvia diaria mayor a 100 mm.
  - En curso: `comparador.py` (NAS-35), rama `nas-35-comparador` en un worktree de
    `.claude/worktrees/`. Escribe `web/src/data/estrategias_<zona>.json`.
  - Entorno local: `engine/.venv` (no versionado). Pruebas:
    `engine/.venv/bin/python -m pytest -q engine`.
- **Hallazgos en los datos de POWER (14-nov):**
  - Las tres zonas caen en la misma celda (3126,04 m). Sin corregir, sus series son idénticas.
  - 704,44 mm de lluvia el 2020-06-04 y 108,69 mm el 2020-06-05. El valor está en la API, no es
    un fallo de la descarga. Con ese dato el año agrícola 2019 salía lluvioso; limpio, sale seco.
  - Con la corrección por altitud, La Maica pasa de 13,9 a 0,1 días de helada por año (mínima de
    0 °C o menos). El gradiente no vale en noches de helada. **Decisión del chairman:** el
    indicador de helada usa la temperatura de la celda sin corregir, como estimación prudente, y
    la app lo declara. No distingue zonas. Mejora posible: temperatura de superficie nocturna de
    MODIS a 1 km; no está hecha ni verificada.
- **Vercel resuelto (NAS-31):** el proyecto `chakra` es de la cuenta del CTO (Hobby, sesión de
  la CLI en esta máquina). Servía la raíz del repo privado en público
  (`/docs/handoff.md` daba 200). El 14-nov se puso `web` como directorio raíz y el preset de
  Vite con `vercel api /v9/projects/chakra -X PATCH`. **URL pública: https://chakra-wheat.vercel.app**
  (200, título CHAKRA; `/docs/handoff.md` y `/AGENTS.md` dan 404). Los commits de Pedro no
  despliegan (Hobby bloquea a otro autor en repo privado); salen con el siguiente merge del CTO.
  Para revertir: el mismo PATCH con `rootDirectory` vacío.
- **Cascarón Expo (NAS-30, PR 12):** `app/` con Expo SDK 58, `react-native-webview` 14.0.1 y
  `react-native-safe-area-context`. `tsc`, `expo-doctor` y `expo export` pasan. `app/.env.local`
  (no versionado) apunta a la URL pública. **Falta probarlo en un teléfono con Expo Go.**
- **Aviso al equipo:** actualización de estado en el proyecto de Linear (14-nov) con todo lo
  anterior y lo que se le pide a Pedro (NAS-47 Earthdata, nota de IA en NAS-29).
- **Siguiente paso, en este orden:**
  1. Cerrar NAS-35: revisar el diff, `/code-review` low, PR y merge.
  2. NAS-37: las pantallas leen `web/src/data/`, con selector de zona y las claves `est.*` en
     los diccionarios. Verificación en navegador con `docs/verificacion/shot.cjs`.
  3. NAS-36: estado de hoy por chakra. Hace falta bajar POWER de 2026 (el CSV llega al
     2025-12-31).
  4. Domingo: SMAP o GWETROOT (NAS-38, NAS-39), APK con EAS (NAS-40; el CTO corre
     `npx eas-cli login`), pulido (NAS-41), ensayo y envío.
- **No verificado:** el cascarón en un teléfono; que Expo Go de la tienda soporte el SDK 58;
  ningún técnico agrónomo revisó los números; textura del suelo (se usa suelo franco de la
  tabla 19 de FAO-56); fechas de siembra de haba y arveja (supuesto del equipo); Codex.

### Antes del 14-nov, 17:00

- **Repo remoto desde el 2026-11-14 (~16:00):** `git@github.com:JoseluisLarrazabal/chakra.git`,
  privado (ya existía vacío en la cuenta del CTO). Ramas `main` y `ui-ux-design` subidas; PR 1
  mergeado a `main` el 14-nov: https://github.com/JoseluisLarrazabal/chakra/pull/1 . Trabajo nuevo: rama por tarea desde `main`.
- **Backlog en Linear desde el 2026-11-14 (~16:50):** proyecto «CHAKRA · Entrega»
  (https://linear.app/nasa-space-apps-challenge/project/chakra-entrega-7d0e917aced6), hitos H1 a
  H4, 20 tareas del CTO y 15 de Pedro (en Linear figura como Pedro Fenalti). Mapa de issues en
  [backlog.md](backlog.md). El proyecto anterior «CHAKRA · UI/UX» quedó con todo cerrado o movido.
- **Modo hackathon (CTO, 14-nov ~17:00):** «speedrun»: se entrega todo lo que se pueda en el
  menor tiempo hasta el domingo por la tarde-noche. Flujo acordado en
  [flujo-de-trabajo.md](flujo-de-trabajo.md) (también como documento del proyecto en Linear) y
  `AGENTS.md` en la raíz para los agentes: un issue = una rama `nas-<n>-…` = un PR chico, squash
  y merge propio si pasan `tsc`, pruebas y build. **Gate aligerado para Claude en este
  proyecto:** por PR, las comprobaciones más `/code-review` en nivel low; `/ponytail-review`,
  `web-design-guidelines` y la verificación en navegador se corren una vez por hito, no por PR.
  `/security-review` solo si aparece un secreto, un endpoint o entrada de usuario. Codex: no se
  espera.
- **Aprobado por el CTO el 14-nov:** la portada 3D («me parece increíble»). Pidió un estilo más
  minimalista, a iterar **al final, cuando las funciones estén hechas** (NAS-41).
- **Hito activo:** M3 Pantallas. Hechas: `/comparar`, `/calendario`, `/confianza` y la portada `/`
  («Mis chakras», campo 3D). Faltan: `/municipio`, plantillas del bot, plantilla del pitch.
- **M3, tanda del 14-nov por la tarde (commit de cierre de sesión):**
  - `/calendario` (`web/src/pages/Calendario.tsx`, `web/src/lib/calendario.ts`): meses en
    vertical de julio a junio, una tarjeta por rotación, barras de cultivo y dos franjas (falta
    de agua en año seco, helada). Se apartó del mock a propósito: 12 meses en horizontal no caben
    a 320 px con letra de 16 px. Contrato: `Estrategia.riesgosMes`.
  - `/confianza` (`web/src/pages/Confianza.tsx`, `web/src/lib/confianza.ts`): titular «De cada
    10 semanas, el modelo coincidió con el satélite en N», gráfico SVG de dos líneas, números
    calculados desde la serie del fixture (una prueba lo exige), lo que no sabemos. El caso plan
    B se activa con `fuenteValidacion: "GWETROOT"` en `web/src/fixtures/confianza.json`.
  - Portada `/` (`web/src/pages/MisChakras.tsx`, `web/src/components/ChakraField.tsx`,
    `web/src/styles/chakras.css`): contadores por nivel, campo isométrico 3 × 4 con CSS 3D sobre
    botones, detalle de la chakra tocada. Semáforo aplicado en `tokens.css`.
  - **Verificado:** `npx tsc -b` limpio, `npm test` 29 pruebas, build. Chrome sin interfaz con
    `docs/verificacion/shot.cjs` en 320, 375 y 1440 px, español e inglés: sin desborde, texto de
    16 px o más, un `h1`, sin claves crudas, consola limpia. Capturas en `docs/design/capturas/`.
  - **Gate de esta tanda, corrido el 14-nov (~16:30):** `/code-review` (low), `/ponytail-review`
    y `web-design-guidelines`: 16 hallazgos, ninguno grave, aplicados por un subagente y
    re-verificados (29 pruebas). Clic real y teclado sobre los 12 bloques 3D a 320, 375 y
    1440 px con `docs/verificacion/clic3d.cjs`: todos seleccionan bien y miden 44 px o más.
    Cambios de fondo: `/confianza` calcula sus números desde la serie (ya no vienen en el
    contrato), los aciertos se redondean hacia abajo, la portada tiene cuarto contador
    «Sin dato» y estado vacío.
  - **No verificado:** lector de pantalla real; el quechua; Codex. El CTO todavía no dio su
    visto bueno a la portada 3D.
  - **Ajuste sugerido para la portada:** en un teléfono de 320 × 740 los cuatro contadores en
    2 × 2 dejan el campo 3D debajo del primer pantallazo (`docs/design/capturas/portada-3d-320.png`).
    Opción barata: «Sin dato» como fila delgada y la frase explicativa debajo del campo.
  - **Pendientes conocidos:** la pestaña inferior dice «Mi chacra» y el título «Mis chakras»
    (`nav.chacra`); la fecha de ejemplo de `/confianza` (30 mar 2026) no coincide con la del
    resto (13 nov 2026); sin marcador animado sobre las chakras en rojo.
  - **Cómo verificar en navegador sin el MCP:** dentro de `web/`, `npm run build` y luego el
    servidor de vista previa de Vite en el puerto 4173 (`--strictPort --host 127.0.0.1`); en otra
    terminal `node docs/verificacion/shot.cjs <carpeta> /,/comparar 320,375,1440 ES,EN`. El
    script usa el `playwright-core` de la caché de `npx`; si la ruta cambió, se corrige en su
    línea 2.
- **FAO GAEZ, a medias:** el CTO pidió usarlo «si sirve y se puede usar para Cochabamba»
  (14-nov), lo que reabre la decisión de la tabla de abajo. `docs/investigacion-fao-gaez.md`
  tiene solo el acceso verificado: GAEZ v5 (FAO e IIASA, 2025), GeoTIFF públicos sin cuenta,
  CC BY 4.0, ~1 km en capas clave, escenarios de clima futuro. **Faltan los valores en las tres
  zonas, que es lo que decide.** El agente se cortó dos veces (red y cierre de sesión). Siguiente
  paso: un subagente Sonnet lee los píxeles en La Maica, Distrito 9 y Distrito 13 y completa el
  documento; con eso decide el chairman.
- **Backlog por cargar en Linear** (proyecto «CHAKRA · UI/UX», equipo NAS):
  - M3: visto bueno del CTO a la portada 3D y ajustes · gate de calendario, confianza y portada ·
    unificar «Mi chacra» / «Mis chakras» y las fechas de ejemplo · `/municipio` · plantillas del
    bot en 3 idiomas.
  - Datos: completar la verificación de FAO GAEZ y decidir · acordar el contrato con el motor
    (ya existe NAS-8): `web/src/types.ts` trae `RespuestaEstrategias`, `RespuestaConfianza` y
    `RespuestaChakras` como propuesta · conectar las pantallas al motor en lugar de los fixtures.
  - M4 (ya existen NAS-24 a NAS-29): quechua con un hablante · auditoría · demo de 7 slides o
    30 s en inglés · capturas · enlace público sin login · declarar el uso de IA.
  - Nuevo: fuentes Atkinson autoalojadas (hoy Google Fonts) · repo remoto privado para que el
    socio integre código (decisión abierta del CTO; hoy todo es local).
- **M2 Design system, cerrado el 2026-11-14:** dirección elegida por el CTO: B con el
  fondo cálido de A (base «Parcela en terrazas»; de A solo el papel `#F7F5F0`).
  - `docs/design/DESIGN.md` (commit `dda54a0`): tokens, escala de riesgo, componentes, reglas de
    datos, anti-patrones. Contraste recalculado por el chairman con un script WCAG: los 16 pares
    coinciden, ninguno baja de 7:1.
  - `web/` (commit `e3c447b`): Vite 8 + React 19 + TypeScript + Tailwind 4. Tokens en
    `web/src/styles/tokens.css`, enrutador por hash (`web/src/router.ts`), `t()` propio con
    `web/src/i18n/{es,en,qu}.json`, componentes base, `/comparar` con el fixture
    `web/src/fixtures/estrategias.json` y `/styleguide`. Contrato propuesto: `web/src/types.ts`.
  - **shadcn quedó casi nominal:** solo `Button` (con `cva`, `clsx`, `tailwind-merge`). El CLI no
    es dependencia; `components.json` conserva los valores por defecto de `init` (ver
    `web/README.md`). Se añaden componentes cuando una pantalla los pida.
  - **Verificar:** dentro de `web/`: `npx tsc -b`, `npm test` (9 pruebas), `npm run lint`
    (2 avisos conocidos de `only-export-components`), `npm run build`.
  - **Verificado en navegador:** 375 y 1440 px con Playwright y clics reales (tres idiomas,
    selector de año, ayuda, desplegable). Tras los fixes, Chrome sin interfaz en 320, 375 y
    1440 px × 4 rutas × 3 idiomas: sin desborde horizontal, recordatorio una sola vez, el foco no
    salta al cambiar idioma.
  - **Gate corrido:** revisión del chairman, `/code-review` (nivel low), `/ponytail-review`,
    `web-design-guidelines`. Hallazgos aplicados por subagentes. `impeccable audit`: **no corrió
    completo** (lectura manual del agente, sin su detector). Codex: no verificado.
  - **Corregido en revisión, para que no vuelva:** la tarjeta citaba SMAP para la falta de agua y
    POWER para los meses sin cultivo. Regla: la falta de agua cita IMERG + POWER; SMAP solo
    aparece en `/confianza`; lo que sale del calendario no cita fuente satelital.
  - **Pendiente menor:** fuentes Atkinson desde Google Fonts (sin red cae a la fuente del
    sistema); no hay prueba del caso «frase quechua con clave anidada solo en español».
- M1 Bake-off, cerrado:
  - A «Papel de campo» (taste-skill, `minimalist-ui`): `docs/design/propuestas/propuesta-a.html` ·
    https://claude.ai/artifact/S9SsHTWGAgs2oQnJX21e1k (privado)
  - B «Parcela en terrazas» (impeccable): `docs/design/propuestas/propuesta-b.html` ·
    https://claude.ai/artifact/NiS6UTSWCAvtwpmEC7vU9y (privado)
  - Ambas revisadas con Playwright a 1440 y 375 px: sin scroll horizontal, texto ≥16 px,
    desplegables y selector ES/EN/QU probados con clic. Contraste: el que reportó cada propuesta
    (≥7:1), no remedido por el revisor. Sin `/council` ni auditoría `impeccable audit` todavía.
- **Hecho:** repo git local (rama `ui-ux-design`), `docs/design/PRODUCT.md`, backlog local,
  requisitos oficiales leídos, referencias de interfaz.
- **Linear sin actualizar:** el MCP de Linear y el de Playwright quedaron caídos tras un corte de
  red el 14-nov (~13:00 a 15:10). Se reconectan con `/mcp`; qué actualizar está en «Siguiente paso».
- **Plazo:** presentaciones el domingo 15-nov a las 15:00.
- **No verificado:** el quechua de la interfaz (falta un hablante); referencias de interfaz de
  WaPOR, Crop Monitor, OneSoil y Figma Community (en curso).

### Requisitos oficiales de entrega (leídos el 2026-11-14)

Detalle y citas en [design/referencias.md](design/referencias.md), secciones 1–3. Fuente: guías
oficiales de juzgamiento y de entrega, publicadas el 13-nov.

- **Cierre:** domingo 15-nov 23:59 hora local, pulsando «Submit for Judging». Presentación local a las 15:00.
- **Todo en inglés:** formulario y materiales enlazados. La app enlazada tiene que poder usarse en inglés.
- **Demo:** video de 30 s o menos, o hasta 7 slides en inglés. Pasarse deja fuera del juzgamiento global.
- **Final Project:** enlace público sin login. **Choca con «todo local»:** antes del cierre hace
  falta un despliegue o repo público. Decisión pendiente del CTO (cuándo y dónde).
- **Uso de IA:** permitido como herramienta, no para idear la solución. Hay que declararlo: código
  y datos con reconocimiento en texto y metadatos; imágenes y video generados por IA con marca de
  agua visible. **Pendiente del CTO:** cómo se declara el código y el símbolo de marca hechos con IA.
- **Marca NASA:** prohibido usar o modificar logos, banderas o identificadores de misión. En la
  interfaz, «NASA» solo como texto y fuente de datos.
- Sin imágenes de menores de 18 años. Al menos un dato NASA para optar a premio global.
- **Criterios (1 a 5 cada uno):** Impact, Creativity, Validity, Relevance, Presentation. Validity
  incluye usabilidad; Relevance pide que el dato NASA sea central, no un añadido.
- Resources del reto: SMAP, IMERG, POWER, SRTM, ECOSTRESS, Landsat, MODIS/VIIRS, GLDAS, FAO GAEZ,
  y de ESA Sentinel-2 y ERA5. Varios de la lista son solo de EE. UU. y no aplican.

### Decisiones del CTO del 2026-11-14

| Tema | Decisión | Nota |
|---|---|---|
| Nombre | **CHAKRA** | Cierra el pendiente 7. La reserva (choque con Chakra UI, lectura sánscrita) se mitiga mostrando siempre el descriptor. |
| Visibilidad | Todo local: git sin remoto, sin push ni PR | Objeción registrada: sin remoto los otros 2 devs no integran código; un repo privado no muestra nada. Decisión abierta del CTO. Para revertir: `git remote add` + push. |
| Propuestas visuales | Artifacts privados de claude.ai | |
| Stack web | React + Vite + TypeScript + Tailwind + shadcn/ui, con MapLibre GL y Observable Plot | Completa el stack de abajo, que no fijaba framework. |
| Idioma | Español, con selector a quechua e inglés | Objeción registrada: triplica el texto y el quechua sin validar es un riesgo. Quechua solo en el flujo del agricultor, marcado «por validar». |
| Backlog | Linear, workspace NASA Space Apps Challenge | Cargado el 14-nov tras reautenticar el MCP: proyecto «CHAKRA · UI/UX», equipo NAS, 5 hitos, issues NAS-5 a NAS-29. https://linear.app/nasa-space-apps-challenge/project/chakra-uiux-010273713ab7 . En Quivo-Tech no se creó nada. Para revertir: archivar el proyecto en Linear. |
| Uso de IA | Declararlo en el campo «Use of SI» y en el README; el símbolo de marca se redibuja a mano o lleva marca de agua | Aprobado por el CTO el 14-nov («apruebo todo», sobre la recomendación de Claude). Seguimiento: NAS-29. |
| Datos de la lista oficial fuera del plan | FAO GAEZ: solo como fuente citada en las tarjetas, sin procesar rásters. GLDAS: segundo plan B si falla SMAP, detrás de GWETROOT de POWER. ERA5: no se usa, salvo que sobre tiempo | Aprobado por el CTO el 14-nov sobre la recomendación de Claude. Motivo: el plan de datos es del 3-nov y los Resources salieron el 13-nov. GAEZ es de FAO y no cuenta como dato NASA; GLDAS es un modelo, no una observación; ERA5 repite a POWER. SoilGrids y Open-Meteo siguen: la lista no tiene suelo ni pronóstico para Bolivia; se declaran en «Other References». Características de los tres datasets: de conocimiento general, no verificadas en sus sitios. |
| Interfaz 3D y semáforo | La portada `/` muestra las chakras en un campo 3D «como butacas de cine»; la acción requerida va en verde, amarillo y rojo | Pedido del CTO el 14-nov (~15:20). Ejecutado con tres condiciones de Claude, dichas una vez: (1) CSS 3D isométrico sobre botones reales, sin WebGL ni librerías, para no perder accesibilidad ni teléfonos modestos; (2) cada bloque es una chakra del agricultor con su cultivo, porque el dato es de la zona (~10 km) y pintar parcelas con datos distintos sería falso; la pantalla lo dice; (3) el semáforo nunca va solo: verde y rojo tienen casi la misma luminosidad (1,16:1), así que cada nivel suma altura, patrón, icono y palabra. Cambia la escala de riesgo (bajo pasa de azul a verde) en `DESIGN.md` secciones 2, 3 y 8. Sin bake-off ni `/council` por tiempo. Costo: desplaza plantillas del bot y plantilla del pitch. Para revertir: `git revert` del commit de la portada y restaurar los tokens `--bajo-*` y `--medio-*` de `dda54a0`. `/calendario` y `/confianza` siguen en 2D. |
| APK con Expo | La entrega es un APK; se trabaja con Expo Go desde el celular | Decisión del CTO el 14-nov (~16:00). Lo construido es una app web y no corre en Expo Go tal cual. Camino elegido por Claude, dicho al CTO: cascarón Expo con `WebView` que carga la app web (unas 3 h, reutiliza todo, la misma web publicada sirve de enlace público). Descartado para esta entrega: reescribir en React Native (8 a 12 h, se pierde el campo 3D en CSS y deja sin tiempo al motor). No verificado: que `react-native-webview` venga en la versión de Expo Go instalada. Para revertir: borrar `app/`; la web no cambia. |
| Repo remoto | Repo privado `chakra` en GitHub, con PR hacia `main` | Autorizado por el CTO el 14-nov («adelante con el repo»). Deja sin efecto «todo local». Para revertir: `git remote remove origin`; el repo en GitHub lo borra el CTO. |
| Reparto | Tareas pesadas al CTO, ligeras a Pedro Rolo | Pedido del CTO el 14-nov. Detalle en [backlog.md](backlog.md). |
| Enlace público | Landing al terminar el APK | Definido por el CTO el 14-nov. La app web publicada (tarea P4) cumple el requisito de enlace sin login. No se desplegó nada todavía. Seguimiento: NAS-28. |
| Corrección por altitud | La temperatura de POWER se corrige con el gradiente de la atmósfera estándar según la altitud de cada zona | Aprobado por el CTO el 14-nov (~16:50), a pregunta del chairman. Sin esto las tres zonas dan lo mismo. Límite: no vale en noches de helada. |
| Helada | El indicador usa la temperatura de la celda sin corregir | Decisión del chairman el 14-nov. Evita decir «riesgo bajo» donde sí hiela. Se declara en la app. |
| Lluvia no creíble | La lluvia diaria de POWER mayor a 100 mm se trata como 0 | Decisión del chairman el 14-nov. Afecta a dos días de junio de 2020. |
| Vercel | El proyecto `chakra` es nuestro y se usa para publicar `web/` | Respuesta del CTO el 14-nov («Es nuestro: usarlo»). Ejecutado desde la CLI. |
| APK | EAS Build con la cuenta de Expo del CTO | Respuesta del CTO el 14-nov. Él corre `npx eas-cli login` cuando toque NAS-40. |
| Uso de IA en metadatos | Nota en el README y en la descripción de `web/package.json` | Aprobado por el CTO el 14-nov. Lo hace Pedro en NAS-29. No se firman commits. |
| Reglas del comparador | Umbrales de agua, helada, suelo y puntaje definidos por el equipo | Decisión del chairman el 14-nov. Son reglas de la herramienta, sin fuente, por revisar con un técnico. Detalle en `engine/README.md`. |

## Decisión vigente (2026-11-03, tarde)

**Reto elegido:** 03 — Field Shift: Adapting Farms with NASA Data
([README](../03-field-shift-adapting-farms-with-nasa-data/README.md) ·
[investigación](../03-field-shift-adapting-farms-with-nasa-data/investigacion.md)).

**Enfoque local:** sí, GAMC «Agrotecnología y Gestión del Agua para Agricultores» (Valles y zonas
periurbanas: La Maica, Distrito 9, Distrito 13). Diseño funciona **solo con datos públicos**; lo
GAMC (canales, parcelas) es extra.

**Equipo:** 3 devs confirmados (CTO + 2). Máximo permitido: 6.

**Idea (redefinida para 3 devs):** herramienta de apoyo a decisiones que compara **al menos 3
rotaciones de cultivo** (incluida la que el agricultor ya usa) con un balance hídrico diario
FAO-56 alimentado por datos NASA fusionados en una grilla común, con un **panel de validación**
del modelo contra SMAP, y un módulo GAMC de riesgo hídrico 7–14 días + alertas a regantes por
Telegram. Nombre: pendiente («Chakra» tiene reservas, ver Historial).

### Cómo se llegó acá (registro honesto)

- Mañana del 3-nov: re-evaluación con equipo 3+ devs y enunciados completos. Recomendación de
  Claude: 04 (Validity defendible con números sin experto externo). El CTO eligió 04.
- Tarde del 3-nov: el CTO preguntó si se podían hacer 03 y 04 a la vez. **No está permitido**
  (FAQ oficial, ver Reglas). El CTO eligió **03**.
- **Objeción registrada (Claude, una vez):** el 03 es más débil en Validity sin agrónomo y tiene
  datos ráster más pesados. El CTO indicó que el agrónomo no es requisito. Se ejecuta el 03
  completo; la mitigación de Validity está en el diseño de abajo.
- Atenuante real: el propio enunciado pide que la herramienta **no reemplace** al experto y que
  marque «risks that would need local review». Mostrar esos vacíos es parte del entregable, no
  una debilidad escondida.

## Enunciado oficial (resumen; completo en el README)

- Herramienta de apoyo (app, modelo, mapa interactivo) con observaciones NASA + suelo local +
  características de cultivos + **prioridades del agricultor** (agua, forraje, fijación de N,
  erosión, materia orgánica, mercado).
- Mostrar cuándo el campo queda **desnudo**, en qué estaciones el cultivo actual es más
  **vulnerable**, y oportunidades de rotación (cortar plagas, bajar demanda de agua, infiltración,
  ingreso extra).
- **Comparar ≥3 estrategias, incluida la existente.** Por cada una: por qué se sugiere, qué
  evidencia, beneficios, vacíos de información, riesgos que requieren revisión local.
- Considerandos: técnicas SI/estadísticas, explicar incertidumbre, **armonizar resoluciones a una
  grilla común**, mapas/timelines/sliders de escenario, lenguaje para agricultores sin formación
  técnica.
- Enfoque GAMC: DSS con SMAP + GPM IMERG + NASA POWER + pronóstico 7–14 días de fuentes abiertas;
  balance hídrico y ET por cultivo local; **riesgo hídrico por parcela**; alertas a regantes y al
  GAMC (canales, anegamiento).
- **Resources oficiales: viernes 13-nov.**

## Alcance del MVP (3 devs, ~30 h)

1. **Cubo de datos fusionado (Python, al arrancar el evento):**
   - AOI: valles de Cochabamba (Valle Central + Valle Alto), zonas GAMC La Maica, D9, D13.
   - Grilla común 0,1° (resolución nativa de IMERG). POWER (0,5°) y SMAP (9 km) se remuestrean;
     el DEM (30 m) se usa para corregir temperatura por elevación.
   - Variables por celda-día: Tmax/Tmin, radiación, viento, humedad (POWER), lluvia (IMERG),
     humedad de suelo (SMAP, 2015+), suelo (SoilGrids: textura → agua disponible TAW), elevación.
   - Corrección de temperatura por elevación (−6,5 °C/km, declarado como supuesto).
2. **Motor agroclimático (función pura en Python, compartida por web y bot):**
   - ET0 **Penman-Monteith FAO-56** (POWER trae todo lo necesario); Hargreaves como cruce.
   - ETc = Kc × ET0 con Kc por etapa de FAO-56 (tabla 12).
   - **Balance diario** de la zona radicular (FAO-56 cap. 8): resuelve los veranillos que el paso
     mensual escondía. Escorrentía: limitación declarada (CN como stretch).
   - Climatología 2001–2025: probabilidad de helada por mes, de déficit hídrico, de lluvia extrema.
   - **Componente SI explicable:** clustering de años (seco/normal/húmedo) sobre la serie de lluvia
     y humedad; cada rotación se evalúa en los tres tipos de año → robustez, no un solo promedio.
3. **Comparador de rotaciones (el corazón del enunciado):**
   - El agricultor ingresa su rotación actual y sus prioridades (agua, ingreso, suelo).
   - El motor puntúa la actual + ≥2 alternativas sobre: demanda vs oferta de agua, riesgo de
     helada/calor por etapa, meses de suelo desnudo, fijación de N, cobertura/erosión, corte de
     ciclo de plagas (reglas de familia botánica).
   - **Tarjeta por estrategia:** por qué · evidencia (números del cubo) · beneficios · vacíos ·
     «revisar con técnico local». Cada regla y cada parámetro de cultivo con **cita** (FAO-56,
     FAO ECOCROP, guías INIAF/FAO; buscar y verificar en el evento).
   - Cultivos: 6–8 del valle (p. ej. papa, maíz, haba, arveja, trigo, cebolla, alfalfa, tarwi) —
     lista final según lo que se pueda citar.
4. **Calendario visual:** año agrícola × cultivo con suelo desnudo, ventanas de helada y déficit.
5. **Panel de validación (la respuesta a «¿por qué confiar?»):**
   - Humedad modelada por el balance vs **SMAP** en años no usados para ajustar (correlación,
     RMSE). Mismo espíritu de holdout que tenía el plan del 04.
   - Lluvia POWER vs IMERG; efecto de la corrección por elevación.
   - Límites a la vista: celda ≫ parcela (<1 ha), satélite ≠ estación.
6. **Módulo GAMC:** riesgo hídrico por zona ahora + 7–14 días (Open-Meteo, fuente abierta
   complementaria, declarada como no NASA) y alerta por **Telegram** a regantes cuando supera
   umbral. Panel GAMC/canales como mock si no publican datos.

**Stretch (en orden):** slider de escenario (lluvia −20 %, +1 °C) · explicación en lenguaje
simple generada desde la salida estructurada (sin inventar números) · ECOSTRESS para estrés
térmico · curva número para escorrentía · WhatsApp en hoja de ruta.
**Descartado:** NDVI por parcela (MODIS 250 m no ve minifundios) · GEDI (biomasa forestal, no
cultivos) · GRACE (resolución ~300 km, solo contexto) · ML de rendimiento (sin datos de verdad).

## Stack (definido en papel; nada de código antes del 14-nov)

- **Datos:** Python — `earthaccess` (Earthdata Login: IMERG, SMAP), `xarray`/`rioxarray`,
  `numpy`/`scipy`/`scikit-learn` (clustering), API NASA POWER y SoilGrids REST (sin login,
  verificados 8-oct). DEM: NASADEM/SRTM (vía Planetary Computer o OpenTopography — **no
  verificado** cuál exige key). Salida: Parquet/JSON precalculado por celda.
- **Motor + API:** Python (`FastAPI`) — el mismo motor sirve web y bot. Bot Telegram
  (`python-telegram-bot`) en polling: corre desde una laptop en la demo.
- **Web:** TypeScript + MapLibre GL + Observable Plot (calendario, curvas de balance).
  El cubo histórico va precalculado → la demo no depende del wifi; solo el pronóstico es en vivo.
- **Roles (a elegir entre los 3):**
  - Dev 1 — datos y fusión: descarga/subset, grilla común, corrección por elevación, cubo.
  - Dev 2 — motor y validación: FAO-56, balance diario, reglas con citas, clustering, panel de
    validación vs SMAP, API.
  - Dev 3 — producto: web (comparador, tarjetas, calendario, mapa), bot Telegram, pitch visual.
  - Compartido: narrativa, citas agronómicas, QA, ensayo del pitch.

## Diferenciadores

- Validación cuantitativa del balance contra SMAP (pocos equipos validan algo).
- Evaluación por tipo de año (seco/normal/húmedo) en vez de un promedio.
- Corrección por elevación (celda POWER a 3 126 m vs valle ~2 550 m, ~3,7 °C de sesgo).
- Tarjetas que dicen qué **no** sabemos y qué debe revisar un técnico (lo pide el enunciado).
- Anclaje GAMC: zonas, regantes, canales, Telegram.

## Datos (estado)

| Fuente | Acceso | Estado |
|---|---|---|
| NASA POWER (diario, 0,5°) | API sin login | Verificado 8-oct |
| SoilGrids (textura, 250 m) | REST sin login | Verificado 8-oct; devuelve null en zona urbana |
| GPM IMERG (0,1°) | Earthdata Login | Documentado; volumen diario 25 años **no verificado** (usar subset espacial) |
| SMAP L3/L4 (9 km, 2015+) | Earthdata Login | Documentado; volumen **no verificado**; plan B: GWETROOT de POWER |
| DEM NASADEM/SRTM | Planetary Computer u OpenTopography | No verificado |
| Open-Meteo (pronóstico 7–14 d) | Sin key | No verificado en 2026 |
| Datos GAMC (canales, parcelas) | Sitio local | No publicados (3-nov) |
| Límites de distritos | GAMC · OSM / GADM | No verificado |

## Riesgos abiertos

1. **Volumen/latencia de IMERG y SMAP vía Earthdata en el evento** → subset espacial al AOI,
   IMERG mensual para climatología y diario solo para años de validación; plan B POWER
   (PRECTOTCORR, GWETROOT). Primera tarea de Dev 1 a las 09:00 del 14.
2. **Validity agronómica sin experto** → citas por regla/parámetro, «revisar con técnico» en cada
   tarjeta, panel de validación numérico. Riesgo residual: un juez con base agronómica.
3. **Escala:** celda 10 km vs parcela <1 ha → declarar que el riesgo es zonal; la «parcela» la
   define el agricultor con su suelo/riego.
4. **Alcance** (6 piezas para 30 h) → orden de corte: stretch → módulo GAMC en vivo (queda mock)
   → clustering (queda promedio + seco/húmedo por percentil). Nunca cortar el comparador ni la
   validación.
5. Datos GAMC no publicados → OSM/GADM + mock declarado.

## Reglas del evento a respetar

- *«Teams are not allowed to begin working on the challenges prior to the hackathon.»* Antes del
  14-nov: solo ideación, cuentas, equipo, entorno genérico. **Nada de código, pipelines ni datos
  procesados específicos del reto.**
- *«You may only be on one team and teams are only permitted to work on one challenge.»* Equipos
  locales: mín. 1, máx. 6 miembros, todos en el mismo Local Event. Fuente:
  https://www.spaceappschallenge.org/resources/participant-faqs/ (verificado 2026-11-03). **Hacer
  03 y 04 a la vez no está permitido.**
- Consulta enviada a la Local Lead el 2026-11-03. Esperando respuesta.

## Próximos pasos

- [x] Re-leer enunciado completo (14 README actualizados 2026-11-03).
- [x] Re-evaluar reto con 3+ devs → 04 (mañana) → **03** (tarde, decisión del CTO).
- [x] Escribir a Local Lead sobre reglas de trabajo previo (enviado 2026-11-03).
- [x] Confirmar equipo: 3 devs.

### Pendientes del CTO (los hace él; Claude no actúa en su nombre)

Fechas = objetivo sugerido, no plazo oficial (salvo 13-nov y 14-nov).

| # | Pendiente | Fecha objetivo | Notas |
|---|---|---|---|
| 1 | Revisar si el correo enviado a la Local Lead nombraba el 04; si es así, avisar que el equipo va por el 03 (enfoque agro+agua) | 4-nov | La pregunta de pedir el archivo FIRMS antes ya no aplica. Claude arma borrador si se pide. |
| 2 | Nombres completos de los 3 para el registro | 5-nov | |
| 3 | Registrar equipo: portal local + plataforma NASA, sede Cochabamba, reto 03 | 7-nov | Verificar cierre oficial del registro. |
| 4 | Cuentas: Earthdata Login (al menos 1, ideal los 3) + bot Telegram (BotFather) + OpenTopography si hace falta | 10-nov | Crear cuentas no es trabajar el reto; no bajar ni procesar datos. FIRMS MAP_KEY ya no hace falta. |
| 5 | (Opcional) Contacto con una asociación de regantes o un técnico agrícola para historia de usuario | 12-nov | No es requisito (decisión del CTO). |
| 6 | Leer Resources oficiales del 03 + guía de juzgamiento (Claude puede extraerlos y ajustar handoff) | 13-nov | Fecha oficial de publicación. |
| 7 | Decidir nombre del proyecto | 13-nov | |
| 8 | Revisar la respuesta de la Local Lead | al llegar | |

- [ ] 1 · [ ] 2 · [ ] 3 · [ ] 4 · [ ] 5 · [ ] 6 · [ ] 7 · [ ] 8

## Páginas compartidas

- Resumen general: https://claude.ai/artifact/RTgEj7oSAQ8WmbrWxDPm67 (público con link)
- Auditoría del diseño 03 original (1 dev): https://claude.ai/artifact/9y32C4rhgW8kP4vkzDtxaG
  (público con link)
- Plan para el equipo: https://claude.ai/artifact/4Y7E82HLF3NivZhrYaznHt (público con link; v2 = reto 03)

## Plan en curso

- 2026-11-15: [plan-apk-v5.md](plan-apk-v5.md) — mejoras antes de la entrega y APK v5.
  **Activo** (estado en «Reanudación», arriba).
- 2026-11-14: [plan-ui-ux-chakra.md](plan-ui-ux-chakra.md) — diseño UI/UX de CHAKRA. **Activo**
  (estado en «Reanudación», arriba).
- 2026-11-03: [plan-pendientes.md](plan-pendientes.md) — resolver pendientes uno a uno.

## Historial de decisiones

- **2026-10-08 → 2026-11-03 (mañana): reto 03 «Chakra», diseño para 1 dev** — planificador de
  rotación (A) + bot/alertas (B) sobre un motor único (Hargreaves + Kc FAO-56 + balance mensual),
  simulador (C) stretch, vista por cuenca (D) mock, NDVI (E) descartado. La auditoría marcó: alcance
  mayor que 1 dev, método de lluvia efectiva sin elegir, paso mensual esconde veranillos, nombre
  «Chakra» choca con Chakra UI y se lee como término sánscrito. El rediseño de arriba resuelve
  los tres primeros (3 devs, balance diario).
- **2026-11-03 (mañana → tarde): reto 04 «con giro»** — calendario de quemas MODIS/VIIRS
  armonizado para PN Tunari: FIRMS `*_SP`, grilla común + dedupe celda-día, calibración en solape
  2012+ con banda bootstrap, holdout 2012–2019 / 2020–2025, Z-score robusto, web estática
  DuckDB-WASM. Abandonado por decisión del CTO al confirmarse que no se pueden hacer dos retos.
- Ranking original (1 dev): [ranking-fuente.md](ranking-fuente.md) / `ranking-dificultad.pdf`.

## Notas

- Repo git **local** desde el 2026-11-14 (`main` = estado previo al evento; trabajo en rama
  `ui-ux-design`). Sin remoto por decisión del CTO.
- `.playwright-mcp/` contiene la extracción cruda de los enunciados (`all.json`) del 2026-11-03.
