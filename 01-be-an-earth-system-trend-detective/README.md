# 01 — Be An Earth System Trend Detective!

## Ficha (sitio local Cochabamba)

- **Categoría (sitio local):** Ciencia de la Tierra
- **Nivel de dificultad declarado en el sitio local:** Avanzado
- **Nivel de dificultad declarado por NASA (página oficial):** Advanced
- **Subjects / temas (página oficial NASA):** Earth Science, Software
- **Publicado en la página oficial:** 2026-09-17 (última actualización 2026-09-17)
- **Enfoque(s) local(es) GAMC:** 2 — «Microclimas Urbanos con Inteligencia Artificial»; «Visualizador de Datos Satelitales para Gestión Distrital»
- **Datos locales (GAMC):** El sitio local indica, para cada enfoque, «Los datos locales para este enfoque se publicarán aquí cuando estén disponibles.» (datos NO publicados al 2026-10-08).
- **URL en el sitio local:** https://spaceappschallenge-cbba.com/#retos
- **URL oficial NASA:** https://www.spaceappschallenge.org/2026/challenges/earth-system-trend-detective/

### Enfoque local 1: Microclimas Urbanos con Inteligencia Artificial

**Descripción corta (tarjeta):** Analiza las tendencias microclimáticas de los 15 Distritos Municipales mediante Inteligencia Artificial, combinando datos satelitales de la NASA con mediciones de la Red MÓNICA del GAMC.

**Tu desafío (texto del sitio local):**

Tu desafío es actuar como un “detective ambiental” y desarrollar un modelo de Inteligencia Artificial (Machine Learning / Deep Learning) que fusione los datos satelitales de las misiones de la NASA con la “verdad de terreno” de las estaciones fijas de la Red MÓNICA del GAMC.

Con este enfoque, deberás calibrar e interpolar las mediciones para los 15 Distritos Municipales, visualizar su evolución temporal y determinar con precisión qué está cambiando, dónde está cambiando, en qué magnitud y si estos cambios tienen significancia estadística (p < 0.05).

**Contexto municipal:**

El sistema ambiental interconectado de la Tierra cambia constantemente, y cuando estos cambios siguen una dirección sostenida —aumentando o disminuyendo, calentando o enfriando— las variables registradas lo reflejan. Sin embargo, una misma variable ambiental puede evolucionar en un sentido en una zona y en sentido opuesto en otra, incluso impulsada por el mismo proceso macro.

En Cochabamba, la expansión urbana genera impactos microclimáticos desiguales: mientras que en los distritos densamente impermeabilizados la temperatura de la superficie terrestre (LST) sube y la vegetación (NDVI) disminuye, en la franja de conservación del Parque Tunari las tendencias se estabilizan.

**Nota de participación:** Elegir este enfoque es opcional. Si tu equipo decide desarrollarlo, utiliza como referencia los objetivos, datos y requisitos técnicos definidos por el GAMC. Si prefieres otra aproximación, puedes continuar trabajando directamente sobre el desafío oficial de NASA.

### Enfoque local 2: Visualizador de Datos Satelitales para Gestión Distrital

**Descripción corta (tarjeta):** Desarrolla un tablero web de código abierto que combine datos satelitales de NASA y datos urbanos del GAMC para comparar los 15 Distritos Municipales mediante un Índice de Calidad de Vida Socio-Ambiental.

**Tu desafío (texto del sitio local):**

Tu desafío es desarrollar un Tablero Web Interactivo de Código Abierto (Open Source) que traduzca la Ciencia Abierta de la NASA en un Índice de Calidad de Vida Socio-Ambiental —de 1 a 100 o por colores— para los 15 Distritos Municipales de Cochabamba.

Combinarás las métricas satelitales de temperatura y vegetación con los datos del GAMC sobre equipamiento urbano —parques, escuelas, salud— y rutas de transporte.

La plataforma permitirá a vecinos y planificadores comparar distritos, visibilizar brechas territoriales y tomar decisiones informadas con respaldo técnico.

**Contexto municipal:**

Los datos satelitales de la NASA miden constantemente la cobertura de áreas verdes (NDVI) y las islas de calor urbano (LST).

