# 04 — Harmonization of MODIS and VIIRS Hot Spots

## Ficha (sitio local Cochabamba)

- **Categoría (sitio local):** Incendios y Tierra
- **Nivel de dificultad declarado en el sitio local:** Intermedio, Avanzado
- **Nivel de dificultad declarado por NASA (página oficial):** Intermediate, Advanced
- **Subjects / temas (página oficial NASA):** Earth Science, Software
- **Publicado en la página oficial:** 2026-09-17 (última actualización 2026-09-21)
- **Enfoque(s) local(es) GAMC:** 1 — «Armonización Satelital para Monitoreo de Incendios»
- **Datos locales (GAMC):** El sitio local indica, para cada enfoque, «Los datos locales para este enfoque se publicarán aquí cuando estén disponibles.» (datos NO publicados al 2026-10-08).
- **URL en el sitio local:** https://spaceappschallenge-cbba.com/#retos
- **URL oficial NASA:** https://www.spaceappschallenge.org/2026/challenges/modis-and-viirs-hot-spots/

### Enfoque local 1: Armonización Satelital para Monitoreo de Incendios

**Descripción corta (tarjeta):** Armoniza los registros MODIS y VIIRS de NASA FIRMS para construir un historial de incendios 2000–2026 y detectar anomalías en Cochabamba y el Parque Nacional Tunari.

**Tu desafío (texto del sitio local):**

Tu desafío es desarrollar un sistema geoespacial que armonice y unifique ambas fuentes satelitales (NASA FIRMS) en una grilla común para eliminar duplicados y construir un registro histórico limpio (2000–2026).

Crearás un visor interactivo que incluya la cartografía oficial del GAMC —los 15 Distritos y el P.N. Tunari—, un calendario de recurrencia de quemas y un motor de detección de anomalías (Z-score) que alerte automáticamente cuando los focos activos superen el promedio histórico, optimizando las labores de prevención y patrullaje municipal.

**Contexto municipal:**

Los incendios forestales en la Cota 2750 del Parque Nacional Tunari y áreas periurbanas representan una grave amenaza ambiental para Cochabamba.

Los satélites de la NASA detectan focos de calor desde el año 2000 con el sensor MODIS —resolución de 1 km— y desde 2012 con VIIRS —resolución de 375 m—.

Sin embargo, mezclar ambos datos directamente genera distorsiones: parece que los incendios aumentaron a partir de 2012, cuando en realidad se debe a que VIIRS es un sensor más preciso.

**Nota de participación:** Elegir este enfoque es opcional. Si tu equipo decide desarrollarlo, utiliza como referencia los objetivos, datos y requisitos técnicos definidos por el GAMC. Si prefieres otra aproximación, puedes continuar trabajando directamente sobre el desafío oficial de NASA.

> El enfoque local es opcional y no reemplaza ni modifica el desafío oficial. Texto copiado del sitio local https://spaceappschallenge-cbba.com/ (sección Desafíos) el 2026-10-08.

## Resumen en español

La distribución en el tiempo de la actividad de quema (incendios forestales y quemas agrícolas detectables por satélite) permite anticipar periodos críticos, orientar el monitoreo y mejorar la respuesta. Los satélites registran focos de calor hace más de dos décadas, pero el registro está dividido entre sensores cuyos datos no son directamente comparables. El reto es construir una aplicación web que armonice esos registros en un calendario de actividad de quema, para que respondedores de emergencia, científicos y gestores de tierras examinen patrones históricos, condiciones inusuales y periodos críticos en un área de interés. Crédito de foto: CONAE (Argentina).

## Texto oficial NASA (verbatim, inglés)

Título: **Harmonization of MODIS and VIIRS Hot Spots**  
Difficulty: Intermediate, Advanced  
Subjects: Earth Science, Software  
Última actualización: NO PUBLICADA en la página al 2026-11-03.

