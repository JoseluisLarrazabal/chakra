# Investigación de viabilidad — CLPS Lunar Mission Browser

> Nivel declarado en la página oficial: Intermediate / Advanced. Etiquetas: Human Exploration, Moon, Software, Space Exploration. La pestaña "Resources" de la página oficial está **vacía** (campo `resourcesTabContent` = ""), así que NASA no entrega datasets ni herramientas concretas: hay que elegir las fuentes uno mismo.

## 1. Qué hay que entregar realmente
**Texto del reto (parafraseado):** las misiones al polo sur lunar tienen restricciones extremas de iluminación y comunicación. Existen herramientas para calcular posiciones del Sol y la Tierra en un sitio candidato, pero sus interfaces son complicadas. Hay que crear una herramienta/app intuitiva donde planificadores, educadores y público **comparen sitios de aterrizaje y fechas** rápidamente, **visualizando Sol y Tierra respecto al horizonte** para evaluar **potencial de generación de energía** y **ventanas de comunicación directa con la Tierra (DTE)**.

**MVP defendible en 30 h:**
- Web app (SPA) con 6–10 sitios precargados (Artemis III regiones candidatas + sitios CLPS polares/ecuatoriales).
- Selector de sitio(s) y rango de fechas; gráfico de elevación Sol y Tierra vs. tiempo para cada sitio (con línea del horizonte), y vista polar tipo "cielo" (azimut/elevación) con la trayectoria.
- Barras/timeline por sitio: % de tiempo con Sol sobre horizonte y % con Tierra visible (ventanas DTE), comparación lado a lado.
- Horizonte plano (0°) o horizonte simple precalculado por sitio.

**Versión ideal:** horizonte real calculado desde DEM LOLA (enmascaramiento por relieve; es lo que realmente decide la iluminación en el polo), disco solar con penumbra, rango 2026–2035, mapa polar con la ilumina­ción global, exportación CSV/PDF, soporte de sitios arbitrarios clicando en el mapa, estimación de energía (kWh) para un lander tipo.

**Qué esperan ver los jueces (inferencia, no verificado):** que la herramienta realmente responda "¿cuántas horas de Sol/Tierra tengo en el sitio X el mes Y?" con números creíbles, comparación rápida entre sitios, UX clara para no expertos, y que se note correctitud científica (los jueces incluyen gente de NASA/agencias). Un horizonte plano en el polo sur es la crítica obvia: ahí el Sol roza el horizonte (elevación máx. ~1.5° sobre un horizonte ideal) y un montículo de 1 km lo oculta.

## 2. Datos
| Dataset | Formato | Tamaño aprox. | Acceso | Cobertura Cochabamba | Verificado? |
|---|---|---|---|---|---|
| JPL Horizons API, observador topocéntrico lunar (`CENTER='coord@301'`, `SITE_COORD='lon,lat,alt_km'`, `COMMAND='10'` Sol / `'399'` Tierra, `QUANTITIES='4'` = azimut/elevación) | texto/JSON | KB por consulta | HTTP GET sin clave: `https://ssd.jpl.nasa.gov/api/horizons.api` | N/A (Luna) | **Sí**: probé la consulta para lat -89.5°, dio azimut/elevación de la Tierra (4.06°, -5.75° el 2027-03-01 00:00 UT) y del Sol con fuente DE441 y frame MEAN_ME |
| Kernels NAIF para SPICE local: `de440s.bsp` | SPK binario | 32.7 MB | Descarga pública naif.jpl.nasa.gov | N/A | Sí (HEAD: 32 726 016 B) |
| `moon_pa_de440_200625.bpc` (orientación Luna) + `moon_de440_250416.tf` (frames MOON_ME/MOON_PA) + `pck00011.tpc` | BPC/TF/TPC | 12.9 MB + 19 KB + 131 KB | Pública NAIF | N/A | Sí (HEAD) |
| LOLA DEM polar sur `ldem_80s_20m.img` (+ `ldem_80s_80m` 115 MB) | PDS IMG + LBL (raster 16 bit) | **1.85 GB** (20 m); 462 MB (40 m); 115 MB (80 m) | PDS Geosciences, descarga HTTP | N/A | Sí (listado del directorio) |
| LOLA `ldem_85s_10m.img` / `_20m` / `_40m` | PDS IMG | 1.84 GB / 460 MB / 115 MB | PDS Geosciences | N/A | Sí (listado) |
| Mapas de iluminación LOLA (promedio, PGDA GSFC) y videos SVS de iluminación polar 2023–2030 | GeoTIFF/video | no verificado | pgda.gsfc.nasa.gov/products/69, svs.gsfc.nasa.gov/4930, /5027 | N/A | Páginas existen (búsqueda); tamaños no verificados |
| Lista de sitios CLPS / Artemis III | texto | KB | Páginas NASA, Wikipedia | N/A | Parcial (ver abajo) |
| Tiles Moon Trek (LOLA shade, mosaicos) para mapa base | WMTS PNG/JPG | bajo demanda | `trek.nasa.gov/tiles/...` sin clave | N/A | Mars Trek verificado con un tile 200; Moon Trek por analogía (no verificado) |

