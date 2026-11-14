# Investigación de viabilidad — Be An Earth System Trend Detective!

> Nota de método: el texto oficial del reto (leído vía la API de la web de Space Apps, porque la página es JS) es de un solo párrafo y la pestaña **Resources está vacía** (`resourcesTabContent` = ""). No hay datasets "oficiales" asignados: el equipo elige variable, región y método. Eso es libertad, pero también significa que nadie te da el dataset ni el criterio de éxito.

## 1. Qué hay que entregar realmente
**Texto oficial:** encontrar variables medidas por misiones/modelos NASA, visualizar cómo cambian en el tiempo y determinar **qué** cambia, **dónde**, **cuánto** y si el cambio es **"significativo"** (término estadístico).

- **MVP defendible en 30 h:** una app web (mapa + series de tiempo) para 1–2 variables (p. ej. LST día/noche y NDVI) en una región acotada, con: tendencia por píxel o por zona (pendiente de Sen), test de significancia (Mann-Kendall, p<0.05), mapa de "dónde sube/baja y dónde no es significativo", y un relato claro ("qué, dónde, cuánto, significancia").
- **Versión ideal:** varias variables acopladas (LST + NDVI + lluvia + cobertura), corrección por estacionalidad y autocorrelación, comparación entre zonas con tendencias opuestas (el reto lo menciona explícitamente), explicación causal prudente, exportación reproducible.
- **Enfoque local 1 (Microclimas Urbanos con IA, GAMC):** pide **ML/DL que fusione satélite con la "verdad de terreno" de la Red MÓNICA**, calibrar/interpolar para los **15 distritos**, evolución temporal y significancia p<0.05. **Problema:** la sección "Datos locales" del sitio local dice que los datos *"se publicarán cuando estén disponibles"* (verificado en la web del evento local). La Red MÓNICA es, según prensa, una red de **calidad del aire** (no pude confirmar cuántas estaciones ni si miden temperatura) (no verificado). Sin esos datos, el "modelo de fusión con verdad de terreno" no se puede hacer honestamente.
- **Enfoque local 2 (Visualizador por distrito, índice de calidad de vida socio-ambiental):** tablero open source con LST + NDVI + datos GAMC de parques/escuelas/salud/transporte. Es mucho más viable: la parte satelital es la misma que el MVP y la parte GAMC es join espacial + índice ponderado. Depende igualmente de que GAMC publique capas (distritos, equipamiento) — si no, se pierde la mitad.
- **Qué esperan ver los jueces (inferido, no hay rúbrica en la página del reto):** rigor estadístico visible (¿entienden "significativo"?), uso correcto de datos NASA, claridad de la visualización, y una historia. Un mapa bonito de "temperatura subió" sin test ni incertidumbre se lee como débil.

## 2. Datos
| Dataset | Formato | Tamaño aprox. | Acceso | Cobertura Cochabamba | Verificado? |
|---|---|---|---|---|---|
| MODIS LST 8-day (MOD11A2 / MYD11A2 v061), 1 km | COG/HDF; en Planetary Computer como COG en Azure Blob | ~1–3 MB por tile-fecha; serie 2000–2025 ≈ 1.100 fechas por plataforma → decenas de GB completos, pero un recorte de ~20×20 km es pequeño | STAC público de Microsoft Planetary Computer (colección `modis-11A2-061`, desde 2000-02-18); sin login para buscar; firma de tokens gratuita vía librería. Alternativa: AppEEARS/earthaccess (Earthdata Login) | Tile **h11v10** (la búsqueda STAC con bbox de Cochabamba devolvió `MYD11A2.A2024025.h11v10.061`) | Sí (STAC consultado; tamaños (no verificado)) |
| MODIS NDVI/EVI 16-day 250 m (MOD13Q1/MYD13Q1 v061) | COG en Azure (`modis-061-cogs/MYD13Q1/11/10/...NDVI.tif`) | ~decenas de MB por tile completo; recorte pequeño | `modis-13Q1-061` en Planetary Computer; sin login | h11v10 | Sí (URL real obtenida) |
| Landsat Collection 2 Level-2 (ST = temperatura superficial, SR para NDVI), 30 m (térmica nativa 100 m remuestreada) | COG | ~100–300 MB por escena completa; con lectura parcial de COG se baja solo el recorte | `landsat-c2-l2` en Planetary Computer, desde 1982; USGS EarthExplorer (login) alternativa | Path/row **233/072**; 100 escenas con nube<20 % solo en 2015–2025 (límite de mi consulta, hay más) | Sí (STAC) |
| VEDA / EIC-style (p. ej. LST y NDVI decadales de Houston) | COG | pequeño | `openveda.cloud/api/stac` público | **No cubre Cochabamba** (casos de ciudades de EE. UU.); sirve de *precedente* de visualización | Sí |
| Datos GAMC (15 distritos, Red MÓNICA, equipamiento) | desconocido | desconocido | "se publicarán cuando estén disponibles" | Sí, pero no publicados | **No verificable hoy** |
| Pluviometría (GPM IMERG), reanálisis (MERRA-2/ERA5-Land) para contexto | NetCDF/COG | variable | Earthdata Login (GES DISC) / VEDA | Global | (no verificado en detalle) |

