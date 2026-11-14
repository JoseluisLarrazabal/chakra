# Investigación de viabilidad — Dancing with the SARs

> Fecha de la investigación: 2026-10-08. Equipo asumido: 1 fullstack senior (sin base en teledetección/GIS), 2 personas sin perfil científico, wifi de evento mediocre, ~30 h reales.
>
> **Aviso importante sobre la fuente del reto.** La página oficial hoy solo contiene un párrafo de resumen; el campo "Resources" está vacío. Según el FAQ oficial, los *challenge statements* completos (detalles, recursos y requisitos) salen el **28 de octubre de 2026**. Todo lo de abajo se basa en el resumen + investigación independiente de NISAR; hay que **re-validar el 28-oct** (puede cambiar el alcance exigido). Además, el FAQ dice textualmente: *"Teams are not allowed to begin working on the challenges prior to the hackathon."* (ver `docs/contexto-cochabamba.md`, sección d).

## 1. Qué hay que entregar realmente

Texto oficial (resumen): *construir una aplicación interactiva que use datos de radar de NISAR (NASA-ISRO SAR) para rastrear y visualizar uno o más tipos de cambio de superficie en ubicaciones del mundo.* Ejemplos citados: pérdida de humedales, incendios forestales, terremotos, actividad agrícola, movimiento de glaciares. Dificultad declarada: Intermedio–Avanzado. Skills: Earth Science, Software.

- **MVP mínimo defendible (30 h):** una web (mapa tipo MapLibre/Leaflet) con **un solo tipo de cambio** sobre **una zona acotada** (p. ej. valle de Cochabamba + piedemonte del Tunari), con un par/serie corta de productos GCOV L-band (retrodispersión HH/HV en dB), mapa de diferencia/ratio entre dos fechas, slider temporal y una explicación de qué significa el cambio. Todo con datos pre-recortados a COG/PNG servidos estáticos.
- **Versión ideal:** serie temporal de ~10+ fechas, detección automática de cambios (umbrales + filtrado de speckle), InSAR (GUNW) para deformación, múltiples regiones del mundo seleccionables, validación contra eventos conocidos, comparación con Sentinel-1.
- **Lo que esperan ver los jueces:** que el dato sea **realmente NISAR** (no un stand-in), que la interpretación sea físicamente correcta (¿por qué sube/baja el backscatter?), interactividad y una historia clara. Criterios globales históricos: Impact, Creativity, Validity, Relevance, Presentation (ver contexto).
- **Enfoque local GAMC ("Alerta Temprana de Riesgos en Cuencas")**: pide un sistema de alerta temprana + mapa predictivo de riesgos combinando GPM IMERG/CHIRPS, SMAP, telemetría SENAMHI, DEM, torrenteras del GAMC, modelo hidro-meteorológico (escorrentía/saturación) y **validación contra 60 incidentes históricos** del GAMC. Eso es un proyecto de investigación de semanas, no de 30 h. Además los datos locales figuran como "se publicarán cuando estén disponibles" (no existen hoy). NISAR sería solo un insumo secundario. **Recomendación: tratarlo como "ángulo narrativo" del MVP, no como alcance.**

## 2. Datos

Verificado el 2026-10-08 consultando directamente la API de búsqueda de ASF (`api.daac.asf.alaska.edu`) y las cabeceras HTTP de los archivos.