Sin embargo, en su formato crudo, esta información resulta abstracta para la ciudadanía y las autoridades, lo que dificulta identificar qué zonas necesitan mayor inversión en parques, centros de salud o transporte.

**Nota de participación:** Elegir este enfoque es opcional. Si tu equipo decide desarrollarlo, utiliza como referencia los objetivos, datos y requisitos técnicos definidos por el GAMC. Si prefieres otra aproximación, puedes continuar trabajando directamente sobre el desafío oficial de NASA.

> El enfoque local es opcional y no reemplaza ni modifica el desafío oficial. Texto copiado del sitio local https://spaceappschallenge-cbba.com/ (sección Desafíos) el 2026-10-08.

## Resumen en español

Los cambios en el sistema ambiental de la Tierra siguen una dirección sostenida (suben, bajan, aumentan, disminuyen) y las variables medidas lo reflejan. Una misma variable puede tener una tendencia en una región y la opuesta en otra, aun cuando el mismo proceso impulse ambas. El reto es encontrar y examinar variables medidas por misiones de NASA o producidas por modelos de NASA, visualizar cómo cambian en el tiempo y determinar qué cambia, dónde, cuánto y si el cambio es "significativo" en el sentido científico.

## Texto oficial NASA (verbatim, inglés)

Título: **Be An Earth System Trend Detective!**  
Difficulty: Advanced  
Subjects: Earth Science, Software  
Última actualización: NO PUBLICADA en la página al 2026-11-03.

> Cambió respecto del 2026-10-08: Summary (texto distinto al de 2026-10-08); slug URL be-an-earth-system-trend-detective → earth-system-trend-detective.

### Summary

Change is always occurring in the Earth’s interconnected environmental system, and when it runs in a consistent direction – rising or falling, increasing or decreasing, thickening or thinning – measured variables reflect it. But a measured Earth science data variable can trend one way in one region and the opposite way in another, even when the same process drives both. The multitude of Earth science data variables makes it difficult to select variables that could indicate change, and to then perform an analysis on the selected variables. Your challenge is to create a tool that can select variables measured by Earth science missions or produced by Earth science models, visualize how they change over time, and determine what is changing, where it is changing, how much it is changing, and if these changes are what scientists call “significant.”

### Objectives

A successful response to this challenge will bring together several important elements.

The first is to identify Earth science variables of interest that can be investigated for potential trends. As the Background notes, NASA and other space agencies offer numerous variables, some familiar and some more specialized for use by particular branches of science.

The second is to acquire the data variables for a particular region, since most trends in the data will not be global – though some trends can be!

The third is to generate and visualize a time series for the variable and region of interest over a long enough period of time to allow statistical analysis.

The final element of the challenge is to perform a basic statistical analysis of that time series, indicating the rate of change over time, and to test the trend’s significance using methods such as a t-test, the Mann-Kendall test, or confidence intervals.

Data sites offer tools that generate time series, and statistical analysis packages provide basic significance testing. A response that does both the visualization and the analysis meets the full scope of this challenge.

### Background

Instruments on satellites observe many different aspects of the Earth system: on land, in the atmosphere, and in the oceans. Global models also use satellite instrument data and other kinds of data to examine and analyze the Earth system. One important reason for doing this is to observe and characterize changes in the Earth system. Changes, especially those moving in a particular direction over time – a trend – indicate both the processes causing such changes and the processes that will respond to them.

One complicating factor in this work is the wide variety of variables that can be studied. Another is that changes in a particular variable can move in one direction in one region and in the opposite direction in another, even when both trends are caused by the same process! So there are two important parts to this problem: finding variables that are trending, from simple ones like temperature and rainfall to more complex ones like evaporation or streamflow; and analyzing trends in particular regions of the land, ocean, or even levels of the atmosphere.

Instruments such as the Moderate Resolution Imaging Spectroradiometer (MODIS), the Ozone Monitoring Instrument (OMI), the Atmospheric Infrared Sounder (AIRS), and the Global Precipitation Measurement (GPM) provide analyzable variables. Global models – notably the Modern Era Retrospective analysis for Research and Applications, Version 2 (MERRA-2) and the Global Land Data Assimilation System (GLDAS) – provide many more. Finding, analyzing, and relating significant trends to the processes causing them is one of the most important uses of NASA Earth science data.

### Potential Considerations

