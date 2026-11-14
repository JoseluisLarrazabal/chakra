# Investigación de viabilidad — Build a Junior Astronaut Mission Trainer

Fecha: 2026-10-08. Texto oficial obtenido vía la API GraphQL pública de spaceappschallenge.org (el fetch HTML normal falla por certificado y la página se renderiza en cliente). **La pestaña Resources devuelve vacía en la API (no verificado en el sitio renderizado).** Skills etiquetadas: Games, Planets & Moons, Software, Space Exploration, Sun.

## 1. Qué hay que entregar realmente
Texto oficial: el contenido STEM espacial "oversimplifica los trade-offs de ingeniería o los presenta a un nivel demasiado complejo para un estudiante joven; pocas herramientas los hacen tangibles y divertidos". Hay que **diseñar y construir un juego o app interactivo donde estudiantes dirijan un puesto (outpost) lunar o marciano, equilibrando soporte vital, protección contra radiación, energía y producción de alimentos**, de modo que vivan las decisiones que hacen fallar o triunfar una misión.

- **MVP defendible en 30 h:** juego web de gestión por turnos (días/sols) para 1 ubicación (Marte **o** Luna), con 4 recursos acoplados (O2/agua, energía, radiación/blindaje, comida), 3–4 eventos aleatorios (tormenta de polvo, llamarada solar/SPE, falla de equipo), condición de derrota/victoria clara, pantalla de resumen que explica *por qué* ganó/perdió con el dato real, y 5–8 min de partida. Interfaz en español, jugable en navegador sin servidor.
- **Versión ideal:** ambas ubicaciones con parámetros distintos, campaña con niveles, modo aula (guía docente, resultados exportables), arte original, sonido, modo cooperativo, tutorial.
- **Qué esperan los jueces (inferido):** que el juego enseñe un trade-off real con datos NASA, que sea comprensible para el público objetivo, y que se **vea y se sienta como juego**. Demostrar la fuente de los números (RAD, BVAD) es un diferenciador barato.

**Público objetivo:** el reto no fija edad, solo "young learner / students" (verificado el texto). Recomendación mía: 10–14 años (primaria alta/secundaria baja); es la franja donde los trade-offs se pueden explicar con barras y no con ecuaciones.

## 2. Datos
| Dato / Fuente | Valor clave | Formato | Acceso | Verificado? |
|---|---|---|---|---|
| NASA BVAD (Life Support Baseline Values and Assumptions Document), NASA/TP-2015-218570 Rev1, 2018 | Tripulante de referencia: consumo O2 **0.92 kg/día**, CO2 producido **1.17 kg/día**, tasa metabólica **13 337 kJ/día** (~3 190 kcal; Tabla 3-29). Percentil 50: 0.86 kg O2; p95: 1.13 kg. Agua de consumo humano total **2.5 kg/CM-día** (2.0 bebida + 0.5 rehidratación de comida) más higiene 0.4 y descarga de orina 0.3–0.5 (Tabla 4-20). Comida masa seca ~0.54–0.72 kg/día; "as-consumed" con rehidratación ~2.4–2.6 kg/día | PDF (169 pp) | Libre: ntrs.nasa.gov/citations/20180001338 (copia en simoc.space) | **Sí** (leído del PDF; cifras de comida con rangos distintos por tabla, usar un valor y citar) |
| Curiosity RAD (Hassler et al., Science 2014) | Dosis equivalente GCR en superficie de Marte **≈ 0.64–0.67 mSv/día** (ago 2012–jun 2013); durante el tránsito **≈ 1.8 mSv/día** dentro de la nave; misión de 180+500+180 días ≈ 1.01 Sv | artículo + datos PDS | Libre | Parcial: cifras confirmadas por nota SwRI, abstracts y prensa; **no leí el paper original** |
| Chang'e 4 LND (Zhang et al., Sci. Adv. 2020) | Superficie lunar: **≈ 1 369 µSv/día** dosis equivalente (≈1.37 mSv/día) | artículo | Libre (doi 10.1126/sciadv.aaz1334) | Parcial: cifra en fuentes secundarias; paper no leído. Nótese que es **instrumento chino**, no NASA |
| Irradiancia solar | Luna ≈ 1 361 W/m² (constante solar); Marte superficie media ≈ **590 W/m²** (43–52 % de la Tierra), con caídas de ~68 % en tormentas de polvo severas (opacidad ~6) | texto | Libre | Parcial: fuentes secundarias; verificar con NTRS antes de citar. La noche lunar dura ~14 días terrestres (conocimiento previo, no verificado aquí) |
| ECLSS de la ISS (OGA, CDRA, WRS) | Reciclaje de agua ~90 %+ (cifra no verificada aquí; ver BVAD y NASA ISS ECLSS) | texto/BVAD | Libre | No verificado |
| Producción de alimentos (Veggie/APH en ISS, hidroponía) | rendimientos | papers NASA | Libre | No verificado; usar valores simplificados y declararlos |
| SIMOC (simoc.space, Biosphere 2) | simulador open source de hábitats con flujos de masa/energía | web + repo | Libre | Confirmado que existe (aloja el BVAD); código/licencia no revisados |

