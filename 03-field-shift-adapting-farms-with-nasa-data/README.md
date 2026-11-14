# 03 — Field Shift: Adapting Farms with NASA Data

## Ficha (sitio local Cochabamba)

- **Categoría (sitio local):** Agricultura y clima
- **Nivel de dificultad declarado en el sitio local:** Intermedio, Avanzado
- **Nivel de dificultad declarado por NASA (página oficial):** Intermediate, Advanced
- **Subjects / temas (página oficial NASA):** Arts & Multimedia, Earth Science, Software
- **Publicado en la página oficial:** 2026-09-17 (última actualización 2026-09-17)
- **Enfoque(s) local(es) GAMC:** 1 — «Agrotecnología y Gestión del Agua para Agricultores»
- **Datos locales (GAMC):** El sitio local indica, para cada enfoque, «Los datos locales para este enfoque se publicarán aquí cuando estén disponibles.» (datos NO publicados al 2026-10-08).
- **URL en el sitio local:** https://spaceappschallenge-cbba.com/#retos
- **URL oficial NASA:** https://www.spaceappschallenge.org/2026/challenges/adapting-farms-with-nasa-data/

### Enfoque local 1: Agrotecnología y Gestión del Agua para Agricultores

**Descripción corta (tarjeta):** Desarrolla un Sistema de Apoyo a la Decisión que combine SMAP, GPM IMERG, NASA POWER y proyecciones meteorológicas complementarias para apoyar la gestión hídrica agrícola en Cochabamba.

**Tu desafío (texto del sitio local):**

Tu desafío es desarrollar un Sistema de Apoyo a la Decisión (DSS) que traduzca los datos satelitales de la NASA (SMAP) en recomendaciones sencillas para el campo.

Combinarás la humedad del suelo de la NASA (SMAP), la precipitación en tiempo casi real (GPM IMERG) y la serie histórica de radiación solar y temperatura (NASA POWER) para calcular el balance hídrico y la evapotranspiración según los requerimientos de cultivos locales.

Tu plataforma o bot debe permitir a los agricultores consultar el riesgo hídrico por parcela, integrar proyecciones meteorológicas a 7–14 días a partir de fuentes abiertas complementarias, y emitir alertas a las asociaciones de regantes y al GAMC para optimizar la gestión de la red de canales y prevenir anegamiento.

**Contexto municipal:**

En los lugares agrícolas como Valles y zonas periurbanas de Cochabamba —como La Maica, Distrito 9 y Distrito 13—, los pequeños productores sufren pérdidas por sequías imprevistas o lluvias intensas que desbordan los canales de riego.

Elegir qué sembrar y cuándo regar suele hacerse por intuición o costumbre, sin aprovechar la información agroclimática disponible.

**Nota de participación:** Elegir este enfoque es opcional. Si tu equipo decide desarrollarlo, utiliza como referencia los objetivos, datos y requisitos técnicos definidos por el GAMC. Si prefieres otra aproximación, puedes continuar trabajando directamente sobre el desafío oficial de NASA.

> El enfoque local es opcional y no reemplaza ni modifica el desafío oficial. Texto copiado del sitio local https://spaceappschallenge-cbba.com/ (sección Desafíos) el 2026-10-08.

## Resumen en español

Agricultores de todo el mundo enfrentan cambios de temperatura y lluvia, escasez de agua, clima extremo y deterioro del suelo, lo que dificulta elegir rotaciones de cultivos que protejan los campos, conserven agua y den resiliencia a largo plazo. El reto es crear una herramienta de apoyo a decisiones que use observaciones de la Tierra de NASA junto con información local de suelo, características de los cultivos y prioridades de los agricultores, para explorar estrategias de rotación que fortalezcan la salud del suelo y adapten las fincas a condiciones cambiantes.

## Texto oficial NASA (verbatim, inglés)

Título: **Field Shift: Adapting Farms with NASA Data**  
Difficulty: Intermediate, Advanced  
Subjects: Arts & Multimedia, Earth Science, Software  
Última actualización: NO PUBLICADA en la página al 2026-11-03.

> Cambió respecto del 2026-10-08: slug URL field-shift-adapting-farms-with-nasa-data → adapting-farms-with-nasa-data.

### Summary

Farmers around the world navigate shifting temperatures, changing rainfall patterns, water shortages, extreme weather, and declining soil health. These pressures make it difficult to choose crop rotations that protect fields, conserve water, and support long‑term resilience. Your challenge is to create a decision‑support tool that uses NASA Earth observations along with local soil information, crop characteristics, and farmer priorities to help farmers explore rotation strategies that could strengthen soil health and adapt their farms to changing conditions.

### Objectives

You may consider combining NASA Earth observations with local agricultural information to create an app, model, interactive map, or other decision‑support tool. The goal is to help farmers explore crop‑rotation options that may improve soil health and strengthen resilience to changing weather and water conditions.

You may explore NASA datasets such as SMAP, ECOSTRESS, GPM, Landsat, MODIS, NASA POWER, GRACE and GRACE‑FO, and SRTM or other NASA elevation products. Using these datasets, you may analyze patterns in temperature, heat stress, rainfall, soil moisture, evaporation, frost risk, extreme precipitation, vegetation stress, and long‑term water trends. You may also consider local soil information, crop characteristics, and farmer priorities—such as water use, forage value, nitrogen‑fixing potential, erosion reduction, organic matter improvement, or market suitability.

Your tool may highlight times when fields are typically bare, seasons when current crops appear more vulnerable, or opportunities for rotations that could interrupt pest cycles, reduce water demand, improve infiltration, or add supplemental income. You may compare at least three rotation strategies, including the existing rotation. For each strategy, you may explain why it was suggested, what evidence supports it, what benefits it may offer, where information gaps exist, and any risks that would need local review by farmers or agricultural experts.