**Resolución vs. escala del problema (importante):** el municipio de Cochabamba tiene del orden de 10²–3·10² km² (cifra aproximada, no verificada) y 15 distritos; el área urbana consolidada es mucho menor. A 1 km, MODIS da del orden de **unas pocas decenas de píxeles útiles para toda la mancha urbana, y ~pocos por distrito** → no sirve para "microclimas" por distrito. Para eso hay que ir a **Landsat (100 m térmico real)**, que tiene revisita de 16 días (8 con L8+L9), nubes en la época húmeda (nov–mar) y huecos. Tendencias a 100 m sobre 10–25 años con series ralas y estacionales son estadísticamente más frágiles.

**Preprocesamiento y costo:** (1) consulta STAC + lectura parcial de COG + máscara de calidad/nubes: ~4–6 h; (2) escalado (LST: factor 0.02 K para MODIS; para Landsat ST: factores de Collection 2) y desestacionalización: ~3 h; (3) Mann-Kendall/Sen por píxel con `pymannkendall` o implementación vectorizada con numpy (el cálculo puro por píxel en Python lento si son miles de píxeles × 500 fechas; hay que vectorizar o usar dask): ~4 h; (4) agregación por distrito (requiere polígonos GAMC; si no están, usar límites OSM/GADM provisorios). Total pipeline de datos realista: **15–20 h-persona**, concentrado en el fullstack o quien sepa Python.

## 3. Stack y atajos
- Python: `pystac-client`, `planetary-computer`, `odc-stac` o `stackstac`, `rioxarray`, `xarray`, `rasterio`, `geopandas`, `pymannkendall` (versiones actuales verificadas en PyPI: pystac-client 0.9.0, odc-stac 0.5.3, rioxarray 0.23.0, pymannkendall 1.4.3).
- Frontend: MapLibre GL / deck.gl + d3 para series; mejor **precalcular** tendencias a GeoJSON/COG y servir estático (Vercel/Netlify/GitHub Pages) que correr cómputo en vivo. Un mapa de calor + gráfico por clic es alcanzable.
- Atajo clave: no hacer nada "en vivo" durante la demo; precalcular offline un cubo recortado (< 500 MB) y subirlo.
- Precedentes/inspiración: dashboards de VEDA/EIC (Houston LST/NDVI decadal en `openveda.cloud`), NASA Earth Observatory trend maps. Proyectos Space Apps previos de "tendencias" no los pude identificar con fuente (no verificado).
- IA/ML del enfoque 1: con pocos datos de campo, un RandomForest/XGBoost de LST ~ NDVI + cobertura + elevación es fácil de montar, pero **sin la verdad de terreno de GAMC es un modelo que se valida contra sí mismo**. Mejor presentarlo como "downscaling Landsat↔MODIS" o abstenerse.

## 4. Conocimiento de dominio requerido
- Qué es LST (temperatura de superficie ≠ temperatura del aire), por qué día/noche difieren, emisividad, efecto de nubes/aerosoles, productos 8-día (compuestos de cielo claro).
- Estadística de series ambientales: estacionalidad, autocorrelación, test de Mann-Kendall, pendiente de Sen, **corrección por pruebas múltiples** (decenas de miles de píxeles: p<0.05 produce falsos positivos masivos → FDR), diferencia entre "significativo" y "importante".
- Contexto local: valle de Cochabamba, ciclo húmedo/seco, expansión urbana, Tunari. Un juez puede preguntar "¿por qué el NDVI baja en el cinturón verde del norte?".
- **Curva de aprendizaje** para el fullstack sin experiencia en teledetección: 1 día para estar cómodo con STAC/COG/xarray; el criterio estadístico es lo que más cuesta no ridiculizarse. Los otros 2: casi nada de aporte en ciencia, sí en storytelling.

## 5. Riesgos
| Riesgo | Prob. | Impacto |
|---|---|---|
| Datos GAMC (Red MÓNICA, equipamiento, distritos) no llegan o llegan tarde / sin formato útil | **Alta** | Alto (anula enfoque 1; mutila enfoque 2) |
| Resolución MODIS insuficiente para distritos y Landsat con nubes/huecos | Alta | Alto |
| Resultados estadísticamente no concluyentes (tendencias no significativas) y no hay "historia" | Media | Alto |
| Mal uso de estadística (sin FDR, sin estacionalidad) → crítica de jueces | Media | Medio-alto |
| Reto abierto sin rúbrica: elegir mal alcance (demasiadas variables) | Alta | Medio |
| Cómputo lento en el evento con wifi mediocre (lectura remota de COGs) | Media | Medio (mitigable pre-descargando el recorte) |
| Reglas sobre trabajo previo: la T&C 2026 leída (spaceappschallenge.org/legal) no prohíbe ni regula explícitamente investigar/descargar datos antes, pero exige que el código/soluciones sean materiales abiertos o libres; no encontré una cláusula de "empezar de cero" (no verificado en FAQ) | Baja-media | Medio — consultar al organizador local |

