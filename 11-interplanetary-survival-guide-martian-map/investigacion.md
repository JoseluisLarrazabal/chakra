# Investigación de viabilidad — Interplanetary Survival Guide: Martian Map

> Nivel declarado en la página oficial: Intermediate. Etiquetas: Human Exploration, Mars, Planets & Moons, Software, Space Exploration. La pestaña "Resources" está **vacía** en la página oficial.

## 1. Qué hay que entregar realmente
**Texto del reto (parafraseado):** los primeros astronautas en Marte querrán el mejor mapa posible, con detalle de rutas y destinos, condiciones actuales y datos para completar su misión con rapidez y seguridad. Crear una **vista en capas integrada** de un lugar o ruta de Marte que combine datos de **varias misiones NASA** y ayude a planear y ejecutar un "Marswalk" mientras se hace ciencia.

**MVP defendible en 30 h:** web app con mapa de **un** sitio (p. ej. cráter Jezero / zona de Perseverance, o un candidato de aterrizaje humano) con 4–6 capas conmutables: base MOLA sombreado / CTX o HiRISE (tiles Mars Trek), pendiente derivada del DEM, termal/inercia térmica (THEMIS/TES), mineralogía (CRISM/overlays vectoriales de Trek); herramienta de **ruta A→B** con costo por pendiente (A* sobre DEM) y perfil de elevación; panel de "condiciones" con datos de MEDA (temperatura, presión, UV/polvo) como series de tiempo para el sitio; y puntos de interés científico. Un "guion de misión" (tiempo, distancia, riesgo) para la demo.

**Versión ideal:** DEM de HiRISE de 1–2 m, ruta con restricciones (pendiente máxima para EVA, sombra/térmica, rocas), cálculo de exposición a radiación/UV, 3D (Cesium/three.js), actualizaciones del clima en tiempo casi real, exportar la ruta.

**Qué esperan ver los jueces (inferencia):** integración real de **múltiples** misiones (no solo imágenes bonitas), utilidad para un astronauta (decisión de ruta), UX clara, datos creíbles y citados.

## 2. Datos
| Dataset | Formato | Tamaño aprox. | Acceso | Cobertura Cochabamba | Verificado? |
|---|---|---|---|---|---|
| Mars Trek (NASA JPL): tiles WMTS de MOLA, Viking MDIM, THEMIS, TES, CTX/HiRISE locales, CRISM indicadores, geología, bookmarks "The Martian Path", etc. (2038 ítems en su índice) | WMTS REST PNG/JPG; GetCapabilities XML | tiles de ~70 KB; capas bajo demanda | Sin clave. URL: `trek.nasa.gov/tiles/Mars/EQ/<capa>/1.0.0/{Style}/{TileMatrixSet}/{TileMatrix}/{TileRow}/{TileCol}.jpg` | N/A (Marte) | **Sí**: GetCapabilities y un tile MOLA ClrShade devolvieron 200 (74 298 B); API de búsqueda `trek.nasa.gov/mars/TrekServices/ws/index/eq/searchItems` también responde |
| Capas confirmadas en el índice de Mars Trek | — | — | — | — | Sí (listado): MOLA ClrShade 463 m, Viking MDIM 232 m, THEMIS día/noche IR 100 m, TES albedo/inercia térmica/minerales, CRISM indicadores, mosaicos CTX regionales, mezcla MOLA-HRSC 200 m, DEM de InSight, rugosidad MOLA. Nombres como `Mars_MO_THEMIS-IRday_mosaic_global_100m_v12` y `Mars_MRO_CTX_Mosaic_Global_5m` **dieron 404** en Trek (no existen con ese nombre) |
| MOLA DEM global 463 m | GeoTIFF | 2.13 GB | USGS Astropedia, sin login | N/A | Sí (HEAD) |
| THEMIS IR día global 100 m | GeoTIFF | 22.8 GB | USGS Astropedia | N/A | Sí (HEAD) — **no descargable en el evento** |
| HiRISE DTM / RDR (por sitio) | IMG/JP2 | desde cientos MB a varios GB por producto | PDS / HiRISE | N/A | No verificado (la URL PDS probada dio 404) |
| CTX mosaicos / CRISM | varios | CTX global es enorme (cientos de GB, no verificado) | PDS / USGS / Murray Lab | N/A | No verificado |
| MEDA (Perseverance): presión, temperaturas, viento, humedad, radiación UV y polvo (RDS) | tablas PDS (CSV con etiquetas) | no verificado; grande si se baja todo | PDS Atmospheres Node (NMSU) | N/A | Parcial: páginas confirman inicio 19-feb-2021 "ongoing"; formato/tamaño **no verificado** |
| Radiación a superficie (RAD de Curiosity, MSL) | PDS | no verificado | PDS | N/A | No verificado |

