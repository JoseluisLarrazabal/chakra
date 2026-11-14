# 07 — Lunar Landing Site Navigator

## Ficha (sitio local Cochabamba)

- **Categoría (sitio local):** Exploración lunar
- **Nivel de dificultad declarado en el sitio local:** Intermedio, Avanzado
- **Nivel de dificultad declarado por NASA (página oficial):** Intermediate, Advanced
- **Subjects / temas (página oficial NASA):** Human Exploration, Moon, Software, Space Exploration
- **Publicado en la página oficial:** 2026-09-17 (última actualización 2026-09-17)
- **Enfoque local GAMC:** Sin enfoque local (el sitio local lista este reto solo como desafío oficial NASA, sin enfoque Cochabamba ni datos municipales).
- **URL en el sitio local:** https://spaceappschallenge-cbba.com/#retos
- **URL oficial NASA:** https://www.spaceappschallenge.org/2026/challenges/lunar-landing-site-navigator/

## Resumen en español

Las misiones al polo sur lunar enfrentan condiciones extremas de iluminación y comunicación, y planificarlas exige coordinación entre equipos de ciencia e ingeniería. Existen herramientas para determinar las posiciones del Sol y la Tierra en sitios de alunizaje candidatos, pero sus interfaces complicadas dificultan evaluar la información crítica con eficiencia. El reto es crear una herramienta o aplicación intuitiva que permita a planificadores de misión, educadores y público comparar sitios y fechas rápidamente, visualizando las posiciones del Sol y la Tierra respecto al horizonte para evaluar el potencial de generación de energía y las ventanas de comunicación directa con la Tierra.

## Texto oficial NASA (verbatim, inglés)

Título: **Lunar Landing Site Navigator**  
Difficulty: Intermediate, Advanced  
Subjects: Human Exploration, Moon, Software, Space Exploration  
Última actualización: NO PUBLICADA en la página al 2026-11-03.

> Cambió respecto del 2026-10-08: título «CLPS Lunar Mission Browser» → «Lunar Landing Site Navigator»; slug URL clps-lunar-mission-browser → lunar-landing-site-navigator.

### Summary

Missions to the Moon’s south pole face extreme lighting and communication constraints, and planning them takes careful coordination between science and engineering teams. Tools for determining Sun and Earth positions at candidate landing sites exist, but their complicated interfaces make it difficult to evaluate critical information with efficiency. Your challenge is to create an intuitive tool or application that lets mission planners, educators, and the public compare landing sites and dates quickly, visualizing Sun and Earth positions relative to the horizon to assess power generation potential and direct-to-Earth communication windows.

### Objectives

Your challenge is to create a tool or application that enables rapid evaluation of lunar landing site options. Your solution may include:

Interactive site selection and comparison: You may consider allowing users to choose from a curated list of notable landing sites – such as past Apollo missions, future CLPS mission targets, targets of other commercial lunar missions, or landing sites from other countries' lunar programs – as well as the ability to input custom lunar coordinates. You may also consider enabling side-by-side or sequential comparison of multiple sites to help users quickly assess trade-offs.
Date and time flexibility: You may consider allowing users to select landing dates and times, and providing tools to explore how conditions change across different lunar days or seasons. This enables users to understand how mission schedule adjustments affect feasibility.
Sun and Earth position visualization: Display the positions of the Sun and Earth relative to the horizon at a selected landing site on a chosen date. You may consider showing how much time remains before sunset or Earthset, as this directly impacts mission operations and power generation windows.
Power and communication assessment: You may consider highlighting key metrics such as solar elevation angle (which affects power generation efficiency), duration of sunlight, and Earth visibility windows. These metrics help mission planners quickly assess whether a site-date combination is viable.
Multiple visualization approaches: You may explore 2D maps, 3D surface visualizations, or other creative representations that help users understand the spatial relationships between the landing site, Sun, and Earth.
Temporal dynamics: You may consider creating animations or timeline views that show how Sun and Earth positions change over a lunar day or across multiple days, helping users understand the duration and timing of operational windows.
Accessibility across skill levels: Your tool could serve mission planners seeking detailed technical information for rapid decision-making, as well as educators and the general public curious about why the Moon presents such distinct engineering challenges.

You are encouraged to be creative in how you present this information. Your solution might be a web application, a mobile app, an interactive visualization, an educational game, or another format entirely — as long as it makes rapid site evaluation clear and efficient.

### Background

NASA’s Commercial Lunar Payload Services (CLPS) program and other lunar missions depend on careful selection of landing sites and dates that balance the needs of both science and engineering teams. One of the most significant challenges in this process is understanding the local lighting and communication environment at a potential landing site. The position of the Sun determines power availability for solar arrays and thermal conditions for equipment, while the position of Earth determines whether direct communication is possible without relay satellites.

This challenge is particularly acute at the Moon's south pole, where many future missions are planned due to the presence of water ice and other scientifically valuable resources. The south pole's geometry creates extreme variations in solar illumination and Earth visibility across different lunar days and seasons. Small changes in landing location or date can dramatically affect both power generation potential and communication windows, making rapid site evaluation critical.