## 6. Estimación de esfuerzo del MVP
(Versión regional con MODIS LST+NDVI y/o Landsat sobre el valle; sin ML; distritos solo si hay polígonos.)

| Tarea | h-persona | Quién |
|---|---|---|
| Exploración de datos, elegir variables/región, prueba de lectura STAC/COG | 4 | Fullstack |
| Pipeline: recorte, máscara calidad, serie temporal, desestacionalización | 8 | Fullstack |
| Tendencias (Sen + MK + FDR) vectorizadas, validación con 2–3 puntos sanos | 6 | Fullstack |
| Agregación por distrito/zona (si hay polígonos) + estadística resumen | 3 | Fullstack |
| Frontend mapa + series + leyenda de significancia | 10 | Fullstack (+ ayuda de 1 persona en UI) |
| Diseño UI/UX, paleta, textos explicativos | 5 | Persona B |
| Investigación de contexto local, validación cualitativa de hallazgos, guion | 5 | Persona C |
| Pitch, demo ensayada, video/slides | 6 | B + C |
| QA, despliegue, README/repo abierto | 3 | C |
| **Total** | **~50** | |

Capacidad real: 3 personas × ~28 h productivas ≈ 80 h, pero el fullstack concentra ~31 h de trabajo técnico → es el cuello de botella. **¿Cabe en 30 h? "Justo"** para el MVP regional sin ML. La versión con enfoque 1 (ML + 15 distritos con verdad de terreno): **no** (≥ 70 h-persona y datos inexistentes hoy). Recortes: una sola variable (LST), una sola región, solo MODIS, distritos como "extra" si hay polígonos.

## 7. Puntajes de dificultad (1 = fácil, 5 = muy difícil)
- Esfuerzo/tiempo MVP: **4** — ~50 h-persona con cuello de botella en una sola persona técnica.
- Acceso y manejo de datos: **3** — STAC/COG públicos y fáciles; lo difícil es la escala (resolución, nubes) y que los datos locales no existen aún.
- Complejidad técnica: **4** — raster temporal + estadística de tendencias correcta + web mapping; ML local aumenta a 5.
- Conocimiento de dominio: **4** — estadística de significancia y física de LST; es fácil quedar expuesto.
- Riesgo/incertidumbre: **4** — reto abierto sin rúbrica, datos GAMC pendientes, resultados pueden salir "no significativos".
- Encaje con el perfil del equipo (1 = encaja perfecto): **3** — el fullstack cubre web y pipeline, pero la ciencia de datos geoespacial no es su fuerte y los otros dos aportan poco al núcleo.

## 8. Potencial competitivo (1–5)
Reto genérico y de los más "concurridos" en una categoría de Ciencia de la Tierra: muchos equipos harán "mapa de tendencia de temperatura". Diferenciación posible solo con rigor estadístico visible y el ángulo local. El ángulo local es **real** (expansión urbana vs. conservación del Tunari; LST/NDVI son variables claras y comprensibles para el municipio), pero el valor depende de datos del GAMC aún no publicados; con solo datos NASA el aporte local es una "mancha urbana vs. cinturón verde" que cualquiera con Landsat puede hacer. El "wow" en demo es moderado (mapa animado de tendencia + zona significativa). **Potencial: 3/5.**

## 9. Veredicto en 3 líneas
Alcanzable como MVP regional (LST/NDVI + Mann-Kendall/Sen + mapa) en ~50 h-persona: justo en 30 h con el fullstack al límite. El enfoque local "IA con Red MÓNICA" depende de datos inexistentes hoy y de ML sin verdad de terreno: no recomendable; el de "visualizador por distrito" sí es viable si GAMC publica polígonos/equipamiento.
Riesgo principal: dependencia de datos locales no publicados y resolución insuficiente de MODIS para distritos.

## Fuentes
- https://www.spaceappschallenge.org/2026/challenges/be-an-earth-system-trend-detective/ (contenido vía https://api.spaceappschallenge.org/graphql, consulta `pageByPath`)
- https://www.spaceappschallenge.org/legal/ (T&C 2026)
- Sitio local del evento Cochabamba (secciones "Enfoques locales" y "Agenda"; copia en `raw-site/` de la sesión)
- https://planetarycomputer.microsoft.com/api/stac/v1/collections/modis-11A2-061 , .../modis-13Q1-061 , .../landsat-c2-l2 (consultas STAC reales)
- https://openveda.cloud/api/stac/ (colecciones houston-lst-*, houston-ndvi)
- https://www.lostiempos.com/etiqueta/red-monica y https://www.lostiempos.com/actualidad/cochabamba/20230927/islas-calor-suben-sensacion-termica-dos-grados (contexto Red MoniCA / islas de calor, 2018 Quiroz)
- PyPI/npm (versiones de librerías): pypi.org/project/pymannkendall, pystac-client, odc-stac, rioxarray; registry.npmjs.org (maplibre-gl, deck.gl)
