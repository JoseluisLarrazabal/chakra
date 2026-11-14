# 02 — Dancing with the SARs

## Ficha (sitio local Cochabamba)

- **Categoría (sitio local):** Ciencia de la Tierra
- **Nivel de dificultad declarado en el sitio local:** Intermedio, Avanzado
- **Nivel de dificultad declarado por NASA (página oficial):** Intermediate, Advanced
- **Subjects / temas (página oficial NASA):** Earth Science
- **Publicado en la página oficial:** 2026-09-17 (última actualización 2026-09-17)
- **Enfoque(s) local(es) GAMC:** 1 — «Alerta Temprana de Riesgos en Cuencas»
- **Datos locales (GAMC):** El sitio local indica, para cada enfoque, «Los datos locales para este enfoque se publicarán aquí cuando estén disponibles.» (datos NO publicados al 2026-10-08).
- **URL en el sitio local:** https://spaceappschallenge-cbba.com/#retos
- **URL oficial NASA:** https://www.spaceappschallenge.org/2026/challenges/dancing-with-the-sars/

### Enfoque local 1: Alerta Temprana de Riesgos en Cuencas

**Descripción corta (tarjeta):** Desarrolla un sistema de alerta temprana y un mapa predictivo de riesgos combinando datos NASA, SENAMHI, cartografía municipal, torrenteras del GAMC y 60 incidentes históricos reales.

**Tu desafío (texto del sitio local):**

Tu desafío es construir un sistema de alerta temprana y mapa predictivo de riesgos.

Combinarás los datos de lluvia acumulada (NASA GPM IMERG / CHIRPS) y humedad de suelo (NASA SMAP) con la telemetría en tierra del SENAMHI, el modelo de elevación del terreno (DEM) y las torrenteras del GAMC.

Utilizarás modelos hidro-meteorológicos para calcular la escorrentía y la saturación de la cuenca, integrando el análisis de cambios de superficie con radar (NISAR) y evaluando la precisión de tu modelo frente a un conjunto de validación (ground-truth) de 60 incidentes históricos reales del GAMC para activar alertas preventivas por distrito.

**Contexto municipal:**

Las lluvias intensas de corta duración (30 a 60 minutos) causan serios problemas en Cochabamba: inundaciones por desborde en la zona sur (Albarrancho, D9, D14) y deslizamientos en las laderas del norte (pie de monte del Tunari, D1, D2, D13).

Los satélites de la NASA miden la lluvia regional, la humedad del suelo y los cambios en la superficie (NISAR/SAR) desde el espacio, pero necesitan conectarse con telemetría en tierra del SENAMHI y la cartografía municipal para trasladar estas mediciones a escala de torrentera.

**Nota de participación:** Elegir este enfoque es opcional. Si tu equipo decide desarrollarlo, utiliza como referencia los objetivos, datos y requisitos técnicos definidos por el GAMC. Si prefieres otra aproximación, puedes continuar trabajando directamente sobre el desafío oficial de NASA.

> El enfoque local es opcional y no reemplaza ni modifica el desafío oficial. Texto copiado del sitio local https://spaceappschallenge-cbba.com/ (sección Desafíos) el 2026-10-08.

## Resumen en español

La superficie terrestre cambia continuamente por procesos naturales y actividad humana (pérdida de humedales, incendios forestales, terremotos, agricultura, movimiento de glaciares), pero esos cambios son difíciles de visualizar y comunicar. El reto es construir una aplicación interactiva que use datos de radar de la misión NISAR (NASA-ISRO Synthetic Aperture Radar) para rastrear y visualizar uno o más tipos de cambio de superficie en lugares de todo el mundo.

## Texto oficial NASA (verbatim, inglés)

Título: **Dancing with the SARs**  
Difficulty: Intermediate, Advanced  
Subjects: Earth Science  
Última actualización: NO PUBLICADA en la página al 2026-11-03.

### Summary

Earth's surface is an endless dance of natural processes and human activities, but these changes are often difficult to visualize, understand, and communicate. From wetland loss to forest wildfires, earthquakes, farming activities, glacier movement, and more, Earth is in a constant waltz of surface changes. Your challenge is to build an interactive application that uses radar remote sensing data from the NASA-ISRO Synthetic Aperture Radar (NISAR) mission to track and visualize one or more types of surface change at locations around the world.

### Objectives

On Earth's surface there is an endless dance of natural processes and human activities in constant motion, but these changes are often difficult to visualize, understand and communicate. Wetlands and floodplains are constantly extending and retracting; forest footprints are shrinking from deforestation and wildfires; agricultural lands transform their crop types and health, moisture is swelling and shrinking in soils; glaciers and sea ice are in a constant waltz; and land surfaces are deforming from earthquakes and coastal subsidence. All of these changes have important implications for ecosystems, water resources, agriculture and infrastructures, ultimately impacting local communities.

In this challenge, participants will build an interactive application that leverages radar remote sensing data from NISAR to track and visualize one or more types of surface changes, at locations around the world. Participants are encouraged to design intuitive tools and innovative visualizations, such as interactive change-detection maps, time-series animations, or dashboards, that make NISAR data accessible to a broad audience. The desired outcome is an open-source, user-friendly solution that translates complex radar observations into actionable insights, helping scientists, resource managers, educators, decision-makers, and the public better understand the patterns and rhythms of Earth’s surface at different time steps.