> Cambió respecto del 2026-10-08: Summary (texto distinto al de 2026-10-08); slug URL harmonization-of-modis-and-viirs-hot-spots → modis-and-viirs-hot-spots.

### Summary

Understanding how burning activity is distributed across our planet over time, including wildfires and agricultural burns intense enough to be detected by satellite sensors, enables us to anticipate critical periods, guide monitoring efforts, and improve fire response. Satellites have tracked active fire hotspots for more than two decades, but the record is split across sensors whose data cannot be compared directly, leaving fire managers without a consistent picture of when and where burning has occurred. Your challenge is to build a web application that harmonizes these records into a burning activity calendar based on active fire hotspots, enabling early warning and emergency responders, scientists, and land managers to examine historical fire patterns, unusual conditions, and critical periods within a selected area of interest.

### Objectives

Your challenge is to develop a harmonized burning activity calendar based on active fire hotspots in a web application, combining the extensive historical series of MODIS with the continuity and greater detail of VIIRS to provide a consistent time series of hotspot activity.

This challenge could be approached in two parts. The first is MODIS and VIIRS hotspot harmonization, so that by the end of that phase the sensor of origin no longer matters and the patterns, trends, and anomalies become the focus.

The second involves developing a web application that takes harmonized hotspot data as input. Through this visual tool, a user could select a region and a specific date range, then download analytics and visualizations of fire activity.

A calendar of burning activity showing the number of hotspots detected from the early 2000s to the present, built on the harmonized hotspots dataset and integrated into the web application, would give emergency managers a view of the fire history of an area: which periods of the year see more fires, which years had more burning activity, and how a current fire compares with previous ones.

In addition to numerical information, you could consider how color ramps might represent similarities and differences in the number of detected hotspots across months, providing an accessible and intuitive way to visualize fire activity. A downloadable CSV File of hot spots detected during a search would be another useful output.

### Background

Fire regimes

Some ecosystems need periodic fires to maintain their function and their structure. However, changes in fire intensity, extent, and frequency can have negative impacts on climate, society, and biodiversity, along with the ecosystem services they provide. Fires can also cause loss of life and properties, degradation of health, and acute risk to fire managers.

Because humans have modified global patterns of vegetation, ignition, and climate over millennia, fires on both local and global scales are increasingly human-related.

Burning activity involves wildfires in natural vegetation and forested areas, as well as anthropogenic fires associated with agriculture, land-clearing, waste disposal, and industrial activities. It is one of the many dynamic phenomena that can be detected with remote sensing.

Satellite fire detection and monitoring

Climate models project that fire weather will become more common and more intense. Earth Observation (EO) satellites provide technological solutions for early detection, rapid response, and postfire assessment, measuring thermal radiation and smoke across regional to global scales.

Detecting hotspots on Earth's surface

EO satellites provide information on fire location, intensity, and temporal evolution. Satellite sensors operating in the thermal infrared (TIR) range can detect hotspots on the Earth's surface generated by urban and wildfires, volcanic eruptions, and industrial processes such as gas flares in oil and gas operations.

For active fires, detection and monitoring rely mainly on mid-infrared (MIR) and TIR measurements, where active combustion produces its stronger signal. Sensors such as MODIS and VIIRS provide real-time thermal anomaly detection, enabling early hotspot identification and the assessment of burned areas.

Burn activity calendars

Using satellite-detected hotspots, fire activity calendars can be developed by integrating historical information with recent data, allowing for the rapid visual identification of seasonal patterns, anomalies, and trends in each region.

MODIS sensors on board Terra and Aqua satellites provide more than two decades of observations, but they are approaching the end of their operational life and are being replaced by VIIRS sensors. Their records cannot be directly compared without harmonization, since MODIS and VIIRS have different spatial resolutions, sensitivities, and observation schedules.