| Dataset | Formato | Tamaño aprox. | Acceso | Cobertura Cochabamba | Verificado? |
|---|---|---|---|---|---|
| NISAR L2 GCOV (PROVISIONAL, `P05023`) — backscatter terreno-corregido, 10/20/80 m | HDF5 (.h5, no COG; se lee como netCDF/h5py) | **≈2,1 GB** por escena (medido: `NISAR_L2_PR_GCOV_032_017_A_169…001.h5` = 2 101 346 304 B, modo DHDH) | ASF DAAC: Vertex, Earthdata Search, `asf_search`, S3 directo (us-west-2, `cumulus.asf.earthdatacloud.nasa.gov`). Earthdata Login: lo normal para descargar (mi HEAD devolvió 303→200 sin login, pero no probé descarga completa; asumir EDL obligatorio) | **Sí.** El punto (-66,15; -17,39) devuelve 21 GCOV: 2 pistas — track 017 ascendente/frame 169 y track 169 descendente/frame 097. Footprint ≈ 2° lat × ~2° lon (~240 km). Fechas: 2025-11-11, 12-05, 12-29, 2026-01-08/10 (BETA) y 2026-06-25 → 2026-10-01 (PROVISIONAL). Repetición 12 días | Sí (API + HEAD) |
| NISAR L2 GSLC (SLC geocodificado, complejo) | HDF5 | **≈13 GB** por escena (13 031 702 528 B) | Igual | 20 escenas, mismas pistas | Sí |
| NISAR L2 GUNW (interferograma desenvuelto, 80 m) | HDF5 | **≈2,4 GB** por par (2 394 947 584 B) | Igual | 17 pares (12 días) | Sí |
| NISAR L3 SME2 (humedad de suelo 200 m) | HDF5 | no medido | Igual | no consultado | No verificado |
| Browse PNG de cada escena (NATIVE/LATLON, por polarización) | PNG | pequeños (no medidos) | URLs públicas en el campo `browse` de la API de ASF (`nisar.asf.earthdatacloud.nasa.gov/BROWSE/…`) | Sí, cada escena trae browse | Sí (URLs existen; no descargué) |
| Sentinel-1 vía ASF HyP3 (RTC / InSAR on-demand) — alternativa | GeoTIFF (zip) | RTC ≈ cientos de MB; InSAR burst ≈ 100s de MB (no medido) | Earthdata Login + `hyp3_sdk`; cuota Basic 8 000 créditos/mes gratis (docs HyP3); productos retenidos 14 días | Sí, S-1 cubre Bolivia (revisita 12 días con S1A+S1C; dato general, no medido) | Parcial (cuota verificada en docs; costo en créditos por job no encontrado) |
| OPERA DSWx-S1 / DIST-S1 / DISP-S1 (derivados Sentinel-1) | COG | variable | Earthdata/CMR | DSWx-S1 "casi global", DIST-S1 "casi global" (en producción 2026); **DISP-S1 listado como "North America"** en una presentación de 2024; producción OPERA interrumpida ~24-jun a ~2-jul 2026 y DSWx-S1 pausado por error S1A/S1C | Parcial (fuentes secundarias; no pude confirmar cobertura actual en Bolivia) |
| DEM (Copernicus GLO-30 / SRTM) | GeoTIFF | ~100 MB para el AOI | Abierto (AWS open data / OpenTopography) | Sí | No verificado en este turno (conocimiento general) |

**Estado de NISAR a oct-2026 (verificado en docs ASF/Earthdata):** lanzado jul-2025; muestras ene-2026; >100 000 productos BETA (>500 TB) en feb-2026 (8 adquisiciones por pista, 17-oct-2025 → 20-ene-2026, sin calibrar del todo); **release PROVISIONAL (calibrado) desde el 20-jul-2026** con adquisiciones desde el 17-jun-2026 y proceso continuo; hay un **hueco de instrumento 27-jul → 10-ago-2026**; reprocesamiento validado previsto Q4-2026. Latencia L1–L3 ≈ 36–72 h. Productos L2 (GSLC, GUNW, GCOV) públicos en ASF DAAC. HyP3 **aún no** ofrece procesamiento on-demand de NISAR (ASF "no puede comprometer fechas"); Harmony (subsetting) "en desarrollo".