**Sitios (coordenadas hay que verificarlas una por una, no las he fijado):**
- Artemis III, actualización oct 2024: 9 regiones candidatas (Peak near Cabeus B, Haworth, Malapert Massif, Mons Mouton Plateau, Mons Mouton, Nobile Rim 1, Nobile Rim 2, de Gerlache Rim 2, Slater Plain); cada región ~15×15 km, sitio de aterrizaje ~100 m de radio (fuente: NASA/UPI). El estado actual de Artemis III en oct 2026 **no verificado**.
- CLPS: la fuente disponible tiene datos contradictorios y las fechas cambian. Bien establecido: IM-1 (Odysseus, Malapert A, 2024), Blue Ghost 1 (Mare Crisium, 2025), Griffin-1 de Astrobotic (región Nobile/Mons Mouton, polo sur, lanzamiento previsto nov 2026 según Wikipedia, no confirmado), Blue Ghost 2 (cara oculta, 2026 según página NASA), Blue Ghost 3 (Gruithuisen Domes, 2028), IM-3 (Reiner Gamma, no verificado). **Riesgo: la lista oficial cambia semanalmente; precargar un JSON propio con "fuente y fecha de consulta".**

**Preprocesamiento y costo:**
- Opción A (barata, recomendada): solo Horizons API, cache en JSON precalculado por sitio antes del evento (llamadas offline-friendly, KB). Costo: 3–4 h.
- Opción B (mejor): `spiceypy` o `astropy`/`skyfield` local con los 4 kernels (~46 MB) para calcular a demanda y por lote en el navegador/servidor. Skyfield no soporta nativamente frames lunares body-fixed de alta precisión de forma trivial; SPICE sí (frames MOON_ME / MOON_PA). **spiceypy es la opción correcta; hay que aprender SPICE** (kernels, `spkcpo`/`spkpos` con observador en superficie, `reclat`, `recrad`). (No verificado en ejecución por mí; Horizons sí.)
- Horizonte desde LOLA: recortar un sub-ráster del `ldem_85s_20m` (~460 MB) o 80S_80M (115 MB) alrededor de cada sitio y trazar rayos radiales (azimut 0–360° cada 1–2°, hasta ~50–100 km) para obtener elevación máxima del terreno por azimut. Costo: 8–12 h incluyendo georreferenciación polar estereográfica (el dato LOLA polar usa proyección polar estereográfica; hay que leer el .LBL). Descargar 0.5–2 GB: **hacerlo antes del evento**.

