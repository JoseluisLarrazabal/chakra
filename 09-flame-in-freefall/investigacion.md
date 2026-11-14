# Investigación de viabilidad — Flame in Freefall: AI-Powered Fire Safety Insights from Microgravity Combustion Data

> Nota de método (2026-10-08): la página oficial (slug `flame-in-freefall-ai-powered-fire-safety-insights-from-microgravity-combustion-data`) es una SPA; la leí por su API GraphQL pública. Solo hay el **resumen**; `resourcesTabContent` está **vacío**. Los enunciados completos y datasets oficiales saldrían el 28 oct (astrobiology.com, no verificado en fuente NASA). Cualquier conclusión sobre qué datos "da" el reto es provisional.

## 1. Qué hay que entregar realmente
**Texto oficial:** NASA lleva décadas estudiando llamas en microgravedad; el volumen de resultados los hace difíciles de encontrar, comparar y entender (importa para Luna/Marte). "Crear un **dashboard interactivo con IA que resuma, rankee e interprete** esos hallazgos para dar **insights de seguridad contra incendios** para exploración humana." Skill: Space Exploration.

Es, en esencia, un **producto de recuperación + síntesis de conocimiento** (knowledge engine), no un reto de modelar física. Tres verbos medibles: *summarize*, *rank*, *interpret*.

- **MVP defendible en 30 h:** corpus de ~300-600 documentos NASA (informes NTRS, papers de ACME/FLEX/SoFIE/Saffire/BASS) indexados; UI con búsqueda semántica + filtros (experimento, combustible/material, O2 %, presión, flujo, gravedad); ficha por experimento con **resumen estructurado extraído por LLM** (condiciones, resultado, implicación de seguridad) con **citas a la fuente**; **ranking** por relevancia para seguridad (criterio explícito y editable, p. ej. "límite de oxígeno", "propagación de llama a baja velocidad de flujo", "tamaño de llama en microgravedad"); panel "insights" (ej. "qué cambia en una cabina a 34 % O2 / 8.2 psi").
- **Versión ideal:** además del texto, **datos cuantitativos reales** de experimentos (curvas de propagación/extinción) en gráficos comparables + modelo simple (regresión) sobre una tabla curada.
- **Qué esperan jueces:** valor claro para un ingeniero de seguridad, trazabilidad (citas), que el "ranking" tenga criterio defendible, UX clara, y honestidad sobre las limitaciones de la IA (alucinación). Un dashboard de resúmenes sin citas = suspenso.

## 2. Datos
| Dataset | Formato | Tamaño aprox. | Acceso | Verificado? |
|---|---|---|---|---|
| **NTRS** (NASA Technical Reports Server) – informes/papers sobre combustión en microgravedad | PDF + metadatos JSON vía API | Búsqueda "microgravity combustion flame" = **550** resultados; "spacecraft fire safety" 318; "flame spread microgravity" 194; "Saffire" 32; "ACME" 5; "FLEX" 5. PDF típico 0.5-10 MB → corpus completo ≈ 1-3 GB; un subconjunto de 300 ≈ <1 GB | `ntrs.nasa.gov/api/citations/search?q=...` **sin clave ni login** | **Sí** (API probada con curl; conteos medidos hoy. Tamaños de PDF estimados) |
| **PSI – Physical Sciences Informatics** (psi.nasa.gov) | Datos experimentales (probable mezcla de imágenes/video/CSV/TXT — **formato no verificado**) | No verificado | Repositorio "open-access" según re3data; **si requiere registro para descargar: no verificado** (solo el portal de *envío* exige SSO). La búsqueda es una SPA que no pude consultar por curl. Artículo "New File Download Process for PSI Large Requests" sugiere archivos grandes por proceso especial | Parcial |
| Experimentos: FLEX/FLEX-2 (gotas), ACME (llamas gaseosas, CIR), BASS (esferas/ filamentos), Saffire (incendios a escala en Cygnus), SoFIE | Papers + datos en PSI/NTRS | — | Papers: abiertos vía NTRS. Datos crudos: PSI (arriba) | Existen (verificado vía NTRS/search); disponibilidad de crudos en PSI: no verificado |
| NASA SVS visuales de llamas en ISS (videos 2026) | MP4/imágenes | MB–GB | Público | Parcial (en resultado de búsqueda, no abrí) |