**Preprocesamiento necesario y su costo**
- Descargar 2 pistas × N fechas: con GCOV a 2,1 GB, una serie de 8 fechas de una pista = ~17 GB; GSLC es 6× más pesado (evitar). **Con wifi mediocre esto es el riesgo #1.** Mitigaciones: S3 directo con lecturas parciales (`h5py`+`fsspec`/`s3fs`, rangos de bytes) desde la nube del propio ASF/OpenSARLab (requiere cuenta) o desde un VPS/Colab con buen ancho de banda, no desde el wifi del evento.
- Recortar al AOI, elegir frecuencia/polarización, convertir a dB, filtrar speckle, reproyectar (UTM 20S) y generar COG o tiles. Sin subsetting oficial, hay que escribir la lectura HDF5 (estructura `science/LSAR/GCOV/grids/frequencyA/…`). Herramienta existente: `seppo_nisar_gcov_convert` (openSEPPO) convierte GCOV a COG/GeoTIFF por lotes de URLs; el ASF "NISAR Cookbook" tiene notebooks. Costo estimado: 8–12 h-persona la primera vez para alguien sin experiencia SAR.

## 3. Stack y atajos

- **Búsqueda/descarga:** `asf_search` (Python), `earthaccess`; `hyp3_sdk` para Sentinel-1.
- **Lectura/proceso:** `h5py`, `xarray`+`rioxarray`, `rasterio`, `numpy`; `openSEPPO` (`seppo_nisar_gcov_convert`) para HDF5→COG; `polsartools` (soporta NISAR) para polarimetría; MintPy/ISCE3/ISCE+ para InSAR de series (solo si hay tiempo y datos pre-procesados; **no** para 30 h con novatos).
- **Notebooks/recursos:** ASF NISAR Cookbook (github.com/ASFOpenSARlab/NISAR_Cookbook), NISAR Science Algorithms (github.com/NISAR-Science-Algorithms), curso ISCE+ ago-2026 (github.com/isceplus/2026-isceplus), ARSET NISAR 2026 (existe versión en español), Worldview con capas GCOV.
- **Visualización web:** MapLibre GL / Leaflet + COG/PMTiles o tiles PNG pre-generados con `rio-tiler`/`titiler`. El fullstack lo hace rápido; lo difícil es el dato, no el mapa.
- **Precedentes:** no encontré un ganador de Space Apps con NISAR (reto nuevo, el satélite es de 2025). Ganadores de retos de deslizamientos/inundaciones en ediciones previas usaron optical/precipitación, no SAR (p. ej. Landslide Detection Squad, global winner local impact; no usa SAR según su reseña). ASF y NASA publican visores/tutoriales reutilizables (Worldview, ASF Vertex), pero ninguno es una app lista para forkear. Nada verificado como "reutilizable tal cual".

## 4. Conocimiento de dominio requerido

Imprescindible para no hacer el ridículo: qué mide L-band (λ≈24 cm: penetra vegetación, sensible a biomasa/humedad/estructura); backscatter en dB y polarizaciones HH/HV/VV; speckle; geometría de visión lateral (layover/shadow/foreshortening — **crítico en el Tunari**, pendientes fuertes producen zonas ciegas); diferencia entre ascendente/descendente; qué es coherencia/interferograma (InSAR) y por qué las fases desenvueltas fallan en terreno vegetado o con grandes cambios; ionosfera y que los datos son PROVISIONAL (calibración validada solo en sitios limitados, mejor en latitudes bajas). Curva de aprendizaje estimada: 8–15 h de lectura/práctica para alguien capaz para entender GCOV+ratio de dos fechas con criterio; InSAR de verdad: días a semanas. El texto del reto sugiere interpretar "pérdida de humedales, fuego, agricultura": interpretar un cambio de backscatter sin cuidado produce falsas conclusiones (humedad del suelo vs. vegetación vs. rugosidad). Los jueces de NASA/ISRO sí detectarán eso.

## 5. Riesgos