Therein lies the root of the challenge. As fire frequency and intensity increase, emergency managers benefit from an updated and consistent hotspot calendar that enables them to rapidly visualize, for example, which month and years had the highest fire activity, and compare the burning activity of the current month against the historical median for a selected area.

You may consider harmonizing NASA Earthdata FIRMS hotspots, combining the extensive historical series of MODIS with the continuity and greater detail of VIIRS.

Emergency managers could then use the web application to monitor sensitive regions, recognize changes relative to historical patterns, and strengthen fire forecasting and response.

### Potential Considerations

You may (but are not required to) consider the following:

Your target audience can include early warning and emergency responders, scientists, land managers, and firefighters.
Consider making your web application interactive – for example, a map where users can draw the area of interest, or an option to enter latitude and longitude.
Consider using accessible color ramps.
Your tool could depict a burning calendar
Your tool could focus on a few key indices and figures and present them through data visualizations, such as:
Historical comparisons, including anomalies against multi-year averages
Number of fires detected and reported

> For data and resources related to this challenge, refer to the Resources tab at the top of the page. More resources may be added before the hackathon begins.

Photo credit: The National Commission on Space Activities of Argentina (CONAE)

## Resumen en español del enunciado completo (2026-11-03)

- Entregable: una aplicación web que armonice los registros de puntos calientes (hotspots) de incendio de MODIS y VIIRS en un calendario de actividad de quema consistente, desde inicios de los 2000 hasta hoy.
- El reto «could be approached in two parts»: (1) armonización MODIS–VIIRS para que el sensor de origen deje de importar; (2) app web que tome los datos armonizados, permita elegir región y rango de fechas y descargar analíticas y visualizaciones.
- El calendario debe mostrar el número de hotspots detectados, permitiendo ver qué épocas/años tuvieron más fuego y comparar el mes actual contra la mediana histórica del área seleccionada.
- Dato sugerido: hotspots de NASA Earthdata FIRMS («You may consider harmonizing NASA Earthdata FIRMS hotspots»). Diferencias a resolver: resolución espacial, sensibilidad y horarios de observación distintos entre MODIS y VIIRS.
- Salidas útiles mencionadas: rampas de color (accesibles) para comparar meses, CSV descargable de los hotspots detectados en una búsqueda, comparaciones históricas y anomalías frente a promedios multianuales.
- Interactividad sugerida: mapa donde dibujar el área de interés o ingreso de latitud/longitud. Audiencia: alerta temprana, respondedores de emergencia, científicos, gestores de tierra, bomberos.
- Recursos oficiales: «Resources will be available on Friday, November 13.» La página incluye crédito de foto: CONAE (Argentina).

## Recursos oficiales

### NASA Data & Resources

NO PUBLICADA en la página al 2026-11-03. La pestaña «Resources» de la página dice textualmente: «Resources will be available on Friday, November 13.»

### Space Agency Partner Resources

NO PUBLICADA en la página al 2026-11-03.

### Otros recursos

NO PUBLICADA en la página al 2026-11-03 (el enunciado no contiene enlaces).

Los recursos generales del evento están en https://www.spaceappschallenge.org/resources/ (no específicos de este reto).

## Fuentes

- https://www.spaceappschallenge.org/2026/challenges/modis-and-viirs-hot-spots/ (consultada 2026-11-03 vía navegador Playwright; enunciado completo)
- https://www.spaceappschallenge.org/2026/challenges/harmonization-of-modis-and-viirs-hot-spots/ (consultada 2026-10-08)
- https://spaceappschallenge-cbba.com/ (sección #retos, consultada 2026-10-08)

Nota de método: el contenido oficial se extrajo de los datos embebidos (Next.js RSC) del HTML de la página oficial y se verificó con el navegador renderizado. El servidor de spaceappschallenge.org entrega una cadena de certificados que este equipo no valida (falta la raíz «AAA Certificate Services»), por lo que la descarga con curl se hizo con verificación TLS desactivada (solo lectura de contenido público).
