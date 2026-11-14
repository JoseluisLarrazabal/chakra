# Investigación de viabilidad — Field Shift: Adapting Farms with NASA Data

> Fecha: 2026-10-08. Equipo asumido: 1 fullstack senior (sin base agronómica ni geoespacial), 2 personas sin perfil científico, wifi mediocre, ~30 h reales.
>
> **Aviso sobre la fuente.** La página oficial hoy solo trae el párrafo de resumen; "Resources" está vacío. Según el FAQ oficial, los *challenge statements* completos (con recursos y requisitos) salen el **28-oct-2026**. Re-validar entonces. Regla oficial: *"Teams are not allowed to begin working on the challenges prior to the hackathon"* (ver `docs/contexto-cochabamba.md`).

## 1. Qué hay que entregar realmente

Texto oficial (resumen): los agricultores enfrentan temperaturas cambiantes, lluvia irregular, escasez de agua, clima extremo y suelos degradados, lo que dificulta elegir **rotaciones de cultivos** que protejan campos, conserven agua y den resiliencia. *Crear una herramienta de apoyo a decisiones que use observaciones de la Tierra de NASA junto con información local de suelo, características de cultivos y prioridades del agricultor para explorar estrategias de rotación que mejoren la salud del suelo y adapten la finca.* Dificultad: Intermedio–Avanzado. Skills: Arts & Multimedia, Earth Science, Software.

**Qué significa "crop rotation decision support"**: el usuario (agricultor/técnico) elige una parcela y sus prioridades (ahorrar agua, mejorar suelo, rentabilidad, riesgo); la herramienta le propone/compara **secuencias de cultivos por campaña** (p. ej. maíz → leguminosa → papa) y explica por qué, apoyándose en clima/humedad observados, suelo y requisitos de cada cultivo. No exige un modelo de cultivo (APSIM/DSSAT); un buen MVP es un **motor de reglas + puntaje** transparente con datos NASA como contexto.

- **MVP defendible (30 h):** web app donde se selecciona un punto/parcela en el valle de Cochabamba; se traen automáticamente clima y humedad (NASA POWER, quizá SMAP/IMERG/NDVI) y suelo (SoilGrids); el usuario ajusta prioridades (agua / suelo / ingreso); la app genera 3 secuencias de rotación de 3 campañas con puntaje por criterio, balance hídrico simple y justificación en lenguaje llano; visualiza series (lluvia, humedad de raíz, temperatura, NDVI). Base de reglas de ~8–10 cultivos locales.
- **Versión ideal:** NDVI histórico por parcela para detectar rotación pasada, calibración con rendimientos locales, cuestionario de agricultor, pronóstico estacional, modo offline/WhatsApp, validación con técnicos de campo.
- **Qué esperan los jueces:** uso real y explicado de datos NASA (qué variable, por qué), validez agronómica creíble (no inventar), usabilidad pensada para el agricultor real, conexión con el contexto local. El criterio "Validity" castiga recomendaciones agronómicamente absurdas.
- **Enfoque local GAMC ("Agrotecnología y Gestión del Agua para Agricultores")**: según la página local ya existe como enfoque opcional; los datos locales "se publicarán cuando estén disponibles" (hoy no hay). Tratarlo como ángulo narrativo y de relevancia.

## 2. Datos

Verificado en esta sesión con llamadas reales a las APIs, salvo lo marcado.