**Preprocesamiento y costo:** (1) Capas visuales: **cero** preprocesamiento (WMTS directo en Leaflet/OpenLayers/MapLibre) — 1–2 h. (2) Pendiente/ruta: descargar un recorte de MOLA o DEM de CTX/HiRISE del sitio, calcular pendiente con `gdal_dem`/`richdem`, y construir un grafo de costo — 6–8 h. Nota: MOLA a 463 m es demasiado grueso para rutas de EVA (un Marswalk son kilómetros); un DEM de HiRISE/CTX del sitio es lo realista, y descargarlo/reproyectarlo puede costar 3–5 h. (3) MEDA: bajar unos pocos meses de datos de 1–2 instrumentos, parsear y graficar — 4–6 h (el formato es el riesgo).

## 3. Stack y atajos
- Mapa: Leaflet / OpenLayers / MapLibre GL con capas WMTS de Mars Trek. Trek tiene proyecciones equirrectangular y polares. Cesium soporta globos personalizados y tiene soporte para tiles WMTS, pero convertir Marte a globo 3D en 30 h es un gasto (no verificado).
- Pendiente + ruta: `rasterio` + `numpy`/`scikit-image` `route_through_array` (Dijkstra/A* sobre matriz de costo) o `pathfinding`/`networkx`; en JS, A* sobre una matriz de pendiente precalculada en el cliente (rápido, sin backend).
- Perfiles de elevación: muestreo del DEM a lo largo de la ruta (Python) o `geotiff.js` en el navegador.
- Series MEDA: pandas + gráficos (Plotly/Observable).
- Precedentes y reutilizables: Mars Trek (portal de NASA con herramientas de medición, perfil y bookmark "The Martian Path"; sirve de referencia de UX y de fuente de tiles); JMARS (herramienta ASU, referencia). No encontré repos de Space Apps anteriores comparables que pudiera reusar (no verificado).

## 4. Conocimiento de dominio requerido
Imprescindible: (1) sistemas de referencia de Marte y proyecciones (equirrectangular vs polar; lat/lon marciana, MOLA datum), (2) resolución de cada instrumento (MOLA ~463 m global, THEMIS 100 m, CTX ~5–6 m, HiRISE ~0.3 m en parches pequeños) y qué se puede inferir en cada escala, (3) qué hace peligrosa una ruta humana: pendiente (límites típicos de EVA: pocos grados, a justificar con fuente), rocas, polvo, temperatura nocturna, radiación y UV, (4) qué mide MEDA y qué no (es un solo sitio; no sirve para otro lugar de Marte). Lo que mate la credibilidad es presentar los datos de MEDA como válidos de forma global, o usar la pendiente de MOLA para planear metros de EVA. Curva de aprendizaje: 5–8 h; el fullstack puede absorberlo porque la parte difícil del dominio es acotable (un sitio, tres capas, un modelo de costo simple).

## 5. Riesgos
- Calidad/latencia de Mars Trek en el evento (wifi, caídas del servicio): **media**, impacto alto → cachear tiles del sitio localmente (zoom limitado) y tener una captura de respaldo.
- Resolución insuficiente del DEM para rutas: **alta**, impacto medio → usar DEM CTX/HiRISE del sitio, o declararlo explícitamente como "ruta de planificación regional".
- Parsear MEDA (formatos PDS, calibración): **media**, impacto medio → recortar a 1–2 variables; si falla, usar series ya publicadas.
- Integración de varias misiones sin coherencia (datums distintos, desalineación): **media**, impacto medio.
- Muy visual pero "superficial" (puro mosaico de capas): **media**, impacto alto → asegurar la ruta y los indicadores derivados.
- Saturación: reto con alto atractivo visual; muchos equipos lo elegirán: **media**.
- Pre-descargas gigantes (THEMIS 22.8 GB): **baja** si se evitan.

