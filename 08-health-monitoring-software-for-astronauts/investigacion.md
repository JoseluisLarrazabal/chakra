# Investigación de viabilidad — Create Health Monitoring Software for Astronauts on Space Missions

> Nota de método (2026-10-08): la página oficial del reto (slug `create-health-monitoring-software-for-astronauts-on-space-missions`) es una SPA; la leí vía su API GraphQL pública. A hoy solo está el **resumen**; el campo `resourcesTabContent` está **vacío**. Los enunciados completos y datasets oficiales se publican el 28 oct (según astrobiology.com, no verificado en fuente NASA). Todo lo que sigue sobre "qué datos da NASA" es provisional hasta esa fecha.

## 1. Qué hay que entregar realmente
**Texto oficial (completo, es lo único publicado):** misiones largas exponen a radiación, aislamiento/confinamiento, gravedad alterada y ambiente cerrado hostil → cambios inmunes, pérdida ósea, eventos cardiovasculares, problemas de salud conductual. Los astronautas cargan con la responsabilidad de detectarlo en sí mismos. "Construir un software de monitoreo de salud que **reúna indicadores de salud y permita al astronauta evaluar y actuar** sobre su estado." Skills: Human Exploration, Software, Space Exploration.

Lectura: el reto es **abierto y casi sin restricciones** (no pide ML, ni dataset concreto, ni plataforma). Eso es bueno para facilidad y malo para diferenciación: cualquier equipo puede entregar "un dashboard".

- **MVP defendible en 30 h:** app web/PWA con (a) generador de telemetría **sintética pero parametrizada con literatura** (FC, HRV, SpO2, sueño, carga de ejercicio, dosis de radiación acumulada, masa/ósea inferida de ejercicio resistivo, ánimo/cognición por autoreporte); (b) motor de reglas/baselines **personales** (z-score contra la propia línea base, no umbrales poblacionales); (c) vista "estado de salud" por sistema con semáforo, tendencias y **recomendación accionable** (qué hacer, cuándo escalar a tierra con latencia/comunicación cortada); (d) modo "autonomía" (sin enlace con tierra, Marte con retardo de ~4-24 min según posición — dato de dominio común, no verificado aquí).
- **Versión ideal:** ingesta real de un wearable (Polar H10/BLE, Garmin, Oura) y/o datos reales de analógos (PhysioNet), modelos predictivos por indicador, asistente LLM con guías clínicas, offline-first.
- **Qué esperan jueces:** utilidad creíble para un astronauta (no un médico en Tierra), **por qué estos indicadores**, manejo honesto de que los datos son simulados, UX clara bajo estrés/carga cognitiva, y algún toque de ciencia real (referencias HRP). El "¿y los datos reales?" será la pregunta típica.

## 2. Datos
| Dataset | Formato | Tamaño aprox. | Acceso | Verificado? |
|---|---|---|---|---|
| NASA OSDR (ex GeneLab + ALSDA) – API `osdr.nasa.gov/osdr/data/osd/meta/{id}` y `/files/{id}` | JSON metadatos; archivos ómicos (CSV/TSV, BAM, etc.) | metadatos KB; un estudio puede tener cientos de archivos (OSD-137: 362 archivos) | Pública sin login para datos abiertos | **Sí** (probé endpoints con curl: 200 y JSON) |
| OSDR – datos humanos (Inspiration4, primer dataset humano abierto desde jun 2024) | CSV ómicos/clínicos procesados | MB–GB | Procesado abierto; crudos identificables = acceso controlado (solicitud + comité) | Parcial (vía búsqueda, no abrí el estudio) |
| Twins Study (Kelly) | Publicaciones (Science 2019); algunos datos | — | No encontré qué parte está abierta en OSDR | **No verificado** |
| LSDA / LSAH (datos médicos de astronautas) | — | — | Controlado: solicitud + comité; consentimiento de la tripulación | Parcial (docs 2012-2017; proceso actual no verificado) |
| ISS/EVA telemetría continua de signos vitales | — | — | **No hay dataset público de series temporales fisiológicas de astronautas** que haya encontrado | Conclusión por ausencia (no verificado exhaustivamente) |
| Análogos abiertos de wearables/fisiología (PhysioNet: Sleep-EDF, MIT-BIH, WESAD etc.) | WFDB/CSV/EDF | 100 MB–varios GB c/u | Abierto (algunos exigen registro/credencial) | **No verificado** (de memoria; confirmar antes) |
| NASA HRP Human Research Roadmap / NTRS (evidence reports sobre hueso, CV, SANS, sueño, radiación) | PDF / API JSON | MB | Abierto; NTRS API sin clave | Parcial (NTRS API sí verificada en reto 09; HRP vía búsqueda) |

