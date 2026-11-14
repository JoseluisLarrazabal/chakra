# Backlog de CHAKRA: puesta en marcha y entrega

Versión 2, 2026-11-14 16:10. Repo: `git@github.com:JoseluisLarrazabal/chakra.git` (privado).
Equipo: el CTO (Jose Luis) y Pedro Rolo. Reparto pedido por el CTO: las tareas pesadas para él,
las ligeras para Pedro.

**Cargado en Linear el 2026-11-14 (~16:50).** Proyecto «CHAKRA · Entrega»:
https://linear.app/nasa-space-apps-challenge/project/chakra-entrega-7d0e917aced6 . Hitos H1 a H4.
Desde ahora **Linear es la fuente de verdad** y este archivo queda como foto del día de la carga.

| Dueño | Obligatorias | Si sobra tiempo |
|---|---|---|
| CTO | NAS-8 contrato · NAS-30 cascarón Expo · NAS-31 Vercel · NAS-32 acceso de Pedro al repo · NAS-33 motor FAO-56 · NAS-34 tipos de año · NAS-35 puntuar rotaciones · NAS-36 estado por chakra · NAS-37 conectar pantallas · NAS-38 SMAP · NAS-39 validación · NAS-40 APK · NAS-41 pulido minimalista · NAS-55 ensayo · NAS-56 envío | NAS-42 IMERG · NAS-43 FAO GAEZ · NAS-44 elevación · NAS-21 Municipio · NAS-54 fuentes |
| Pedro | NAS-45 coordenadas · NAS-46 descarga de POWER · NAS-47 Earthdata · NAS-28 publicar la web · NAS-48 tabla de cultivos · NAS-49 reglas de rotación · NAS-50 inglés · NAS-51 prueba en teléfono · NAS-52 unificar nombres · NAS-26 demo · NAS-29 README e IA · NAS-53 formulario | NAS-24 quechua · NAS-23 plantillas del bot · NAS-27 capturas |

Cerrados al cargar: NAS-13 a NAS-20, NAS-22 y NAS-25. La tarea C1 (mergear el PR 1) ya estaba
hecha y no se cargó. Las letras C y P de las tablas de abajo son las de la versión de trabajo;
en Linear valen los NAS.

## Plazos

| Qué | Cuándo |
|---|---|
| Presentación local | Domingo 15-nov, 15:00 |
| Envío («Submit for Judging») | Domingo 15-nov, 23:59. Meta interna: 21:00 |

Quedan unas 23 horas hasta la presentación. Con sueño y comidas, cerca de 13 horas útiles por
persona: 26 horas-persona. El backlog obligatorio de abajo suma 27,5. No hay holgura: lo marcado
«corte» se suelta primero y sin discusión.

## Revisión del backlog anterior: qué faltaba y qué cambia

1. **APK con Expo (decisión del CTO, 14-nov).** Lo construido hoy es una app web (React DOM,
   Tailwind, CSS 3D). Eso no corre dentro de Expo Go tal cual. Hay dos caminos:
   - **Elegido: cascarón Expo con WebView.** Una app Expo mínima que muestra la app web dentro
     de un `WebView`. Corre en Expo Go desde el celular, sale como APK con EAS Build y reutiliza
     el 100 % de lo hecho. Costo: unas 3 horas. La misma app web, publicada, es el enlace
     público sin login que exige la entrega.
   - Descartado para esta entrega: reescribir las pantallas en React Native. Son 8 a 12 horas,
     se pierde el campo 3D en CSS y la accesibilidad ya verificada, y deja sin tiempo al motor
     de datos, que es lo que puntúa en Validity y Relevance. Queda como hoja de ruta.
   - No verificado en esta sesión: que `react-native-webview` venga incluido en la versión de
     Expo Go instalada (el conector de documentación de Expo no conectó). Es lo primero que
     comprueba la tarea X1.
2. **Faltaba la ruta crítica.** Había 28 tareas sin horas ni orden. Ahora hay cuatro hitos con
   hora y un orden de corte.
3. **Faltaban tareas de entrega:** publicar la app web, formulario de envío en inglés, README en
   inglés, ensayo del pitch, video de respaldo de la demo y prueba en un teléfono real.
