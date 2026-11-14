# Investigación de viabilidad — Harmonization of MODIS and VIIRS Hot Spots

> Nota de método: texto oficial leído vía la API de la web de Space Apps (la página es JS); la pestaña **Resources está vacía**. El reto oficial pide una **aplicación web que armonice registros MODIS y VIIRS en un "calendario de actividad de quema"** basado en focos activos, para ver patrones históricos, condiciones inusuales y periodos críticos en un **área de interés seleccionada**. Foto del reto: CONAE (Argentina), lo que sugiere audiencia sudamericana.

## 1. Qué hay que entregar realmente
- **MVP defendible en 30 h:** web con (a) selector de área de interés (Cochabamba / Tunari / dibujar polígono), (b) serie histórica 2000–2026 **armonizada** en una unidad común (p. ej. "focos equivalentes MODIS por semana", o celdas únicas quemadas por día en una grilla común), (c) **calendario de quema** (heatmap año × semana/día-del-año), (d) detección de anomalías (Z-score contra la climatología del mismo periodo del año) con lista de "periodos críticos", (e) una explicación honesta del método de armonización y de sus límites.
- **Versión ideal:** calibración cuantitativa MODIS↔VIIRS en el periodo de solape (2012–2026) con intervalos de incertidumbre, corrección por ángulo de barrido/hora de paso, filtrado por confianza, FRP, cruce con área quemada (MCD64A1) para validar, alertas, exportación y API.
- **Enfoque local GAMC ("Armonización Satelital para Monitoreo de Incendios"):** grilla común, deduplicación, histórico limpio 2000–2026, visor con cartografía oficial GAMC (15 distritos + P.N. Tunari), calendario de recurrencia y motor Z-score para alertar cuando los focos superen el promedio histórico. **El texto local lo afirma como contexto:** "parece que los incendios aumentaron desde 2012 cuando en realidad VIIRS es más sensible". Los datos locales GAMC están "por publicar" (verificado en el sitio local); por defecto se necesitan polígonos de distritos y Tunari — alternativa: OSM/GADM y límites del PN Tunari desde fuentes abiertas (Protected Planet/SERNAP) (no verificado).
- **Qué esperan ver los jueces (inferido):** que se entienda *por qué* hay que armonizar (el salto artificial en 2012), una solución cuantitativa creíble (antes/después de armonizar, la serie deja de "saltar"), usabilidad del calendario y utilidad para gestión de emergencias.

## 2. Datos
| Dataset | Formato | Tamaño aprox. | Acceso | Cobertura Cochabamba | Verificado? |
|---|---|---|---|---|---|
| FIRMS MODIS C6.1 archivo (MCD14ML, Terra+Aqua), 1 km, desde **1-nov-2000** | CSV / SHP / JSON | Bolivia completo 2000–2025: del orden de cientos de miles a pocos millones de filas, decenas–cientos de MB (estimación, **no verificado**); recorte Cochabamba mucho menor | **Archive Download Tool** (firms.modaps.eosdis.nasa.gov/download/): login Earthdata *o* código por email; el archivo se genera **asíncronamente y llega por email** (no es descarga inmediata). Existe también un CSV anual por país (resumen) | Cobertura global; Cochabamba (~-17.4, -66.2) cubierta | Sí (página de descarga y FAQ leídas; tamaño no) |
| FIRMS VIIRS S-NPP 375 m, desde **20-ene-2012** | CSV/SHP/JSON | ~3–10× más filas que MODIS en la misma zona (estimación cualitativa, **no verificado**) | Igual que arriba | Sí | Sí (fechas); cuantía no verificada |
| FIRMS VIIRS NOAA-20 (desde 1-abr-2018) y NOAA-21 (desde 17-ene-2024), 375 m | CSV/SHP/JSON | idem | idem | Sí | Sí |
| FIRMS **Area API** (`/api/area/csv/MAP_KEY/SOURCE/west,south,east,north/DAY_RANGE[/DATE]`) | CSV | por petición | **MAP_KEY gratuito**; `DAY_RANGE` 1–5 días por petición; límite 5.000 transacciones / 10 min; fuentes `MODIS_SP`, `VIIRS_SNPP_SP`, `VIIRS_NOAA20_SP` (estándar) y `*_NRT` | Sí, por bbox | Sí (documentación leída) |
| MODIS Burned Area mensual MCD64A1 (500 m) | COG en Planetary Computer (`modis-64A1-061`, desde 2000-11-01) | recortes pequeños | Planetary Computer STAC, sin login | tile h11v10 | Sí (colección existe) |
| Cartografía GAMC (15 distritos, PN Tunari) | desconocido | desconocido | "se publicarán cuando estén disponibles" | Sí | No verificable hoy |