| Riesgo | Prob. | Impacto |
|---|---|---|
| Descarga de GCOV (2,1 GB/escena) / GSLC (13 GB) con wifi del evento y reglas que impiden pre-trabajar | **Alta** | Crítico |
| Formato HDF5 NISAR sin subsetting oficial: la lectura/geocodificación consume horas con errores crípticos | **Alta** | Alto |
| Interpretación física errónea del cambio (falsa detección), terreno montañoso (layover/shadow) | Alta | Alto (validez) |
| Datos PROVISIONAL con "known issues" y hueco 27-jul→10-ago; serie corta (desde 17-jun-2026 solo ~5 meses; archivo previo se libera "en los próximos meses") | Media | Medio |
| Sin evento de cambio claro y validable en el AOI en la ventana disponible (BETA nov-2025→ene-2026 y PROVISIONAL jun→oct-2026; época seca→lluviosa) | Media | Alto |
| Challenge statement del 28-oct cambia o añade requisitos | Media | Medio |
| Datos locales GAMC (60 incidentes, torrenteras, SENAMHI) no publicados / sin acceso | Alta | Alto si se elige el enfoque local |
| Cuenta Earthdata/ASF o cuota (HyP3) sin configurar el día del evento | Media | Medio (mitigable: crearla ya, es registrarse, no trabajar el reto) |
| Fullstack único cuello de botella (ver sección 6) | Alta | Alto |

## 6. Estimación de esfuerzo del MVP

MVP: cambio de backscatter entre fechas de GCOV sobre el valle/Tunari + app web interactiva + narrativa.

| Tarea | h-persona | Quién |
|---|---|---|
| Cuenta EDL, `asf_search`, localizar frames/fechas, descargar/recortar GCOV al AOI | 4 | Fullstack |
| Lectura HDF5 → dB → COG/GeoTIFF (UTM 20S), filtrado speckle | 8 | Fullstack |
| Cálculo de cambio (ratio/diferencia, umbrales), selección de pares, sanity-check con browse/Sentinel-2 | 8 | Fullstack (con lectura guiada de ARSET/Cookbook por otro) |
| Tiles + app web (MapLibre, slider temporal, leyenda, capas) | 10 | Fullstack |
| Investigación de contexto físico y "qué significa" (textos, glosario, evento caso: Taquiña/torrenteras como contexto) | 6 | Persona 2 |
| Diseño UI/UX, identidad, gráficos explicativos | 8 | Persona 3 |
| QA, deploy (Vercel/GitHub Pages), README, video 30 s, pitch | 10 | Personas 2+3 |
| Contingencia (HDF5/descargas/red) | 10 | Fullstack |
| **Total** | **≈64 h-persona** | |

**¿Cabe en 30 h con 3 personas? NO sin recortes / JUSTO con recortes.** La suma total (64 h) cabe en 90 h-persona brutas, pero el **camino crítico recae en el fullstack: ≈40 h** (datos 4+8+8+10+contingencia) frente a 30 h de reloj. Los otros 2 no pueden hacer el procesamiento SAR. Recortes necesarios: (1) solo **una pista y 3–5 fechas**; (2) cambio simple por ratio de dos fechas, sin InSAR; (3) sin enfoque GAMC (solo narrativa); (4) apoyarse en los PNG de browse de ASF para una versión de respaldo ("previsualización") si falla la lectura HDF5; (5) preparar el pipeline *después* del 28-oct y *solo si* la regla de "no empezar antes" lo permite (preguntar a la lead local). Si se hace así: justo.

## 7. Puntajes de dificultad (1 = fácil, 5 = muy difícil)

- Esfuerzo/tiempo MVP: **4** — 64 h-persona y ~40 h de camino crítico en una sola persona.
- Acceso y manejo de datos: **5** — HDF5 de 2–13 GB por escena, sin subsetting oficial, EDL, wifi malo, regla de no pre-trabajar.
- Complejidad técnica: **4** — leer/geocodificar HDF5 NISAR, speckle, terreno montañoso; mapa web en sí es fácil.
- Conocimiento de dominio: **4** — física del radar L-band y artefactos geométricos; la interpretación errónea se nota ante jueces.
- Riesgo/incertidumbre: **4** — producto nuevo (PROVISIONAL), serie corta, challenge statement aún no publicado, enfoque local sin datos.
- Encaje con el perfil del equipo (1 = encaja perfecto): **3** — la parte web encaja con el fullstack; la parte SAR no tiene dueño y los otros 2 no pueden cubrirla.