4. **Faltaban requisitos previos de datos:** coordenadas de las tres zonas con su fuente y la
   cuenta de Earthdata Login (sin ella no hay SMAP ni IMERG).
5. **Faltaban las citas agronómicas** de las reglas de rotación. Sin ellas un juez con base
   agronómica tumba la validez.
6. **El inglés no tenía dueño.** Todo lo entregado se juzga en inglés; hay que revisar los
   textos EN y hacer que el enlace de la entrega abra en inglés.
7. **Se recorta por ser dos personas y no tres:** el bot de Telegram queda como plantillas sin
   bot vivo; `/municipio` queda como maqueta; la corrección por elevación y FAO GAEZ pasan a
   «si sobra tiempo». IMERG pasa a opcional: la lluvia sale de POWER, que también es dato NASA.

## Cómo no pisarnos

| Carpeta | Dueño | Contenido |
|---|---|---|
| `engine/` (nueva, Python) | CTO | Datos NASA, balance hídrico, validación, JSON de salida |
| `web/` | CTO (código), Pedro (textos y pruebas en teléfono) | Pantallas |
| `app/` (nueva, Expo) | CTO | Cascarón Android |
| `docs/`, `pitch/` | Pedro | Demo, README, formulario, capturas |
| `engine/cultivos.json`, `engine/zonas.json` | Pedro | Tablas con citas |

- **Contrato:** `web/src/types.ts`. Ejemplos válidos: `web/src/fixtures/*.json`. El motor escribe
  JSON con esa forma; la web solo cambia el origen de los datos.
- El motor manda códigos y números, nunca frases. Las frases viven en `web/src/i18n/`.
- Una rama por tarea desde `main`, PR corto, sin commits directos a `main`.

## Hitos

| Hito | Hora límite | Queda listo |
|---|---|---|
| H1 Base | Sábado 18:30 | PR 1 mergeado, contrato congelado, `engine/` creado, app web publicada, cascarón Expo abriendo en Expo Go |
| H2 Datos reales | Sábado 23:59 | El comparador, el calendario y la portada muestran datos del motor con POWER |
| H3 Validación y APK | Domingo 10:00 | `/confianza` con SMAP real (o plan B declarado), APK instalado en un teléfono |
| H4 Entrega | Domingo 14:00 demo lista · 15:00 presentación · 21:00 envío | Demo, README, formulario y enlaces públicos |

## Tareas del CTO (pesadas): 15 h obligatorias

| # | Hito | Tarea | Horas | Hecho cuando |
|---|---|---|---|---|
| C1 | H1 | Aplicar los hallazgos de revisión de calendario, confianza y portada; mergear el PR 1 | 0,5 | `main` tiene `web/` |
| C2 | H1 | Congelar el contrato JSON (`web/src/types.ts`) | 0,5 | Los tres tipos de respuesta acordados y anotados en el handoff |
| C3 | H1 | Cascarón Expo con `WebView` que carga la app web; abre en Expo Go | 1,5 | La portada se ve y se toca en el celular |
| C4 | H2 | ET0 Penman-Monteith FAO-56 y balance diario de la zona de raíces, funciones puras | 3 | Pruebas contra los ejemplos numéricos de FAO-56 |
| C5 | H2 | Tipos de año (seco, normal, lluvioso) por percentiles de lluvia | 0,5 | Cada año 2001–2025 con su etiqueta |
| C6 | H2 | Puntuar rotaciones: falta de agua por tipo de año, helada por etapa, meses sin cultivo | 2,5 | Escribe un `RespuestaEstrategias` válido |
| C7 | H2 | Estado de hoy por chakra: nivel y acción según cultivo y etapa | 1 | Escribe un `RespuestaChakras` válido |
| C8 | H2 | Conectar las pantallas a los JSON del motor (archivos en `web/public/data/`) | 1,5 | Sin fixtures; la marca «dato de ejemplo» sale donde el dato es real |
| C9 | H3 | Humedad de suelo SMAP 2015+ para las tres zonas. Tope de 45 min: si no llega, plan B `GWETROOT` | 1,5 | Serie semanal por zona en `engine/data/` |
| C10 | H3 | Validación del modelo contra SMAP en años no usados para ajustar | 1,5 | Escribe un `RespuestaConfianza` válido |
| C11 | H3 | APK con EAS Build. Lanzar la primera compilación el sábado por la noche: la cola gratuita puede tardar | 1 | APK instalado y probado en un teléfono |
| — | corte | Lluvia de GPM IMERG en lugar de la de POWER | 2 | Segunda fuente NASA en la tarjeta |
| — | corte | Terminar la verificación de FAO GAEZ v5 en las tres zonas y decidir ([investigacion-fao-gaez.md](investigacion-fao-gaez.md)) | 1 | Valores por zona y decisión escrita |
| — | corte | Corrección de temperatura por elevación | 1,5 | Efecto medido en la validación |