## 3. Stack y atajos
- Frontend: React/Svelte + D3 o Plotly para elevación vs tiempo y diagrama polar (skyplot); MapLibre/Leaflet con tiles Moon Trek polar (proyección estereográfica) o una imagen estática del polo con marcadores.
- Efemérides: `spiceypy` (Python) en un backend FastAPI o script que precalcula JSON; alternativa 100 % web: llamadas a Horizons desde un proxy propio (CORS no verificado → mejor proxy/precálculo).
- Horizonte: `rasterio` + `numpy` (rayos), o GDAL `gdal_viewshed` / `richdem`. Alternativa liviana: evitar el DEM y mostrar "horizonte plano + banda de incertidumbre" (honesto pero débil).
- Atajos/precedentes: NASA SVS "Illumination at the Moon's South Pole" (4930, 5027) como validación visual; ACT QuickMap (LROC QuickMap) como referencia de UX (comercial, no reusable); Moon Trek tiene el catálogo de capas y herramientas (reusar tiles). No encontré un repo open-source de "Sun/Earth visibility por sitio lunar" reutilizable; **no verificado que no exista** (buscar "lunar illumination" en GitHub el día previo).
- Mi búsqueda de ganadores de Space Apps con reto similar no dio resultados concretos (no verificado).

## 4. Conocimiento de dominio requerido
Imprescindible: (1) marcos de referencia lunares (Mean Earth/ME vs Principal Axis/PA; diferencia de decenas de metros a km), (2) libración: la Tierra oscila ±~7° en latitud y ±~8° en longitud, y en el polo sur está cerca del horizonte (elevación Tierra de unos pocos grados, subiendo y bajando; por eso DTE depende de la libración y del horizonte local), (3) el Sol en el polo sur casi nunca supera ~1.5° de elevación, ciclo ~29.5 d, "picos de luz casi eterna" por crestas elevadas (la altura sobre el terreno importa: un mástil de 10 m cambia horas de luz), (4) elevación mínima útil de antena DTE (suposición explícita), (5) tiempo (UTC vs TDB). Curva de aprendizaje: 6–10 h para el fullstack para cuadrar SPICE/frames; la parte "DEM→horizonte" 4–6 h extra. Errores comunes que dejan en ridículo: usar un horizonte plano sin decirlo, confundir lat/lon planetográfica y planetocéntrica (en la Luna son casi idénticas, esfera), no distinguir la elevación del centro del disco solar de la del limbo.

## 5. Riesgos
- Horizonte/DEM mal georreferenciado o con lentitud (polar estereográfica): **media**, impacto alto → mitigar con 80S_80M y validar contra SVS.
- Wifi: descargar LOLA/kernels en el evento: **alta** si no se pre-descarga, impacto alto → pre-descargar (1–2 GB).
- Dependencia de Horizons en vivo en la demo: **media**, impacto medio → precalcular y cachear.
- Lista de misiones/sitios desactualizada o con coordenadas erróneas: **alta**, impacto medio → marcar "fecha de fuente", usar solo sitios con fuente.
- Curva de aprendizaje de SPICE: **media**, impacto medio.
- Diferenciación: muchos equipos podrían elegir este reto por ser "software puro": **media**.
- Resultado no validado físicamente: **media**, impacto alto → validar un caso contra NASA SVS o Horizons.

## 6. Estimación de esfuerzo del MVP
| Tarea | Horas-persona | Quién |
|---|---|---|
| Fijar lista de sitios + coordenadas con fuentes (JSON) | 3 | Otro 1 (con revisión) |
| Pipeline efemérides (Horizons o SPICE) → JSON por sitio y fechas | 6 | Fullstack |
| Validación contra Horizons/SVS (1–2 casos) | 2 | Fullstack |
| Cálculo de métricas (% Sol, % Tierra, ventanas DTE, ciclo de oscuridad más largo) | 4 | Fullstack |
| Horizonte desde LOLA (recorte, rayos, caché) | 10 | Fullstack |
| UI: selector sitios/fechas, gráficos elevación, skyplot polar | 14 | Fullstack (+ Otro 2 en CSS/diseño) |
| Vista comparación lado a lado + mapa polar | 6 | Fullstack / Otro 2 |
| Contenido, textos explicativos, glosario para público | 4 | Otro 1 |
| Diseño visual/branding, assets del demo | 4 | Otro 2 |
| QA, datos de prueba, revisión de números | 4 | Otro 1 |
| Pitch, guion, video/demo, slides | 8 | Otro 1 + Otro 2 |
| Integración, despliegue (Vercel/estático) | 3 | Fullstack |
| **Total** | **≈68 h-persona** (fullstack ≈45, otros ≈23) | |