First, pick an interesting study area – this can be your hometown, a tropical wetland, ice sheet, forest wildfire, flooded neighborhood, volcano eruption, etc. - wherever the music calls you! Second, download freely available NISAR data using the list of resources provided. You may want to download supplemental data such as optical images or GIS (geographic information systems) layers to contextualize the SAR imagery. And lastly, present your findings in an interactive digital medium you prefer: a final report, video, presentation slides, story map - even an interpretive dance? Hypothesize the physical drivers behind what you see (or don’t see) in the SAR data. For example, if you are looking at the Amazon Rainforest, why might the vegetation change over time? Which polarizations highlight these changes on land and ice? What future applications of NISAR are possible?

### Background

Earth remote sensing helps us acquire information from a bird’s eye view. Space-borne and airborne instruments image the planet and contribute to Earth observations that help decision makers in lieu of or supplement their field surveys. The most common source of energy that these instruments use is from the Sun, which reflects from objects and surfaces on the ground back to the instrument. The amount of this energy varies by the wavelength within the electromagnetic spectrum, and we can use this spectral fingerprint to identify water, rocks/minerals, vegetation, etc. These instruments that utilize the Sun’s energy conduct passive remote sensing while radar instruments, such as those we’ll use in this challenge, conduct active remote sensing.

Active instruments emit and receive their own source of energy, and in the case of radar, operate in the microwave band of the electromagnetic spectrum. Radar instruments can be used to study forest structure, soil moisture, wetlands, ocean topography, sea ice, and more. In this challenge, we will download data from SAR (synthetic aperture radar) satellites. SAR “synthesizes” a long antenna by combining a sequence of acquisitions from its actual, shorter antenna to provide higher spatial resolution data. SAR instruments send out a pulse of energy which reacts with the Earth’s surface and is reflected back to the instrument. This collection can be done day or night and even in cloudy weather, which allows for critical data collection during disaster events like oil spills, wildfires, hurricanes, etc.

Radar data is most sensitive to two things: roughness and the dielectric constant. In other words, the radar images are more than just typical satellite images that you may see with your GPS app. This roughness information characterizes the backscatter from Earth’s surface and different polarizations and can tell us something about structure, geometry, and material properties. Since water has a high dielectric constant, SAR data also highlights water bodies, flood inundation, and soil moisture. SAR can also measure fine surface movement on the centimeter scale, such as for earthquakes and land subsidence.

### Potential Considerations

You may (but are not required to) consider the following:

Analyze NISAR data with different polarizations and/or different frequencies (from other sensors). Download data from different dates to show a time series and ancillary datasets (population, vegetation type, etc.) to contextualize the study area.
Show how human drivers (agriculture, industry, etc.) are impacting Earth’s natural resources.
Focus on compelling storytelling through data visualizations. Your project summary can be in any digital medium you prefer: a final report, video, presentation slides, story map, etc.
If you are familiar with your study area (e.g., it’s your hometown), you can provide personal context and stories for the SAR imagery.
Consider making your summary interactive (e.g., image sliders, web maps, etc.).

> For data and resources related to this challenge, refer to the Resources tab at the top of the page. More resources may be added before the hackathon begins.

## Resumen en español del enunciado completo (2026-11-03)

- Entregable: una aplicación interactiva que use datos de radar de la misión NASA-ISRO NISAR para rastrear y visualizar uno o más tipos de cambio superficial en lugares del mundo.
- Pasos propuestos: elegir un área de estudio (hometown, humedal, glaciar, incendio, inundación, volcán…); descargar datos NISAR gratuitos de la lista de recursos; opcionalmente sumar imágenes ópticas o capas GIS para contexto.
- Presentación libre en medio digital: informe final, video, diapositivas, story map, mapas de cambio, animaciones de series temporales o dashboards (incluso «an interpretive dance»).
- Debe plantear hipótesis sobre los impulsores físicos de lo observado (o no observado) y qué polarizaciones resaltan cambios en tierra y hielo, y aplicaciones futuras de NISAR.
- Resultado deseado: solución de código abierto y fácil de usar que traduzca observaciones de radar en información accionable.
- Opcional: distintas polarizaciones y/o frecuencias, series temporales con fechas distintas, datasets auxiliares (población, tipo de vegetación), impacto humano (agricultura, industria), storytelling y elementos interactivos (sliders, web maps).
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

- https://www.spaceappschallenge.org/2026/challenges/dancing-with-the-sars/ (consultada 2026-11-03 vía navegador Playwright; enunciado completo)
- https://www.spaceappschallenge.org/2026/challenges/dancing-with-the-sars/ (consultada 2026-10-08)
- https://spaceappschallenge-cbba.com/ (sección #retos, consultada 2026-10-08)

Nota de método: el contenido oficial se extrajo de los datos embebidos (Next.js RSC) del HTML de la página oficial y se verificó con el navegador renderizado. El servidor de spaceappschallenge.org entrega una cadena de certificados que este equipo no valida (falta la raíz «AAA Certificate Services»), por lo que la descarga con curl se hizo con verificación TLS desactivada (solo lectura de contenido público).