## 6. Estimación de esfuerzo del MVP
| Tarea | Horas-persona | Quién |
|---|---|---|
| Elegir sitio y catálogo de capas (Trek GetCapabilities, nombres reales) | 3 | Fullstack + Otro 1 |
| Mapa base con capas WMTS conmutables, opacidad, leyendas | 6 | Fullstack |
| Descarga y preparación de DEM del sitio (recorte, reproyección) | 4 | Fullstack |
| Pendiente + costo + A* (ruta A→B) + perfil de elevación | 10 | Fullstack |
| Ingesta MEDA (1–2 variables) + gráficos "condiciones" | 6 | Fullstack / Otro 2 |
| Panel de riesgos y recomendaciones de EVA (reglas con fuentes) | 4 | Otro 1 |
| UI/UX, diseño de la guía (estilo "supervivencia") | 8 | Otro 2 (+ Fullstack) |
| Contenido: puntos de interés, ciencia a lo largo de la ruta, textos | 5 | Otro 1 |
| QA, pruebas, respaldo offline de tiles | 4 | Otro 1 |
| Pitch, guion, video | 8 | Otro 1 + Otro 2 |
| Integración y despliegue | 3 | Fullstack |
| **Total** | **≈61 h-persona** (fullstack ≈32) | |

**¿Cabe en 30 h con 3 personas?** **Sí.** Es el más repartible: UI/diseño y contenido son hacer-por-otros. Recortes si falla: sin MEDA real (solo texto/valores citados), ruta con DEM de MOLA/CTX con aviso, sin 3D.

## 7. Puntajes de dificultad (1 = fácil, 5 = muy difícil)
- Esfuerzo/tiempo MVP: **3** — ~61 h-persona, repartibles.
- Acceso y manejo de datos: **2** — Trek sin clave y verificado; DEM del sitio y MEDA son lo incómodo.
- Complejidad técnica: **3** — mapa multicapa es fácil; ruta sobre pendiente y MEDA agregan trabajo.
- Conocimiento de dominio: **3** — resoluciones, proyecciones y criterios de EVA.
- Riesgo/incertidumbre: **2** — poca incertidumbre técnica; el riesgo es de nivel de acabado y saturación.
- Encaje con el perfil del equipo (1 = encaja perfecto): **2** — fullstack/mapas/UX; los otros dos aportan diseño y contenido.

## 8. Potencial competitivo (1–5)
Muy bien visualizable y con narrativa clara ("guía de supervivencia"); el factor wow en la demo es alto si la ruta, el perfil y las condiciones se mueven en vivo sobre HiRISE/CTX. Diferenciador: combinar más misiones de las evidentes y dar una recomendación operativa (ruta + horario EVA según temperatura/UV de MEDA). **Ángulo local en Cochabamba/Bolivia: no hay uno directo en datos**; solo narrativa (Uyuni/Licancabur como análogo, que cubre el reto 10, no este). Riesgo: es un reto de alto atractivo, así que habrá competencia que pueda lucir igual de bien visualmente. **Potencial: 3/5** (4 si la ruta con DEM de alta resolución funciona en vivo).

## 9. Veredicto en 3 líneas
El más ejecutable de los tres: capas visuales gratis por WMTS de Mars Trek (verificado) y el peso del trabajo es ruta/pendiente y MEDA. Cabe en 30 h con reparto claro; el riesgo principal es depender de Mars Trek en vivo y de DEM de resolución insuficiente. Alta competencia por ser atractivo visualmente.

## Fuentes
- https://www.spaceappschallenge.org/2026/challenges/interplanetary-survival-guide-martian-map/ (texto extraído; Resources vacío)
- https://trek.nasa.gov/tiles/Mars/EQ/Mars_MGS_MOLA_ClrShade_merge_global_463m/1.0.0/WMTSCapabilities.xml (verificado)
- https://trek.nasa.gov/tiles/apidoc/trekAPI.html?mars
- https://trek.nasa.gov/mars/TrekServices/ws/index/eq/searchItems (índice de 2038 ítems)
- https://api.nasa.gov/mars-wmts/catalog (página citada por búsqueda; su fetch hizo timeout)
- https://planetarymaps.usgs.gov/mosaic/ (HEAD de MOLA DEM y THEMIS)
- https://atmos.nmsu.edu/data_and_services/atmospheres_data/PERSEVERANCE/meda.html (MEDA, PDS Atmospheres)
- https://planete-mars.com/cartographie-mars-trek ; https://jmars.asu.edu/