**Hechos de dominio verificados en la FAQ de FIRMS:** MODIS pixel ≈ 1 km, VIIRS 375 m (mejor para fuegos pequeños y de noche); VIIRS cobertura global cada ~12 h, MODIS cada 1–2 días; MODIS confianza 0–100 %, VIIRS clases low/nominal/high; NRT se reemplaza por datos estándar ~5 meses después (hay que usar los *_SP* para histórico limpio); falsos positivos conocidos (sun glint, plumas, maniobras lunares). **Suomi NPP deja de entregar datos el 2-nov-2026**, es decir, justo antes del evento: la serie VIIRS-SNPP queda cerrada en 2026 (usar NOAA-20/21 para continuidad). Terra/Aqua: se prevé cese de la toma de datos científicos en 2027 según LAADS (fuentes contradictorias, **no verificado** con FIRMS), y su deriva orbital afecta muestreo.

**Preprocesamiento y costo:** (1) pedir los archivos (ver riesgo: latencia por email) y recortar a Bolivia o Cochabamba; (2) unificar esquemas (columnas distintas MODIS/VIIRS: `confidence` numérica vs. categórica, `brightness`/`bright_ti4`, `scan`, `track`); (3) filtrar confianza y falsos positivos; (4) proyectar a grilla común (p. ej. H3 res 7–8 o grilla 1 km), contar celdas únicas por día/semana; (5) armonizar (ver §3); (6) climatología por día-del-año y Z-score. **Costo: 12–18 h-persona** si los CSV llegan a tiempo.

## 3. Stack y atajos
- Qué significa "armonizar" técnicamente (opciones, de simple a robusta):
  1. **Agregar a la resolución del sensor más grueso** (celda 1 km por día): contar "celdas con ≥1 foco" en lugar de focos crudos → elimina el sesgo de conteo por pixel y neutraliza gran parte del salto 2012. Fácil, defendible.
  2. **Deduplicar** detecciones del mismo evento visto por varios satélites/pasadas (misma celda, mismo día).
  3. **Calibración en el periodo de solape 2012–2026** (regresión o *quantile mapping* entre series MODIS y VIIRS por celda/semana; razón de sensibilidad por mes/uso de suelo) y proyectar la serie VIIRS a "equivalente MODIS" o viceversa (retroproyectar MODIS a escala VIIRS es más débil, pierde fuegos pequeños).
  4. Filtrar por confianza y usar FRP para ponderar.
  El reto no define una métrica de armonización; la opción 1+2+3 es el MVP razonable. Opción 3 requiere cuidado estadístico (cambia el estimador según sensibilidad, hora de paso, nubes).