The intended outcome is a supportive tool — one that helps identify patterns and possibilities, but does not replace farmer judgment or local agricultural expertise.

### Background

Farmers face increasingly complex decisions as temperatures shift, rainfall becomes less predictable, and soil health declines across many regions. Water shortages, erosion, nutrient depletion, and extreme weather events add further uncertainty. Selecting new crops to add to a rotation can be difficult, because a crop that improves soil health in one place may consume too much water, introduce disease, conflict with local markets, or fall outside expected growing seasons somewhere else.

This challenge is inspired in part by multigenerational farming experience — many families have lived through seasons where better tools for tracking changing conditions could have helped identify healthier, more resilient rotation choices. Today, NASA’s long‑term environmental datasets offer new ways to understand local growing conditions, and SI techniques open opportunities to translate that data into practical, farmer‑friendly insights.

### Potential Considerations

You may (but are not required to) consider the following:

Understanding Conditions & Data

Explore how changes in temperature, soil moisture, rainfall, evaporation, and vegetation stress relate to crop vulnerability and soil health.
Consider explaining scientific terms such as evapotranspiration, soil moisture anomalies, vegetation indices (e.g., NDVI), frost risk, and water‑balance indicators.
Clarify how satellite observations differ from ground‑based measurements, and how combining both may improve accuracy.

SI, Modeling, and Data Fusion

You may compare different SI or statistical approaches for identifying patterns in historical climate and soil conditions.
Consider how SI could highlight seasonal transitions, bare‑field periods, or times when current crops show increased stress.
Explain how the model interprets uncertainty and where local expertise would be needed to validate results.
You may consider harmonizing datasets with different spatial and temporal resolutions by downsampling, aggregating, or resampling them to a common analysis grid. Harmonizing resolution can help the SI combine SMAP soil moisture, ECOSTRESS land‑surface temperature, GPM precipitation, Landsat/MODIS vegetation indices, GEDI biomass, and soil datasets into coherent features that support clear, explainable rotation‑strategy comparisons.

Rotation Strategy Exploration

Compare rotation scenarios by examining nutrient cycling, erosion risk, organic matter contributions, pest‑cycle disruption, water use, forage potential, or market considerations.
You may consider mapping which rotation ideas best align with farmer priorities—such as conserving water, generating supplemental income, or improving soil structure.
Include brief explanations of how nitrogen‑fixing crops, cover crops, deep‑rooting crops, or drought‑tolerant crops contribute to long‑term soil health.

Geospatial Mapping & Visualization

Consider whether interactive maps could help users explore trends over time such as long‑term soil moisture, heat waves, or water‑storage declines.
Explore ways to visualize field‑level vulnerabilities (e.g., zones of erosion risk, water stress hotspots, frost‑prone areas).
You may include optional add‑ons such as timelines, overlays comparing datasets, or scenario sliders that adjust rainfall or temperature patterns.

Farmer‑Centered Design

Consider how to make the tool easily interpretable for farmers who may have limited technical or geospatial experience.
Think about ways to allow farmers to input their own priorities or constraints, such as water availability, equipment limitations, or market preferences.
Share reminders that the tool is intended to support—not replace—local expertise, and highlight where human judgment is particularly important.

> For data and resources related to this challenge, refer to the Resources tab at the top of the page. More resources may be added before the hackathon begins.

## Resumen en español del enunciado completo (2026-11-03)

- Entregable: una herramienta de apoyo a decisiones (app, modelo, mapa interactivo u otra) que use observaciones terrestres de NASA más información local de suelo, características de cultivos y prioridades del agricultor para explorar rotaciones de cultivos.
- La herramienta «puede comparar al menos tres estrategias de rotación, incluida la rotación existente»; por cada una: por qué se sugiere, qué evidencia la respalda, beneficios, vacíos de información y riesgos que requieren revisión local de agricultores/expertos.
- Datasets NASA mencionados (opcionales, «may explore»): SMAP, ECOSTRESS, GPM, Landsat, MODIS, NASA POWER, GRACE y GRACE-FO, SRTM u otros productos de elevación NASA; en considerandos también GEDI (biomasa) y datasets de suelo.
- Variables a analizar: temperatura, estrés térmico, lluvia, humedad del suelo, evaporación, riesgo de heladas, precipitación extrema, estrés de vegetación y tendencias hídricas de largo plazo.
- Resultado previsto: una herramienta de apoyo que identifique patrones y posibilidades pero «does not replace farmer judgment or local agricultural expertise»; debe recordarlo explícitamente.
- Considerandos opcionales: armonizar datasets de distinta resolución a una grilla común, explicar incertidumbre del modelo, mapas interactivos/timelines/deslizadores de escenarios, y permitir al agricultor ingresar prioridades y restricciones (agua, equipos, mercado).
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

- https://www.spaceappschallenge.org/2026/challenges/adapting-farms-with-nasa-data/ (consultada 2026-11-03 vía navegador Playwright; enunciado completo)
- https://www.spaceappschallenge.org/2026/challenges/field-shift-adapting-farms-with-nasa-data/ (consultada 2026-10-08)
- https://spaceappschallenge-cbba.com/ (sección #retos, consultada 2026-10-08)

Nota de método: el contenido oficial se extrajo de los datos embebidos (Next.js RSC) del HTML de la página oficial y se verificó con el navegador renderizado. El servidor de spaceappschallenge.org entrega una cadena de certificados que este equipo no valida (falta la raíz «AAA Certificate Services»), por lo que la descarga con curl se hizo con verificación TLS desactivada (solo lectura de contenido público).