**¿Cabe en 30 h con 3 personas?** **Sí, justo.** El fullstack con ~45 h de trabajo propio en 30 h reales **no cabe solo**; hay que mover ~10–12 h al resto (UI/gráficos con ayuda, JSON de sitios, pitch). Recortes: horizonte desde LOLA solo para 3–4 sitios (o precomputado antes del evento), sin penumbra, sin export, sin sitios arbitrarios. Si se elimina el DEM, baja a ~50 h y es seguro, pero pierde rigor.

## 7. Puntajes de dificultad (1 = fácil, 5 = muy difícil)
- Esfuerzo/tiempo MVP: **3** — ~68 h-persona, mayoría en un solo perfil.
- Acceso y manejo de datos: **2** — Horizons sin clave y kernels de 46 MB; solo el DEM (0.1–1.8 GB) es incómodo.
- Complejidad técnica: **3** — frames lunares y rayos sobre DEM polar no son triviales pero están acotados.
- Conocimiento de dominio: **3** — libración, frames ME/PA y DTE hay que entenderlos.
- Riesgo/incertidumbre: **2** — todo verificable con Horizons; lo incierto es el horizonte y la lista CLPS.
- Encaje con el perfil del equipo (1 = encaja perfecto): **2** — software y visualización puros; falta saber de SPICE.

## 8. Potencial competitivo (1–5)
Reto con tarea muy concreta y medible; la parte "UX intuitiva" juega a favor de un fullstack senior. Diferenciador: horizonte real con LOLA, comparación multi-sitio y explicación para público/educadores. Tiene impacto local nulo en Cochabamba (no hay ángulo real de datos), salvo narrativa educativa (observatorio/planetario local, astronomía en español: ángulo débil, no un dato). Factor wow medio: un skyplot animado Sol/Tierra rasante sobre un horizonte montañoso real impresiona, pero no hay dataset "espectacular". Riesgo de saturación: es de las tareas más abordables, muchos equipos pueden elegirlo. **Potencial: 3/5.**

## 9. Veredicto en 3 líneas
Viable en 30 h si se precalculan efemérides con Horizons/SPICE y se limita el horizonte LOLA a pocos sitios. El peor riesgo es entregar un horizonte plano que los jueces descarten, y descargar el DEM en el evento. Buen encaje con el equipo; techo competitivo moderado y sin ángulo local.

## Fuentes
- https://www.spaceappschallenge.org/2026/challenges/clps-lunar-mission-browser/ (texto extraído del HTML; Resources vacío)
- https://ssd.jpl.nasa.gov/api/horizons.api (consulta de prueba ejecutada)
- https://naif.jpl.nasa.gov/pub/naif/generic_kernels/ (HEAD de de440s.bsp, moon_pa_de440, moon_de440_250416.tf, pck00011.tpc)
- https://pds-geosciences.wustl.edu/lro/lro-l-lola-3-rdr-v1/lrolol_1xxx/data/lola_gdr/polar/img/ (listado de tamaños LDEM)
- https://pgda.gsfc.nasa.gov/products/69
- https://svs.gsfc.nasa.gov/4930/ y https://svs.gsfc.nasa.gov/5027
- https://svs.gsfc.nasa.gov/5013 (Artemis III Landing Region Candidates)
- https://www.nasa.gov/news-release/nasa-provides-update-on-artemis-iii-moon-landing-regions/
- https://www.upi.com/Science_News/2024/10/28/nasa-artemis-moon-landing-regions/5971730152372/
- https://en.wikipedia.org/wiki/Griffin_Mission_One
- https://www.nasa.gov/event/clps-flight-firefly-aerospaces-blue-ghost-mission-2/
- https://www.actgate.com/examples/lroc-quickmap