- Python: `pandas`/`polars`, `geopandas`, `h3` (4.5.0), `shapely`; serie y anomalías: `pandas` + `scipy`/`statsmodels`; si el cómputo es chico, todo en el navegador (DuckDB-WASM o Parquet).
- Frontend: MapLibre GL + deck.gl (H3HexagonLayer), d3 para el calendario; dos pestañas (mapa, calendario) y un panel de anomalías. Hosting estático con datos Parquet/GeoJSON precalculados.
- Precedentes: FIRMS web (`firms.modaps.eosdis.nasa.gov`) tiene mapa y descargas pero **no** serie armonizada; Digital Earth Australia (hotspots) recomienda migrar a VIIRS por el retiro de MODIS (contexto de la necesidad); proyecto Space Apps 2019 "Earth Doctor" (Spot That Fire V2.0, HTML/JS + FIRMS) como referencia ligera, no armonización; existen datasets MCD64A1 para validar. No encontré un "producto armonizado MODIS-VIIRS listo" oficial de NASA para focos activos (no verificado en profundidad; existe el producto VIIRS-continuidad 375 m y MCD64A1, pero no una serie unificada de hotspots).
- Atajo: validar la armonización con **MCD64A1** (área quemada) o con eventos conocidos (agosto–octubre 2024 en Bolivia fue crisis nacional de incendios; mencionar con cautela, cifras no verificadas).

## 4. Conocimiento de dominio requerido
- Qué es un "hotspot/anomalía térmica" (no es un incendio confirmado ni área quemada; agrícolas vs. forestales), pixel footprint, ángulo de barrido (pixel crece hacia el borde de la franja), hora de paso (MODIS ~10:30/13:30, VIIRS ~13:30; diurnal bias), confianza, FRP.
- Por qué el salto 2012: no es cambio ambiental, es cambio de sensor. Y por qué armonizar ≠ "multiplicar por un factor".
- Contexto local: temporada de quemas y "chaqueos" agosto–octubre; Tunari y Cota 2750 (según el texto GAMC); quemas agrícolas e invasión de avance urbano.
- Estadística básica de anomalías (Z-score con climatología del día-del-año, estacionalidad fuerte, distribución sesgada → Z-score ingenuo falla en conteos; usar log/rank/percentiles).
- **Curva de aprendizaje:** más corta que el reto 01. 4–6 h para estar cómodo con FIRMS y sus atributos; el criterio de armonización es lo que hay que pensar con calma.

## 5. Riesgos
| Riesgo | Prob. | Impacto |
|---|---|---|
| **Latencia del Archive Download** (llega por email, tamaño no controlado) o límites de cuota; en el evento con wifi mediocre | Alta | Alto — mitigar solicitando/descargando antes (reglas: investigar/descargar datos antes no parece prohibido; la T&C 2026 no lo dice explícitamente (no verificado en FAQ)); MAP_KEY API como plan B (necesita ~5.000 llamadas/10 min y 5 días por llamada → ~1.800 llamadas por 25 años por bbox: viable pero lento) |
| La "armonización" no queda científicamente creíble (se critica el método) | Media | Alto |
| Datos GAMC (distritos, Tunari) no disponibles → usar alternativas abiertas | Media | Medio |
| Z-score produce alertas ruidosas por estacionalidad / pocos datos por celda | Media | Medio |
| Cambios de FIRMS (S-NPP termina 2-nov-2026; Terra/Aqua en retiro) afectan la narrativa de "serie 2000–2026" | Media | Bajo-medio (ofrece argumento a favor del proyecto) |
| Rendimiento web con millones de puntos | Media | Medio (mitigable con agregación H3/Parquet) |
| Sobrealcance (querer hacer ML + alertas + API) | Alta | Medio |

## 6. Estimación de esfuerzo del MVP
| Tarea | h-persona | Quién |
|---|---|---|
| Solicitar y recibir datos (Archive + MAP_KEY), limpiar esquemas, recorte | 4 | Fullstack |
| Grilla común + dedupe + conteo por celda/día | 4 | Fullstack |
| Armonización (agregación + calibración en solape) + comparación antes/después | 6 | Fullstack |
| Climatología + Z-score + lista de periodos críticos | 4 | Fullstack |
| Frontend: mapa AOI + calendario + gráficas + panel de anomalías | 12 | Fullstack (+ Persona B en UI) |
| Diseño visual, leyendas, explicación del método (para el público) | 5 | Persona B |
| Investigación de contexto (temporada quemas, Tunari, texto del pitch), validación cualitativa con eventos conocidos | 5 | Persona C |
| Pitch, demo ensayada, video | 5 | B + C |
| QA, despliegue, README | 3 | C |
| **Total** | **~48** | |