**Conclusión:** para series temporales de salud **hay que simular**. Lo honesto es generar datos sintéticos con parámetros de literatura (tasas de pérdida ósea ~1-1.5 %/mes en cadera, FC en reposo, cambios de sueño, etc. — *cifras de memoria, verificar contra HRP/NTRS antes de citarlas en el pitch*).
**Preprocesamiento:** generador sintético (Python/TS) ≈ 6-8 h bien hecho; normalización/baselines ≈ 2 h. Cero descargas pesadas (positivo con wifi malo).

## 3. Stack y atajos
- Frontend: Next.js/React + Recharts/ECharts/uPlot, PWA (offline-first es argumento fuerte: el astronauta no tiene internet). Backend mínimo (Node/FastAPI) o todo en cliente con datos sintéticos precargados.
- Simulación: `neurokit2` (genera ECG/PPG/HRV/EDA sintéticos y calcula HRV — **no verificado en esta sesión**, pero es librería conocida), `numpy`, `scipy`.
- Wearable real (opcional): Web Bluetooth con banda Polar H10 / cualquier sensor BLE HR (requiere hardware; Chrome-only). Solo si alguien del equipo ya tiene uno.
- LLM (opcional): asistente de triaje con prompts anclados a guías; costo de decenas de centavos en el hackathon. Riesgo: alucinación médica — mostrar desclaimer.
- Referentes: Bio-Monitor / Astroskin de la CSA, camiseta Hexoskin (ECG 3 derivaciones, respiración, pulsioximetría, presión, temperatura cutánea, actividad; pensada para la ISS ~2018-19; **estado operativo posterior no verificado**, fuentes son material de la empresa). Precedente Space Apps: 2025 SpaceGenes+ (dashboard molecular de radiación+microgravedad, premio *Best Use of Science*); 2018 AstroMentis y Microdoze (apps de monitoreo/alerta a línea base). Todo reusable solo como inspiración; no encontré repos concretos (no verificado).
- Links de referencia: OSDR API, NTRS API, HRP risks (ver Fuentes).

## 4. Conocimiento de dominio requerido
Entender sí o sí: los 5 peligros del HRP (radiación, aislamiento/confinamiento, distancia a la Tierra, gravedad alterada, ambiente cerrado/hostil); qué se mide y por qué (densidad ósea/DXA y marcadores; masa muscular y fuerza; **arritmias y intolerancia ortostática al regreso a gravedad**; sueño/ritmo circadiano; **SANS** = síndrome neuro-ocular asociado a vuelo espacial: edema de disco, aplanamiento del globo, cambios hipermetrópicos, ligado a desplazamiento de fluidos hacia la cabeza; dosis de radiación en mSv; inmunidad/reactivación viral). Y la **idea clave**: el sistema debe servir a un **astronauta con autonomía médica**, no a un doctor en Tierra.
Curva de aprendizaje: 6-10 h de lectura enfocada para el fullstack; no necesita ser médico, pero sí sostener 5 min de preguntas sin inventar. Riesgo de afirmar cifras clínicas erradas es real: citar fuente en cada umbral.

## 5. Riesgos
| Riesgo | Prob. | Impacto |
|---|---|---|
| Se percibe como "un dashboard CRUD más" con gráficos de datos inventados | **Alta** | Alto |
| Muchos equipos eligen este reto (es el más "fácil" de entrada) → competencia alta, jueces ven 10 apps parecidas | **Alta** | Alto |
| Datos simulados cuestionados ("¿de dónde salen?") | Media | Medio |
| Afirmaciones médicas/umbrales incorrectos | Media | Medio |
| Scope creep (wearable BLE, ML, LLM, sensores) | Media | Medio |
| Enunciado completo (28 oct) añade restricciones/datasets que cambian el plan | Media | Medio |
| Wifi mala | Baja (todo es local/sintético) | Bajo |