**Conclusión:** la ruta **segura** es texto (NTRS). Los datos experimentales crudos son una **incógnita** hasta ver el enunciado/recursos oficiales. Con wifi mala: descargar el corpus **antes del evento** (permitido bajar datasets públicos de antemano; confirmar reglas del hackathon sobre trabajo previo) — ~1 GB cabe en una noche.
**Preprocesamiento:** descarga PDF (1 h), extracción de texto (`pymupdf`/`pdfplumber`, 2 h con basura típica de PDF científicos: tablas, ecuaciones, columnas), chunking + embeddings (1-2 h), extracción estructurada LLM por documento (3 h incl. iteración y validación manual de 20 casos).

## 3. Stack y atajos
- **Ingesta/RAG:** NTRS API → `pymupdf` → embeddings (OpenAI `text-embedding-3-small`, Voyage, o local `bge-small`/`e5` en CPU) → vector store (`pgvector`, Chroma, o `sqlite-vec`; para <50k chunks basta Chroma/FAISS en memoria). Framework opcional: LlamaIndex/LangChain (atajo, pero no imprescindible).
- **Extracción estructurada:** LLM con salida JSON (esquema: experimento, material, O2 %, presión, velocidad de flujo, gravedad, hallazgo, implicación de seguridad, cita). Claude/GPT con structured outputs.
- **Ranking:** puntaje híbrido = similitud a "consulta de seguridad" + reglas (p. ej. peso a estudios con O2 elevado, flujo bajo, materiales de cabina) + LLM-as-judge con justificación → transparente.
- **UI:** Next.js/React + gráficos (ECharts/Recharts), filtros facetados; vista de cita con extracto resaltado.
- **Costos LLM (estimación, no verificado con precios actuales):** 500 docs × ~8-10k tokens de entrada ≈ 5M tokens para extracción → del orden de **pocos USD** con un modelo pequeño/barato; embeddings ≈ centavos; consultas de demo ≈ centavos. Entra en un presupuesto personal. Verificar precios vigentes antes.
- **Precedentes:** no encontré un proyecto Space Apps específico de combustión (no verificado). Hay precedentes de "knowledge engines": 2025 reto de *space biology knowledge engine* (ganador SpaceGenes+ en *Best Use of Science*). El patrón técnico (RAG sobre NTRS) es reutilizable; no tengo repo concreto verificado.

## 4. Conocimiento de dominio requerido
Hay que poder explicar, sin balbucear: por qué una llama en microgravedad es **esférica/azul** (sin convección natural → difusión; difiere de la llama Tierra); que la **propagación y extinción cambian** con la velocidad del flujo (a flujo bajo hay "efecto de límite de oxígeno" y **llamas pueden persistir en condiciones donde en Tierra se apagarían**, lo cual desmonta intuiciones de seguridad — *afirmación general de la literatura Saffire/FLEX; verificar con papers antes de usarla en el pitch*); parámetros clave: concentración de O2, presión total, velocidad de flujo, geometría/espesor del material; **límite de concentración de oxígeno (LOC)** y por qué las cabinas futuras (8.2 psi, 34 % O2 — *cifra de memoria, verificar*) lo hacen crítico; diferencias entre experimentos (FLEX = gotas/extinción; ACME = llamas gaseosas; Saffire = incendio a escala de material de cabina en nave no tripulada); qué es NTRS/PSI.
Curva de aprendizaje: 8-12 h de lectura dirigida para sostener la demo; con RAG se puede "delegar" el detalle al corpus, pero los jueces (posiblemente ingenieros de combustión) sondearán conceptos. Peor riesgo: dar un "insight" físicamente errado generado por el LLM.

## 5. Riesgos
| Riesgo | Prob. | Impacto |
|---|---|---|
| Alucinaciones/insights físicamente incorrectos del LLM | **Alta** | Alto |
| PSI inaccesible o formatos exóticos si el enunciado exige datos crudos | Media | Alto |
| Extracción de PDF mala (tablas, ecuaciones) → resúmenes pobres | Alta | Medio |
| "Es un chatbot sobre PDFs" → poca diferenciación | Alta | Alto |
| Criterio de ranking arbitrario, jueces lo cuestionan | Media | Medio |
| Costo/cuotas de API LLM en el evento (rate limits, wifi) | Baja-Media | Medio |
| Enunciado del 28 oct cambia el alcance | Media | Medio |