Capacidad: ~80 h-persona útiles con 3 personas; trabajo técnico ~30 h concentrado en el fullstack. **¿Cabe en 30 h? "Sí, justo/ajustado"** si los datos están en disco al inicio. Recortes: sin calibración en solape (solo agregación a celdas 1 km + dedupe), sin cartografía GAMC (usar OSM/GADM), calendario + Z-score simples, sin alertas push.

## 7. Puntajes de dificultad (1 = fácil, 5 = muy difícil)
- Esfuerzo/tiempo MVP: **3** — ~48 h-persona, bien acotado y en gran parte tablas + web.
- Acceso y manejo de datos: **3** — FIRMS es sencillo (CSV), pero el archivo histórico llega por email y los volúmenes y esquemas hay que unificar; plan B con API existe.
- Complejidad técnica: **3** — geoespacial tabular, sin teledetección de rásteres; la armonización cuantitativa es lo más delicado.
- Conocimiento de dominio: **3** — hay que entender sensores, confianza y sesgos, pero el dominio es acotado y bien documentado.
- Riesgo/incertidumbre: **3** — latencia de datos y credibilidad del método, ambos mitigables con anticipación.
- Encaje con el perfil del equipo (1 = encaja perfecto): **2** — datos tabulares + web mapa es terreno del fullstack; los otros 2 pueden aportar diseño, contexto y pitch.

## 8. Potencial competitivo (1–5)
Es el reto con **mejor ángulo local** del grupo: Bolivia tiene una fuerte problemática de incendios (la temporada de agosto–octubre y la crisis de 2024 son de conocimiento público; cifras exactas no verificadas), el PN Tunari es una amenaza concreta para Cochabamba y el GAMC explícitamente propone datos y usuarios (patrullaje, prevención). Diferenciación: pocos equipos harán una armonización seria; muchos solo graficarán puntos FIRMS. El "wow" depende de un buen calendario animado y de una comparación antes/después que haga visible que el salto 2012 desaparece. Riesgo competitivo: otros equipos del mundo también tomarán este reto (es de los más "claros"). **Potencial: 4/5.**

## 9. Veredicto en 3 líneas
Reto bien acotado y encaja con un fullstack: ~48 h-persona, cabe en 30 h con 3 personas si los CSV de FIRMS se solicitan antes y se recorta la calibración fina. Ángulo local fuerte y defendible (Tunari, quemas agosto–octubre, GAMC).
Riesgo principal: latencia/volumen del Archive Download de FIRMS (llega por email) y credibilidad científica del método de armonización.

## Fuentes
- https://www.spaceappschallenge.org/2026/challenges/harmonization-of-modis-and-viirs-hot-spots/ (contenido vía https://api.spaceappschallenge.org/graphql)
- https://firms.modaps.eosdis.nasa.gov/download/ (archivo, fechas de inicio por sensor, formatos, email)
- https://firms.modaps.eosdis.nasa.gov/api/area/ (API, MAP_KEY, límites, fuentes)
- https://www.earthdata.nasa.gov/data/tools/firms y https://www.earthdata.nasa.gov/data/tools/firms/faq (resoluciones, confianza, falsos positivos, fin de S-NPP el 2-nov-2026)
- https://ladsweb.modaps.eosdis.nasa.gov/learn/modis-to-viirs-transition/ y https://www.earthdata.nasa.gov/data/alerts-outages/transition-from-modis-viirs (retiro de Terra/Aqua, fechas contradictorias)
- https://planetarycomputer.microsoft.com/api/stac/v1/collections/modis-64A1-061 (área quemada)
- https://2019.spaceappschallenge.org/challenges/living-our-world/spot-fire-v20/teams/earth-doctor (precedente Space Apps)
- Sitio local del evento Cochabamba (enfoques locales y datos GAMC por publicar)