You may (but are not required to) consider the following:

Audience

This challenge involves science data and statistical analysis, so the likely audience is high school and college students, along with members of the public who have some scientific background.
Providing simple definitions of the variables would help these users considerably.
The concept is to help the users become data detectives – finding variables of interest, then determining whether those variables show a trend and whether that trend is significant.

Approach

Users could potentially respond to a short series of questions about what or where they would like to investigate, and then the answers to the questions would allow searching of related data variables. It would be highly useful to provide a couple of demonstration examples that the user could watch and would help them understand how the tool works.
While not required, SI could be useful here to identify data with the potential to show trends in particular areas, drawing on either news articles and research papers or the characteristics of a region such as a desert, rain forest, tidal estuary, or the atmosphere above a large city.

Working with the data

Earth science data are available at several different temporal resolutions – hourly, 3-hourly, daily, and monthly. For this challenge, daily and monthly data are likely the easiest to process.
Finding a trend is interesting even if it doesn’t reach the level of significance. Sometimes all a trend needs to become significant is a longer period for the data to be acquired.
Consider looking for publicly available tools for plotting hydrological data offered by outside organizations like the Consortium of Universities for the Advancement of Hydrologic Science, Inc. (CUAHSI).

Trend analysis with Earth science data can be complex. Trends can be non-linear, and some are not evident unless regular cycles, such as the seasonal cycle, are removed. More complex trend analyses are beyond the scope envisioned for this challenge; detecting and analyzing linear trends would be a great start.

> For data and resources related to this challenge, refer to the Resources tab at the top of the page. More resources may be added before the hackathon begins.

## Resumen en español del enunciado completo (2026-11-03)

- Entregable: una herramienta que permita seleccionar variables medidas por misiones de ciencias de la Tierra o producidas por modelos, visualizar cómo cambian en el tiempo y determinar qué cambia, dónde, cuánto y si el cambio es «significativo».
- Cuatro elementos de una respuesta exitosa: (1) identificar variables de interés; (2) adquirir los datos de una región (la mayoría de las tendencias no son globales); (3) generar y visualizar una serie temporal suficientemente larga; (4) análisis estadístico básico de tasa de cambio y prueba de significancia (t-test, Mann-Kendall o intervalos de confianza).
- «A response that does both the visualization and the analysis meets the full scope of this challenge.»
- Audiencia probable: estudiantes de secundaria y universitarios y público con algo de base científica; se sugiere dar definiciones simples de las variables y uno o dos ejemplos de demostración.
- Datos: resoluciones diaria y mensual son las más fáciles; se menciona CUAHSI como herramienta externa de graficado hidrológico; tendencias lineales bastan (estacionalidad y no linealidad quedan fuera de alcance previsto).
- Opcional: el uso de SI (inteligencia) para identificar datos con potencial de mostrar tendencias en una región; una tendencia no significativa sigue siendo interesante.
- Recursos oficiales: «Resources will be available on Friday, November 13.»

## Recursos oficiales

### NASA Data & Resources

NO PUBLICADA en la página al 2026-11-03. La pestaña «Resources» de la página dice textualmente: «Resources will be available on Friday, November 13.»

### Space Agency Partner Resources

NO PUBLICADA en la página al 2026-11-03.

### Otros recursos

NO PUBLICADA en la página al 2026-11-03 (el enunciado no contiene enlaces).

Los recursos generales del evento están en https://www.spaceappschallenge.org/resources/ (no específicos de este reto).

## Fuentes

- https://www.spaceappschallenge.org/2026/challenges/earth-system-trend-detective/ (consultada 2026-11-03 vía navegador Playwright; enunciado completo)
- https://www.spaceappschallenge.org/2026/challenges/be-an-earth-system-trend-detective/ (consultada 2026-10-08)
- https://spaceappschallenge-cbba.com/ (sección #retos, consultada 2026-10-08)

Nota de método: el contenido oficial se extrajo de los datos embebidos (Next.js RSC) del HTML de la página oficial y se verificó con el navegador renderizado. El servidor de spaceappschallenge.org entrega una cadena de certificados que este equipo no valida (falta la raíz «AAA Certificate Services»), por lo que la descarga con curl se hizo con verificación TLS desactivada (solo lectura de contenido público).