| Dataset | Formato | Tamaño aprox. | Acceso | Cobertura Cochabamba | Verificado? |
|---|---|---|---|---|---|
| **NASA POWER** (diario/climatología; MERRA-2 + CERES; parámetros AG: T2M, PRECTOTCORR, GWETROOT, GWETPROF, GWETTOP, EVPTRNS, radiación) | JSON/CSV vía REST | kB por punto (1981–hoy) | API abierta **sin login**, `power.larc.nasa.gov/api/temporal/daily/point`. Probé: devuelve datos 1981→2026 y climatología mensual para (-17,39; -66,15) | Sí, pero **resolución gruesa (~0,5° ≈ 50 km)**: la celda del centro de Cochabamba reporta elevación **3 126 m** (el valle está a ~2 550 m) → sesgo térmico/lluvia para el valle; hay que decirlo ante jueces | Sí (API probada) |
| **SoilGrids v2** (ISRIC; arcilla, arena, limo, pH, carbono orgánico, N, CEC…, 6 profundidades, 250 m) | JSON (REST) / GeoTIFF | kB por punto | `rest.isric.org/soilgrids/v2.0/properties/query` sin login (REST es "beta" y puede ser lento/limitado). Probé: en (-65,95; -17,58) arcilla media 282 g/kg (≈28 %) y SOC 242 dg/kg; **en el punto urbano (-66,15; -17,39) devolvió null** (píxel enmascarado) | Sí en zonas rurales; null en áreas urbanizadas | Sí (API probada) |
| **SMAP** humedad de suelo (L3 SPL3SMP_E 9 km diario, V006; L4 con zona radicular 9 km) | HDF5 / NetCDF | ~decenas MB por día (global); subsetting por Harmony/earthaccess | Earthdata Login (CMR confirma `SPL3SMP_E_006` cloud-hosted, global) | Global; 9 km grueso para parcelas pequeñas y topografía del valle | Metadatos sí (CMR); descarga no probada |
| **GPM IMERG** V07 (diario 0,1°, Late/Final) | NetCDF/HDF5 | ~ MB por día (global) | Earthdata Login (GES DISC; existe `GPM_3IMERGDL` V07) | Sí, 0,1° (~10 km) | Metadatos sí (CMR) |
| **MODIS NDVI** MOD13Q1 V061 (250 m, 16 días, desde 2000) | HDF4/GeoTIFF | tiles 20–30 MB c/u; series por punto vía API | **AppEEARS** API (`appeears.earthdatacloud.nasa.gov/api/`, responde 200) con Earthdata Login: extracción por punto/polígono sin bajar tiles; o `earthaccess`+tile h11v10 | Sí; 250 m útil para parcelas >10 ha, ruidoso con minifundios (<1 ha típicas del valle) | Metadatos sí (CMR); AppEEARS endpoint vivo; extracción no probada |
| **CHIRPS** (lluvia 0,05°, desde 1981) | GeoTIFF/NetCDF | ~ MB por mes | `data.chc.ucsb.edu` abierto sin login (responde 200) | Sí | Endpoint sí; descarga no probada |
| **Sentinel-2 NDVI** (10 m, alternativa no-NASA) | COG | — | Element84 Earth Search STAC (AWS) abierto | Sí | No verificado (conocimiento general) |
| Datos agrícolas Bolivia: INE "Estadísticas Agrícolas por Campaña" (superficie, producción, rendimiento de cultivos estratégicos), Censo Agropecuario 2013, Encuesta Agropecuaria 2015, OAP/MDRyT "Reporte Agrícola Municipal" | PDF/Excel/microdatos | MB | `anda.ine.gob.bo` (responde 200; catálogo con documentación). OAP: no pude cargarlo. `datos.gob.bo` (CKAN, responde 200) tiene solo 43 datasets, ninguno de cultivos por municipio (solo proyectos MDRyT, p. ej. "Proyectos de accesos apoyo a los emprendimientos agrícolas") | Nivel municipal/departamental, no parcelario | Parcial: portales vivos, contenido descargable por municipio **no confirmado** |
| Coeficientes de cultivo (Kc, ciclo, requerimiento hídrico) — FAO-56 / FAO Crop Information, ECOCROP | tablas | KB | FAO abierto | Genérico; adaptar | No verificado en este turno (conocimiento general) |

**Preprocesamiento y costo:** muy bajo si te quedas en POWER+SoilGrids (llamadas REST, caché JSON): 4–6 h. SMAP/IMERG/NDVI añaden autenticación Earthdata, subsetting y manejo de nulos: +8–10 h; AppEEARS evita bajar grandes archivos (envía un request, espera, descarga CSV; la espera puede ser minutos–horas, **no apto para demo en vivo → pre-cachear**, lo cual choca con la regla de no trabajar antes: hacerlo durante el evento, empezando temprano). Descargas pesadas: ninguna necesaria → compatible con wifi malo.

## 3. Stack y atajos

- **Datos:** `requests`/`fetch` a POWER y SoilGrids (cero dependencias); `earthaccess` + `xarray` para SMAP/IMERG si se quiere; AppEEARS API para NDVI por punto; `pyet` o fórmulas FAO-56 para ET0 (Hargreaves a partir de T2M) y balance hídrico simple.
- **Web:** Next.js/React o similar + MapLibre; gráficos con Recharts/ECharts; el motor de reglas puede ir en TS puro en el cliente (sin backend pesado). Todo cabe en un front estático + 2–3 llamadas API con caché.
- **Precedentes:** no encontré un proyecto de Space Apps previo equivalente (búsqueda sin resultados relevantes). Referencias de método: AI4CROPR (Austria; estima cultivos previos y matrices de rotación desde NDVI Sentinel-2; método de investigación, no software), "Crop Rotation Comparison tool" (Finlandia, archivado en Zenodo, licencia no confirmada), RotationARM (Australia, basado en APSIM). Servirían como inspiración conceptual, no como código reutilizable verificado. Herramientas conocidas de agricultura de precisión con NASA data (p. ej. NASA Harvest/GEOGLAM) existen pero no las revisé.