**Preprocesamiento / curaduría:** transformar 6–10 números en un modelo de juego con ratios plausibles. No hay ETL; hay **diseño de balance**: ajustar escalas para que el juego dure ~5–8 minutos pero conserve proporciones reales (O2:agua:comida ≈ 0.92 : 2.5 : ~0.6–0.7 por persona-día). Costo: 4–6 h de modelado + iteración de playtest.

## 3. Stack y atajos
- **Motor:** web puro. Opciones: **Phaser 3** (si hay arte 2D animado), **React + CSS/SVG/Canvas** (si el juego es de gestión con paneles, lo más rápido para un fullstack), **Kaplay/Kaboom** (prototipado rápido). Godot web export funciona pero pesa (wasm de varios MB) y el wifi del evento es un riesgo; no recomendado.
- **Estado y simulación:** un bucle por turnos puro en TypeScript (función `step(state, decisión) -> state`), probado con tests unitarios; así la lógica es auditable y se puede mostrar la tabla de fuentes.
- **UI/UX:** barras de recursos, indicadores de causa-efecto ("la tormenta redujo la energía 68 %"), animaciones de bajo coste con CSS. Iconos vía Iconify.
- **Arte/audio:** assets libres: NASA imagery (dominio público en general), kenney.nl (CC0, conocimiento previo, no verificado hoy), freesound/OpenGameArt (revisar licencias). Evitar generar arte nuevo en gran cantidad.
- **Precedentes:** Space Apps 2016 "SimSpace: Journey to Mars" (juego de colonia off-Earth con energía, atmósfera, ISRU) y 2021 "The Trail to Mars: keep your crew alive" (verificados por búsqueda: proyectos como Mars Live, Polaris, 10 Steps To Mars). Juegos de referencia: *Oxygen Not Included*, *Surviving Mars*, *The Martian* tipo management, *Kerbal Space Program* (conocimiento previo). Reusar: lógica de modelo de recursos (SIMOC como inspiración), assets NASA.
- No encontré (en 2023–2025) un ganador global que fuera un juego de este tipo: **no verificado** si alguno ganó; la búsqueda no mostró listas completas.

## 4. Conocimiento de dominio requerido
Mínimo viable: qué consume un tripulante (O2, agua, comida, calor metabólico), por qué la radiación (GCR constante vs. eventos de partículas solares) mata más lentamente que la falta de O2, por qué Marte tiene menos luz solar y tormentas de polvo, por qué la Luna tiene noche de ~14 días, y qué es el blindaje con regolito/agua. Cuidado con errores a evitar: confundir mSv/día con Sv totales, afirmar que la radiación es "mortal en un día", o tratar el límite de carrera (p. ej. 1 Sv ESA) como límite NASA (NASA usa 600 mSv de riesgo de cáncer por carrera en 2022 según conocimiento previo — **no verificado**). Curva: 6–8 h para el fullstack/diseñador del modelo.

## 5. Riesgos
- **Juego aburrido / sin "fun"** — probabilidad **alta**, impacto **alto**. Un modelo de recursos correcto no es un juego; el balance y el feedback son el trabajo difícil.
- **Alcance inflado** (dos planetas, campaña, arte original) — alta, alto. Recortar a un planeta.
- **Modelo creíble pero inexacto** (números mal escalados o mal citados) — media, medio. Mitigar: tabla de "supuestos del juego" visible con fuente.
- **Falta de arte decente** — media, medio. Mitigar: estilo minimal/flat con piezas CC0 + imágenes NASA.
- **Poco tiempo de playtest** — alta, medio. Se necesitan ≥2 rondas con gente ajena al equipo.
- **Tema ya trillado** (muchos equipos harán un "Mars colony tycoon") — alta, medio.
- **Wifi** — baja si todo es estático y local.