## Tareas de Pedro Rolo (ligeras): 12,5 h obligatorias

| # | Hito | Tarea | Horas | Hecho cuando |
|---|---|---|---|---|
| P1 | H1 | Coordenadas de La Maica, Distrito 9 y Distrito 13, con su fuente | 0,5 | `engine/zonas.json` |
| P2 | H1 | Script que baja NASA POWER diario 2001–2025 para las tres zonas (API sin cuenta) | 1,5 | Un CSV por zona y el comando para repetirlo |
| P3 | H1 | Comprobar que hay cuenta de Earthdata Login y que baja un archivo de SMAP | 0,5 | Usuario confirmado, sin escribir la clave en el repo |
| P4 | H1 | Publicar la app web en una URL pública sin login | 1 | La URL abre en un navegador sin sesión y arranca en inglés |
| P5 | H2 | Tabla de cultivos: Kc por etapa y duración (maíz, papa, haba, arveja), cada valor con su cita de FAO-56 | 2 | `engine/cultivos.json` con fuente por fila |
| P6 | H2 | Reglas de rotación con cita: leguminosa y nitrógeno, familias botánicas y plagas, suelo cubierto | 1 | Lista corta con fuente por regla en `docs/` |
| P7 | H2 | Revisar todos los textos en inglés de la app | 1 | `web/src/i18n/en.json` corregido en un PR |
| P8 | H3 | Probar la app en un teléfono real, al sol, con una lista de comprobación | 1 | Lista con lo que falla, cada fallo como issue |
| P9 | H3 | Unificar «Mi chacra» / «Mis chakras» y las fechas de ejemplo | 0,5 | Un solo nombre en pestaña y título |
| P10 | H4 | Demo: 7 slides en inglés con la plantilla de marca, y un video de 30 s de respaldo | 2,5 | Archivo listo y ensayado una vez |
| P11 | H4 | README en inglés y declaración del uso de IA | 0,5 | En la raíz del repo |
| P12 | H4 | Borrador del formulario de envío en inglés: descripción, datos NASA usados, referencias, «Use of SI» | 0,5 | Texto listo para pegar |
| — | corte | Validar el quechua con un hablante | 1 | Cadenas revisadas, sin la marca «por validar» |
| — | corte | `/municipio` como maqueta con el campo 3D, un bloque por zona | 2 | Pantalla con datos de ejemplo |
| — | corte | Plantillas de alerta de Telegram en 3 idiomas (sin bot vivo) | 1 | Textos en `docs/` |
| — | corte | Fuentes Atkinson dentro de la app (hoy vienen de Google Fonts) | 0,5 | La app se ve igual sin red |
| — | corte | Capturas para la entrega | 0,5 | Imágenes en inglés, sin logos de NASA |

## Tareas de los dos

| Hito | Tarea | Cuándo |
|---|---|---|
| H4 | Ensayo del pitch con la app en el teléfono | Domingo 13:00 |
| H4 | Enviar el proyecto en el sitio oficial | Domingo, antes de las 21:00 |

## Decisiones abiertas del CTO

- Visto bueno a la portada 3D (captura en `docs/design/capturas/portada-3d-375.png`).
- Usuario de GitHub de Pedro, para darle acceso al repo privado.
- Si el repo pasa a público en la entrega. Las bases piden un enlace público al proyecto; la app
  publicada lo cumple, el repo es opcional.

## Lo que no se corta

El comparador con datos reales y la validación. Si el motor no llega a tiempo, la demo sale con
datos de ejemplo rotulados; eso baja la nota en Validity, pero la app funciona.