## 4. Conocimiento de dominio requerido

Mínimo para no hacer el ridículo: por qué se rota (ruptura de ciclos de plagas/enfermedades, fijación de N con leguminosas, diversificación de raíces/materia orgánica, control de malezas), familias botánicas (no repetir solanáceas: papa→papa; gramíneas/maíz seguido de leguminosas: haba, arveja, alfalfa), cultivos de cobertura, ciclo y demanda hídrica por cultivo (Kc FAO-56), y el calendario de lluvia del valle (la climatología POWER del punto muestra lluvia concentrada nov–mar: ~3,4 mm/día en ene–feb y ~0,2 mm/día en may–jul → sin riego solo hay una campaña de verano fiable). Cochabamba (conocimiento general, **no verificado con fuente en esta sesión**): maíz (grano y choclo; cultivo emblemático del valle), papa, hortalizas, trigo/cebada, haba/arveja, **alfalfa y maíz forrajero (chala) por la cuenca lechera**; fuerte minifundio, riego por turnos/acequias y escasez hídrica, fraccionamiento de tierra (una tesis UASB estudia la pérdida de áreas productoras del Valle Central). Lo que sí encontré en fuentes: un paper antiguo (1989) sobre maíz forrajero en el área lechera del valle y que el INE/OAP publican campañas agrícolas. La búsqueda de datos agrícolas locales actuales salió pobre → **el equipo necesita una fuente humana** (un ingeniero agrónomo de la UMSS/INIAF/PROINPA, o un familiar agricultor) o apoyarse en FAO. Curva de aprendizaje: 6–10 h de lectura FAO + reglas para un modelo de reglas razonable; no es de pocas horas si se quiere credibilidad. Ningún integrante agrónomo = riesgo de "Validity".

## 5. Riesgos

| Riesgo | Prob. | Impacto |
|---|---|---|
| Recomendaciones agronómicas no creíbles (sin experto local) → baja puntuación en Validity | **Alta** | Alto |
| Datos locales de cultivos/riego/parcelas no existen en formato usable o GAMC no los publica | Alta | Medio |
| Resolución de POWER (50 km) y SMAP (9 km) inadecuada para parcelas del valle; sesgo de elevación | Alta | Medio (mitigable declarándolo + SoilGrids/NDVI) |
| Reto "popular" con alta competencia de dashboards genéricos → poca diferenciación | Media | Medio |
| Earthdata/AppEEARS: latencia y problemas de login en el evento | Media | Bajo–Medio (POWER+SoilGrids no los necesitan) |
| SoilGrids REST lento/caído o null en zonas urbanas | Media | Bajo (caché + GeoTIFF alterno) |
| Alcance se infla (modelo de cultivo, ML) | Media | Alto |
| Challenge statement del 28-oct añade requisitos | Media | Medio |

## 6. Estimación de esfuerzo del MVP

| Tarea | h-persona | Quién |
|---|---|---|
| Capa de datos: POWER + SoilGrids (+caché), parseo, climatología y balance hídrico simple (Hargreaves/Kc) | 6 | Fullstack |
| Una señal NASA EO adicional (SMAP o NDVI vía AppEEARS/earthaccess) | 6 | Fullstack |
| Base de reglas agronómicas (8–10 cultivos locales: ciclo, familia, N, agua, fechas) + referencias FAO | 10 | Persona 2 (investigación) revisada por Fullstack |
| Motor de recomendación/puntaje (multi-criterio con prioridades) | 8 | Fullstack |
| UI/UX: mapa de parcela, sliders de prioridades, línea de tiempo de rotación, gráficos | 14 | Fullstack 10 + Persona 3 diseño/ilustración 4+ |
| Contexto local y narrativa (agricultura de Cochabamba, agua, minifundio), entrevista breve a un agricultor/técnico | 6 | Persona 2 |
| QA, deploy, README, video, pitch | 10 | Personas 2+3 |
| Contingencia | 6 | Todos |
| **Total** | **≈66 h-persona** | |

Camino crítico del fullstack: 6+6+8+10+parte de contingencia ≈ **30–32 h** (más holgado que el reto SAR porque las tareas de contenido las absorben los otros dos). **¿Cabe en 30 h con 3 personas? JUSTO, y sí con recortes:** quitar la segunda señal NASA (usar `GWETROOT` de POWER como proxy de humedad de raíz y declararlo), limitar a 6–8 cultivos, un solo valle (Valle Central/Alto) y un solo flujo de usuario. Con esos recortes: sí.