## 6. Estimación de esfuerzo del MVP
| Tarea | Quién | Horas-persona |
|---|---|---|
| Game design: loop, recursos, eventos, condiciones de victoria, tutorial | Fullstack + 1 | 6 |
| Modelo de simulación (TS) + tests + calibración con BVAD/RAD | Fullstack | 10 |
| UI del juego (paneles, barras, eventos, pantalla de resultados) | Fullstack | 14 |
| Arte/UI visual, iconografía, paleta, assets | 1 no técnico | 10 |
| Contenido educativo (textos "¿sabías que?", fuentes, glosario) en español | 1 no técnico | 8 |
| Audio/FX mínimos (opcional) | 1 no técnico | 2 |
| Playtests y ajuste de balance (≥2 rondas) | Todos | 8 |
| Deploy, offline/empaquetado, fallos | Fullstack | 3 |
| Pitch, guion de demo, video | 2 no técnicos + fullstack | 8 |
| Colchón | Todos | 6 |
| **Total** | | **≈ 75 h** |

¿Cabe en 30 h con 3 personas? **Justo.** Recortes: un solo planeta (Marte, que tiene más "drama": polvo, radiación), 3 eventos, sin audio, arte flat reutilizado, sin modo aula.

## 7. Puntajes de dificultad (1 = fácil, 5 = muy difícil)
- Esfuerzo/tiempo MVP: **3** — el código es abordable, el balance y el pulido consumen horas.
- Acceso y manejo de datos: **2** — datos publicados y pequeños; BVAD es un PDF grande pero basta ~10 cifras.
- Complejidad técnica: **3** — simulación por turnos simple; sube si se quiere gráficos animados.
- Conocimiento de dominio: **3** — entender ECLSS/radiación/energía lo justo para un modelo creíble.
- Riesgo/incertidumbre: **3** — el riesgo es de diseño ("¿es divertido?"), difícil de medir con antelación.
- Encaje con el perfil del equipo (1 = encaja perfecto): **2** — el fullstack cubre la lógica/UI; faltan perfiles de game design/arte que habría que cubrir con los otros 2.

## 8. Potencial competitivo (1–5)
**3/5.** Es un reto de juego de base, con **mucha competencia** por barrera técnica baja; el sesgo típico es entregar un juego genérico de "gestiona recursos en Marte". Lo que diferencia: **fidelidad de datos visible (BVAD, RAD), tono pedagógico claro y pantalla de "por qué fallaste" con el trade-off real**. Impacto local: una versión en español para escuelas bolivianas es un ángulo **real aunque modesto** (hay escasez de recursos STEM de este tipo en español; se puede probar con un colegio de Cochabamba como validación); conectarlo con la altitud de Cochabamba (≈2 500 m, menor presión) como analogía es **forzado** si no se mide algo real. Factor wow: moderado; un buen "game feel", feedback visual de la tormenta de polvo o del evento solar y un final emocional pueden elevarlo.

## 9. Veredicto en 3 líneas
Encaje técnico bueno y datos accesibles (BVAD y RAD verificados), cabe en 30 h solo con alcance disciplinado: un planeta, 4 recursos, 3 eventos.
El esfuerzo real está en game design, balance y arte, que el equipo probablemente subestima; sin playtest, el riesgo de juego aburrido es alto.
Competencia alta: gana quien muestre fidelidad científica transparente y una experiencia pulida, no quien tenga más recursos o niveles.

## Fuentes
- Texto oficial vía API: https://api.spaceappschallenge.org/graphql (`pageByPath` de https://www.spaceappschallenge.org/2026/challenges/build-a-junior-astronaut-mission-trainer/)
- BVAD Rev1: https://ntrs.nasa.gov/citations/20180001338 (leído en copia https://simoc.space/wp-content/uploads/2018/09/BVAD-20180501.pdf; tablas 3-24/3-29 y 4-20)
- RAD/Curiosity: https://www.swri.org/press-release/swri-scientists-publish-first-radiation-measurements-surface-mars ; https://authors.library.caltech.edu/42648/ ; https://elib.dlr.de/106090 ; https://space.com/23875-mars-radiation-life-manned-mission.html
- Chang'e 4 LND: https://www.sci.news/space/radiation-dose-rates-lunar-surface-08893.html ; https://arxiv.org/pdf/2001.11028 ; https://www.cjss.ac.cn/en/article/Y2021/I3/439
- Irradiancia solar Marte: https://spaceodysseyhub.com/mars/resources/solar-energy ; https://ntrs.nasa.gov/citations/19910057365
- Precedentes Space Apps: https://2016.spaceappschallenge.org/challenges/mars/simspace/projects/mars-live ; https://2021.spaceappschallenge.org/locations/dhahran/teams