## 6. Estimación de esfuerzo del MVP
| Tarea | Horas-persona | Quién |
|---|---|---|
| Descarga corpus NTRS + extracción de texto + limpieza (ideal: **antes del evento**) | 4 | Fullstack |
| Embeddings + índice + búsqueda semántica con filtros | 4 | Fullstack |
| Esquema de extracción estructurada + prompts + validación manual (20 docs) | 6 | Fullstack 4 / otros 2 (validan contra papers) |
| Ranking de seguridad (criterio, puntaje, explicación) | 4 | Fullstack + dominio de otros |
| UI dashboard (búsqueda, fichas, filtros, citas, gráficos comparativos) | 14 | Fullstack 9 / diseño otro 5 |
| Insights/Q&A con citas + guardrails | 5 | Fullstack |
| Lectura de dominio + glosario + "insights clave" curados a mano (para verificar) | 8 | Otros 5 / fullstack 3 |
| Pitch, narrativa, video, slides | 8 | Otro |
| QA (verificar citas y resúmenes a mano), demo | 5 | Otros |
| **Total** | **~58 h-persona** | |

¿Cabe? **Sí, pero justo en calidad** (no en horas): las horas alcanzan (~90 de capacidad), el cuello es la validación de contenido científico, que depende de los 2 no expertos leyendo papers. Recortes: sin gráficos cuantitativos, corpus reducido a 150 docs, sin datos de PSI.

## 7. Puntajes de dificultad (1 = fácil, 5 = muy difícil)
- Esfuerzo/tiempo MVP: **3** — RAG es rutina, pero PDFs científicos + validación + UI llevan casi todo el tiempo.
- Acceso y manejo de datos: **3** — NTRS trivial (API abierta); PSI incierto/no verificado.
- Complejidad técnica: **3** — RAG + extracción estructurada + ranking; sin ML pesado, pero calidad difícil de asegurar.
- Conocimiento de dominio: **4** — combustión en microgravedad es especialista; el riesgo es soltar "insights" errados.
- Riesgo/incertidumbre: **3** — PSI y enunciado final del 28 oct; alucinaciones.
- Encaje con el perfil del equipo (1 = encaja perfecto): **2** — RAG/web es territorio del fullstack; el dominio no lo cubre nadie.

## 8. Potencial competitivo (1–5, aparte de la dificultad)
**3/5.** El tema (seguridad contra incendios en nave) es memorable y tiene tracción emotiva (Apolo 1, Mir), pocos equipos lo elegirán respecto a retos de tierra/astronomía, y el entregable "AI dashboard" encaja con lo que los jueces esperan en 2026. Diferenciación sube con **citas verificables, ranking explicable y un insight inesperado bien documentado**. Cae si es un chatbot genérico. Ángulo local Cochabamba/Bolivia: **no encontré uno real** (forzado: se podría hablar de incendios forestales/quema de pastos en Bolivia —tema nacional serio— pero la física de llamas en microgravedad no se traslada; sería una analogía débil). Factor wow: medio-alto si el demo muestra "llama esférica" visual + pregunta en vivo con citas.

## 9. Veredicto en 3 líneas
Viable y barato de construir (RAG sobre NTRS, verificado accesible sin clave); el riesgo es **calidad científica**, no ingeniería.
Cabe en 30 h con 3 personas si el corpus se descarga antes y se reduce el alcance; los 2 no expertos deben dedicarse a validar contenido.
Ojo: PSI/datos crudos no verificados; esperar el enunciado del 28 oct.

## Fuentes
- https://www.spaceappschallenge.org/2026/challenges/flame-in-freefall-ai-powered-fire-safety-insights-from-microgravity-combustion-data/ (vía https://api.spaceappschallenge.org/graphql)
- https://ntrs.nasa.gov/api/citations/search?q=microgravity%20combustion%20flame (API probada hoy)
- https://science.nasa.gov/biological-physical/data/ (PSI)
- https://www.re3data.org/repository/r3d100014699
- https://psi.nasa.gov/physci/submission-sso-login.html
- https://www.nasa.gov/psi
- https://www.esa.int/ESA_Multimedia/Images/2007/11/A_flame_in_microgravity
- https://svs.gsfc.nasa.gov/api/31394 y https://svs.gsfc.nasa.gov/api/11640
- https://astrobiology.com/2026/09/04/registration-is-now-open-for-the-2026-nasa-space-apps-challenge/
- https://www.miragenews.com/nasa-reveals-2025-space-apps-challenge-winners-1593233/