## 6. Estimación de esfuerzo del MVP
| Tarea | Horas-persona | Quién |
|---|---|---|
| Lectura de dominio + definir indicadores/umbrales con fuente | 8 | Fullstack 4 / otros 4 (investigación guiada) |
| Generador de datos sintéticos parametrizado | 7 | Fullstack |
| Modelo de baselines personales + motor de reglas/alertas | 6 | Fullstack |
| UI: dashboard por sistema, tendencias, vista "acción recomendada" | 14 | Fullstack 8 / diseño de otro 6 |
| Modo offline/PWA + escenarios de demo (ej. "semana 18 a Marte") | 4 | Fullstack |
| (Opcional) asistente LLM con guardrails | 5 | Fullstack |
| Diseño visual, identidad, mockups | 6 | Otro 1 |
| Pitch, guion, video, slides | 8 | Otro 2 (+ fullstack 1) |
| QA, datos de demo, referencias en el pitch | 4 | Otros |
| Integración, ensayo de demo | 4 | Todos |
| **Total** | **~66 h-persona** (61 sin LLM) | |

¿Cabe en 30 h con 3 personas? **Sí** (capacidad ~90 h-persona, con ~25 h reales de otros). Recortes si aprieta: sin LLM, sin BLE real, 3 indicadores en vez de 6.

## 7. Puntajes de dificultad (1 = fácil, 5 = muy difícil)
- Esfuerzo/tiempo MVP: **2** — dashboard sobre datos sintéticos; el esfuerzo está en que no parezca genérico.
- Acceso y manejo de datos: **2** — no hay descarga pesada; el "problema" es que no hay datos reales continuos (se simulan). OSDR API sí es abierta y fácil.
- Complejidad técnica: **2** — web + reglas + series temporales; ML opcional.
- Conocimiento de dominio: **3** — fisiología espacial seria; riesgo de afirmar cosas erradas.
- Riesgo/incertidumbre: **2** — técnico bajo, pero alto riesgo de irrelevancia y de enunciado incompleto.
- Encaje con el perfil del equipo (1 = encaja perfecto): **1** — fullstack puro; los otros 2 pueden investigar, diseñar y presentar.

## 8. Potencial competitivo (1–5, aparte de la dificultad)
**2/5 como "dashboard de monitoreo"; subible a 3 con una idea fuerte.** Es el reto de menor barrera, así que atrae más equipos y la media de calidad visual será alta. Diferenciar exige un ángulo: p. ej. **autonomía médica en misiones con latencia** (decisión local, baselines personales, "qué hago ahora"), o fusión de indicadores en un único "riesgo operacional". Ángulo local Cochabamba (~2.550 m; la ciudad está a ≈2.558 m, no verificado): hay un vínculo **parcialmente real** — hipoxia hipobárica leve, SpO2 de base más baja (~92-95 % típico a esa altura, no verificado) y tradición boliviana en medicina de altura, útil como **entorno de validación análogo para el sensor/baselines personales** (calibrar umbrales de SpO2/FC por altitud). Pero **no equivale** a los estresores espaciales (radiación, microgravedad); venderlo como "análogo de Marte" sería forzado. Úsalo como anécdota/diferenciador en una línea, no como columna del proyecto. Factor wow en demo: moderado; sube con simulación en vivo de un "evento" (ej. arritmia nocturna) y la app guiando la respuesta.

## 9. Veredicto en 3 líneas
Facilísimo de construir y casi sin riesgo técnico, pero el riesgo real es **ser indistinguible de otros 5-10 equipos**; encaja perfecto con el perfil.
Cabe holgado en 30 h; la ventaja se gana con un ángulo (autonomía + baselines personales + rigor de fuentes), no con código.
Esperar al 28 oct por si el enunciado completo añade datos o restricciones.

## Fuentes
- https://www.spaceappschallenge.org/2026/challenges/create-health-monitoring-software-for-astronauts-on-space-missions/ (resumen leído vía https://api.spaceappschallenge.org/graphql)
- https://astrobiology.com/2026/09/04/registration-is-now-open-for-the-2026-nasa-space-apps-challenge/
- https://zilesinopti.ro/?p=892787
- https://osdr.nasa.gov/osdr/data/osd/meta/137 y https://osdr.nasa.gov/osdr/data/osd/files/137 (endpoints probados)
- https://science.nasa.gov/biological-physical/data/osdr
- https://www.nasa.gov/hrp/risks
- https://hexoskin.com/blogs/news/bio-monitor-astroskin-to-launch-to-the-international-space-station
- https://www.hexoskin.com/blogs/news/hexoskin-lands-2-4m-space-medicine-contract
- https://www.miragenews.com/nasa-reveals-2025-space-apps-challenge-winners-1593233/
- https://2018.spaceappschallenge.org/challenges/can-you-build/bring-your-own-solution/teams/astromentis
- https://2018.spaceappschallenge.org/challenges/can-you-build/bring-your-own-solution/teams/microdoze
- https://ntrs.nasa.gov/citations/20150020970 (LSDA/LSAH)