## 8. Potencial competitivo (1–5)

Diferenciación alta si funciona: NISAR es la misión estrella del 2026 y pocos equipos lograrán usar datos reales (la barrera de entrada filtra competidores), y "ver a través de las nubes/en época de lluvias" es un buen gancho de demo. El ángulo local es real y conmovedor (mazamorras de Tiquipaya del 6-feb-2018: 5 fallecidos, 730 desplazados, 46 viviendas destruidas, torrentera Taquiña; inundaciones en Albarrancho y deslizamientos en piedemonte del Tunari), pero **no se puede validar con NISAR** (el evento 2018 es anterior al satélite; los incidentes del GAMC no están publicados) y L-band en laderas con layover es difícil. El riesgo es que la demo muestre un mapa de ratio ruidoso con interpretación débil. Potencial real depende de ejecutar bien un caso pequeño y honesto. **Potencial: 3/5** (alto techo, probabilidad baja de alcanzarlo con este equipo).

## 9. Veredicto en 3 líneas

1. Reto técnicamente legítimo y con datos NISAR reales sobre Cochabamba (verificado: 2 pistas, ~20 fechas), pero las escenas pesan 2–13 GB y el wifi/regla de "no empezar antes" castigan.
2. El fullstack sería cuello de botella (~40 h de camino crítico) y falta dominio SAR; solo es viable como MVP muy recortado (ratio de 2–4 fechas, sin InSAR, sin enfoque GAMC).
3. Dificultad global alta; elegirlo solo si el equipo quiere apostar por el "wow" SAR y acepta riesgo alto de entregar algo mediocre.

## Fuentes

- https://www.spaceappschallenge.org/2026/challenges/dancing-with-the-sars/ (resumen; recursos vacíos al 2026-10-08)
- https://www.spaceappschallenge.org/resources/participant-faqs/ (calendario, regla de no empezar antes, challenge statements 28-oct)
- https://nisar-docs.asf.alaska.edu/availability-overview/
- https://nisar-docs.asf.alaska.edu/products-overview/
- https://nisar-docs.asf.alaska.edu/gcov
- https://nisar-docs.asf.alaska.edu/tools-services-overview
- https://nisar-docs.asf.alaska.edu/python-tutorials/
- https://asf.alaska.edu/notices/nisar-l-band-data-now-publicly-available/
- https://www.earthdata.nasa.gov/data/alerts-outages/nisar-l-band-data-now-publicly-available
- https://www.earthdata.nasa.gov/news/nisar-mission-team-releases-over-100k-new-data-products
- https://api.daac.asf.alaska.edu/services/search/param?dataset=NISAR&processingLevel=GCOV&intersectsWith=POINT(-66.15%20-17.39) (consulta propia; también GSLC y GUNW; HEAD de descarga para tamaños)
- https://hyp3-docs.asf.alaska.edu/ y https://hyp3-docs.asf.alaska.edu/using (cuota 8 000 créditos/mes)
- https://forum.earthdata.nasa.gov/viewtopic.php?p=25389 (HyP3 y NISAR)
- https://openseppo.readthedocs.io/en/latest/gcov_processing_overview/
- https://asfopensarlab.github.io/NISAR_Cookbook/ ; https://github.com/isceplus/2026-isceplus
- https://earthdata.nasa.gov/about/nasa-support-snwg/solutions/opera-near-global-surface-dist ; https://www.earthdata.nasa.gov/data/alerts-outages/planned-unavailability-opera-rtc-s1-cslc-s1-products
- https://www.lostiempos.com/node/408616 (Tiquipaya 2018) ; https://archive.gaiaresources.com.au/landslide-detection-squad-wins-nasa-space-apps-challenge/index.html