## 7. Puntajes de dificultad (1 = fácil, 5 = muy difícil)

- Esfuerzo/tiempo MVP: **3** — ~66 h-persona, camino crítico del fullstack ≈30 h; mucho trabajo de UI y contenido paralelizable.
- Acceso y manejo de datos: **2** — POWER/SoilGrids sin login y livianos (probados); SMAP/IMERG/NDVI con Earthdata son opcionales; el dato local es el punto débil, no el NASA.
- Complejidad técnica: **3** — motor de reglas y balance hídrico simples; complica solo si se intenta modelar cultivos o ML.
- Conocimiento de dominio: **4** — hace falta agronomía creíble (familias, Kc, calendarios locales) sin experto en el equipo; es el principal factor de riesgo en "Validity".
- Riesgo/incertidumbre: **3** — datos técnicos fiables, pero validez agronómica y datos locales inciertos.
- Encaje con el perfil del equipo (1 = encaja perfecto): **2** — app de decisión web con APIs es el fuerte del fullstack; la parte agronómica la cubre investigación guiada de los otros 2.

## 8. Potencial competitivo (1–5)

El ángulo local es real y fuerte: Cochabamba es valle agrícola con escasez de agua, minifundio y cambio climático; la herramienta resuena con el criterio Impact/Relevance y con jueces locales. Diferenciación media: "dashboard de clima + NDVI" es el entregable más común en retos agro, así que hay que destacar por la **explicabilidad** (por qué esta rotación) y el **diseño pensado para un agricultor real** (lenguaje llano, calendario local, posiblemente en quechua/español, uso móvil), más una demo con una parcela real y un testimonio breve de un agricultor/técnico. El "wow" visual es moderado (gráficos y mapas, no 3D ni radar). Riesgo: sin experto, la recomendación suena genérica. **Potencial: 3/5** (4 si se consigue validar con un agrónomo local y se cuida el diseño para el agricultor).

## 9. Veredicto en 3 líneas

1. Reto muy asequible técnicamente (POWER y SoilGrids probados, sin login ni descargas pesadas) y encaja con el fullstack; cabe en 30 h con recortes.
2. El verdadero riesgo no es el dato NASA sino la **validez agronómica** y los datos locales de cultivos/riego, que hoy no hay: conseguir un agrónomo/agricultor como fuente humana es obligatorio.
3. Dificultad global media (≈3), competencia alta de apps genéricas; ganable por explicabilidad y diseño centrado en el agricultor cochabambino.

## Fuentes

- https://www.spaceappschallenge.org/2026/challenges/field-shift-adapting-farms-with-nasa-data/ (resumen; recursos vacíos al 2026-10-08)
- https://www.spaceappschallenge.org/resources/participant-faqs/
- https://power.larc.nasa.gov/api/temporal/daily/point (probado), https://power.larc.nasa.gov/api/temporal/climatology/point (probado)
- https://rest.isric.org/soilgrids/v2.0/properties/query (probado)
- https://cmr.earthdata.nasa.gov/search/collections.json?short_name=SPL3SMP_E, ...?short_name=MOD13Q1, ...?short_name=GPM_3IMERGDL (consultas CMR)
- https://appeears.earthdatacloud.nasa.gov/api/ ; https://data.chc.ucsb.edu/products/CHIRPS-2.0/ (endpoints vivos)
- https://anda.ine.gob.bo/index.php (catálogo INE; Estadísticas Agrícolas por Campaña, Censo Agropecuario 2013, Encuesta Agropecuaria 2015)
- https://datos.gob.bo (CKAN; API `package_search` probada)
- https://repositorio.uasb.edu.bo/bitstreams/a9615bcb-6204-4793-bc6f-66745a29c29a/download (tesis sobre pérdida de áreas productoras del Valle Central)
- https://agris.fao.org/search/en/records/6471ce682a40512c710e5ec8 (maíz forrajero en el área lechera del valle de Cochabamba, 1989)
- https://repositum.tuwien.at/handle/20.500.12708/188010 (AI4CROPR) ; https://zenodo.org/records/10256220 (Crop Rotation Comparison tool, Finlandia) ; https://mssanz.org.au/modsim2025/files/B04.grewer.pdf (RotationARM)
- https://www.fao.org/4/x2452e/pays/bol9906e.htm (FAO/GIEWS Bolivia 1999, calendario principal maíz/papa)