In practice, mission development rarely proceeds on a fixed timeline. Hardware development challenges, launch delays, or other factors often force mission planners to reconsider their original landing date and location. When this happens, engineers need to quickly evaluate alternative sites in the same region, or alternative dates at the same site, to understand how these changes impact mission feasibility. A tool that enables rapid, intuitive comparison of multiple scenarios would accelerate this decision-making process and help teams identify viable alternatives when constraints shift.

Tools that provide this information — such as NASA's Quickmap, Moon Trek, and the JPL Horizons System — are built for detailed analysis and are often difficult for non-specialists to use effectively for rapid scenario comparison. Evaluating each site-data combination means navigating multiple interfaces and interpreting raw data. This leaves a gap between the technical data available and the accessible tools needed to support agile mission planning. An intuitive interface that translates complex ephemeris and topographic data into clear, comparable visualizations could help bridge that gap.

### Potential Considerations

You may (but are not required to) consider the following:

Technical approach:

Ephemeris data – the positions and motions of celestial bodies – can be calculated using tools like the JPL Horizons System, or you may consider using pre-computed datasets.
Lunar topography data from sources like the Lunar Orbiter Laser Altimeter (LOLA) can help create realistic surface visualizations and accurate horizon calculations.
Consider how to handle the Moon's lack of atmosphere when calculating horizon positions. Without atmospheric refraction, the horizon is determined by local terrain and the edge of the lunar sphere as seen from the landing site.
Solar elevation angle is a key metric for power generation, and you may consider calculating and displaying this prominently.

User experience:

Your interface could prioritize rapid scenario comparison, allowing mission planners to evaluate multiple site-date combinations efficiently.
Consider how to clearly communicate time remaining before sunset or Earthset, as this is critical operational information.
Think about how to make the extreme differences between lunar and terrestrial conditions apparent—they can be compelling when visualized effectively.
You may consider features that help users understand why small location or date changes have large impacts on mission feasibility.

Data and accuracy:

Consider accounting for the Moon's actual topography, as terrain elevation can significantly affect horizon positions and visibility windows.
Consider whether your tool will account for factors like Earth's libration (wobble) or the Moon's orbital variations.
South pole terrain is particularly complex, and you may consider how to represent steep slopes and deep craters that create extreme shadow conditions.

Engagement and impact:

Your solution could support mission planners in coordinating between science and engineering teams during mission development.
It could help teams respond quickly when schedule changes or hardware development challenges require landing date or location adjustments.
It could also serve as an educational tool to help students and the public understand lunar exploration challenges and why mission planning is so complex.

> For data and resources related to this challenge, refer to the Resources tab at the top of the page. More resources may be added before the hackathon begins.

## Resumen en español del enunciado completo (2026-11-03)

- CAMBIO: la página oficial ahora se titula «Lunar Landing Site Navigator» (antes «CLPS Lunar Mission Browser») y el slug es lunar-landing-site-navigator.
- Entregable: una herramienta o aplicación intuitiva para planificadores de misión, educadores y público que compare rápidamente sitios y fechas de aterrizaje, visualizando posiciones del Sol y la Tierra respecto al horizonte (generación de energía y ventanas de comunicación directa con la Tierra).
- Contexto: misiones al polo sur lunar con restricciones extremas de iluminación y comunicación; las herramientas existentes tienen interfaces complicadas.
- Posibles funciones (todas «may consider»): lista curada de sitios (Apolo, CLPS, otras misiones comerciales o de otros países) más coordenadas personalizadas; comparación entre sitios; selección de fecha/hora; tiempo restante hasta puesta de Sol o de Tierra; elevación solar, duración de luz solar y ventanas de visibilidad de la Tierra; mapas 2D/3D; animaciones/timelines de un día lunar.
- Datos/herramientas citados: efemérides con JPL Horizons System (o datasets precalculados); topografía lunar LOLA; considerar ausencia de refracción atmosférica, libración y orografía del polo sur.
- Formato libre: aplicación web, móvil, visualización interactiva, juego educativo u otro, mientras haga clara y eficiente la evaluación rápida de sitios.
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

- https://www.spaceappschallenge.org/2026/challenges/lunar-landing-site-navigator/ (consultada 2026-11-03 vía navegador Playwright; enunciado completo)
- https://www.spaceappschallenge.org/2026/challenges/clps-lunar-mission-browser/ (consultada 2026-10-08)
- https://spaceappschallenge-cbba.com/ (sección #retos, consultada 2026-10-08)

Nota de método: el contenido oficial se extrajo de los datos embebidos (Next.js RSC) del HTML de la página oficial y se verificó con el navegador renderizado. El servidor de spaceappschallenge.org entrega una cadena de certificados que este equipo no valida (falta la raíz «AAA Certificate Services»), por lo que la descarga con curl se hizo con verificación TLS desactivada (solo lectura de contenido público).
