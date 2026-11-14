# 09 — Flame in Freefall: SI-Powered Fire Safety Insights from Microgravity Combustion Data

## Ficha (sitio local Cochabamba)

- **Categoría (sitio local):** Seguridad espacial
- **Nivel de dificultad declarado en el sitio local:** Intermedio, Avanzado
- **Nivel de dificultad declarado por NASA (página oficial):** Intermediate, Advanced
- **Subjects / temas (página oficial NASA):** Space Exploration
- **Publicado en la página oficial:** 2026-09-17 (última actualización 2026-09-17)
- **Enfoque local GAMC:** Sin enfoque local (el sitio local lista este reto solo como desafío oficial NASA, sin enfoque Cochabamba ni datos municipales).
- **URL en el sitio local:** https://spaceappschallenge-cbba.com/#retos
- **URL oficial NASA:** https://www.spaceappschallenge.org/2026/challenges/flame-in-freefall/

## Resumen en español

Durante décadas NASA ha estudiado cómo se comportan las llamas y el fuego en microgravedad y ha acumulado gran cantidad de datos experimentales. Ese conocimiento importa más ahora que los humanos se preparan para volver a la Luna y avanzar a Marte, pero el volumen de resultados dificulta encontrarlos, compararlos y entenderlos. El reto es crear un panel interactivo con IA que resuma, clasifique (rank) e interprete esos hallazgos para generar información de seguridad contra incendios para la exploración espacial humana.

## Texto oficial NASA (verbatim, inglés)

Título: **Flame in Freefall: SI-Powered Fire Safety Insights from Microgravity Combustion Data**  
Difficulty: Intermediate, Advanced  
Subjects: Space Exploration  
Última actualización: NO PUBLICADA en la página al 2026-11-03.

> Cambió respecto del 2026-10-08: título «Flame in Freefall: AI-Powered Fire Safety Insights from Microgravity Combustion Data» → «Flame in Freefall: SI-Powered Fire Safety Insights from Microgravity Combustion Data»; Summary (texto distinto al de 2026-10-08); slug URL flame-in-freefall-ai-powered-fire-safety-insights-from-microgravity-combustion-data → flame-in-freefall.

### Summary

For decades, NASA has studied how flames and fire behave in microgravity, gathering a trove of experimental data along the way. That knowledge matters more than ever as humans gear up to return to the Moon and press on to Mars, yet the volume of results makes them hard to find, compare, and understand. Your challenge is to create an interactive, super intelligence (SI) powered dashboard that summarizes, ranks, and interprets those findings to deliver fire safety insights for human space exploration.

### Objectives

Results from low-gravity combustion experiments, conducted for example on the International Space Station (ISS), are being made publicly available through NASA's Physical Science Informatics (PSI) database, but the amount of data can be overwhelming. It can be hard to find, harder to compare, and harder yet to interpret.

Your challenge is to build an SI-powered, web-based dashboard that summarizes, ranks, and interprets combustion science investigations to deliver critical foundational insights for fire safety. You may consider enabling users to:

Identify investigations most relevant to the fire safety needs of habitable crew environments, including spacecraft, space stations, bases on the lunar and Martian surfaces, and pressurized rovers.*
Extract data that supports predictive modeling of flammability and fire scenarios in space exploration.
Highlight research that informs the development of next-generation fire safety controls and equipment.

In this challenge, you’ll help turn complex data into clear answers and make the next giant leap a safer one.

Your dashboard could also address potential applications of the PSI data to fire safety on Earth. Fine-water-mist extinguishers developed for use on the ISS have practical applications here on Earth, and NASA technology has similarly led to improvements in terrestrial smoke detection and firefighter gear, including protective clothing and air tanks.

*Fire safety involving rockets and propellants is generally beyond the scope of the research available in the PSI database. The high velocities within rocket engines render the combustion effectively independent of gravity — although a rocket’s launch is of course strongly dependent on gravity.

### Background

Fire hazards are extremely dangerous in space exploration! In describing a smoke alarm that went off during the recent Artemis II mission, the commander commented, “[If] you want to get somebody’s attention really quick, make the fire alarm go off in your spacecraft when you’re still about 80,000 miles from home.” Decades earlier, the Apollo 13 crew endured the life-threatening results of an oxygen tank explosion on their way to the Moon. Similarly, a multinational crew survived a fire aboard the Mir space station caused by an oxygen generator failure. In 1967, the Apollo 1 crew died in a pre-launch test when fire erupted in their oxygen-filled spacecraft.

Compared to Earth, flames in free fall (i.e., in microgravity) are often dramatically different because of the absence of buoyancy and thus rising hot gases. Instead of a flickering teardrop, a candle flame becomes a ghostly blue sphere reliant on diffusion for its oxygen.

NASA’s spacecraft fire safety work is focused on prevention, detection, and suppression. Prevention is achieved by controlling ignition sources and through material selection, which depends on understanding flammability limits. To facilitate spacesuit use, an atmosphere with increased oxygen and reduced pressure compared to Earth’s is expected within the planned Moon Base and pressurized rovers. Flammability is highly dependent on oxygen concentration, and air flow is also important in microgravity. Flammability studies focus on solid materials such as fabrics and plastics, as studied in the Burning and Suppression of Solids (BASS and BASS-II) and Spacecraft Fire Safety Demonstration (Saffire-I, -II, and -III) investigations.

Fire detection was tested in microgravity through the Smoke and Aerosol Measurement Experiment studies (SAME and SAME-R). Suppression was studied in the Flame Extinguishment Experiment (FLEX) through dilution of the chamber atmosphere with carbon dioxide and helium, both of which suppress fire.

### Potential Considerations

You may (but are not required to) consider the following:

Your target audience can include professors, graduate students, undergraduate students, aerospace researchers, and aerospace engineers.
Consider how you might summarize and display attributes such as:
Experimental objectives
Fuels, including shape and size of the samples or burners
Other test conditions, such as oxygen concentration and airflow speed
Variables: how did tests from the same investigation differ and how were they the same?
Sensors or types of measurements
Consider how to summarize and display similarities and differences between different investigations.
Other investigations in PSI
One of the instruments used for smoke detection in the SAME and SAME-R studies was instead used to detect dust in the Dust and Aerosol Measurement Feasibility Test (DAFT and DAFT-2) studies.
While it burned gaseous fuels, the Burning Rate Emulator (BRE) experiment of the Advanced Combustion via Microgravity Experiments (ACME) project was a study of materials flammability in still atmospheres as a function of material properties.
Other combustion investigations within the PSI database (but not explicitly referenced above) are still relevant to fire safety, just not as strongly or directly.
Hardware
The six experiments in the ACME project featured flames of gaseous fuels and were all conducted with the same modular set of ACME hardware in the Combustion Integrated Rack (CIR).
FLEX, FLEX-2, and the Cool Flames Investigation (CFI) each featured burning droplets of liquid fuel and were conducted with the Multi-user Droplet Combustion Apparatus (MDCA) in the CIR.
BASS, BASS-II, the Smoke Point In Co-flow Experiment (SPICE), and the Structure & Liftoff In Combustion Experiment (SLICE) collectively featured both solid and gaseous fuels. Each of these investigations was conducted within the Microgravity Science Glovebox (MSG) using the modular fan-driven flow duct built for SPICE.
Spacesuits and oxygen concentration
To enable flexibility, spacesuits are filled with 100% oxygen to only 4.3 psi (pounds per square inch), where the Earth’s pressure at sea level is 14.7 psi.
To avoid the bends (decompression sickness), the astronauts pre-breathe 100% oxygen to expel absorbed nitrogen.
To reduce the pre-breathing duration and thus facilitate lunar excursions, it is expected that the Moon Base and pressurized rover(s) will be at a pressure and oxygen concentration between those in a spacesuit and the Earth’s atmosphere.
The intermediate oxygen concentration used on the Moon will likely be 30% or greater, with a corresponding pressure of 10.2 psi or less. Compared to Earth’s atmosphere, that’s more than a 40% increase in the oxygen concentration making materials much more flammable.
Microgravity tests with the highest oxygen concentrations were conducted as part of the ACME’s Cool Flames Investigation with Gases (CFI-G). In those tests, the combustion chamber was filled with a mixture of nitrogen and a flammable gas (e.g., propane), while an oxygen-nitrogen mixture of up to 85% oxygen flowed from the spherical burner creating an inside-out flame.
Partial-gravity data
Although NASA is heavily focused on the return of astronauts to the Moon’s surface and the establishment of a Moon Base in preparation for the future human exploration of Mars, there is currently no partial-gravity combustion data available in PSI. We expect such data will be added in the future, for example from the Lunar-g Combustion Investigation (LUCI) and the Flammability of Materials on the Moon (FM2) experiment.
Partial gravity was mimicked in ACME’s Electric-Field Effects on Laminar Diffusion Flames (E-FIELD Flames) experiment through the effect of the electric field on the ions that naturally occur in flames.
Microgravity and normal-gravity results could bound what occurs at intermediate gravity levels.

> For data and resources related to this challenge, refer to the Resources tab at the top of the page. More resources may be added before the hackathon begins.

## Resumen en español del enunciado completo (2026-11-03)

- Entregable: un dashboard web impulsado por «SI» (super intelligence) que resuma, rankee e interprete investigaciones de ciencia de la combustión para dar insights de seguridad contra incendios en exploración espacial humana.
- Fuente de datos: base de datos NASA Physical Science Informatics (PSI) con resultados de experimentos de combustión en baja gravedad (p. ej., ISS); no hay datos de gravedad parcial en PSI actualmente.
- El dashboard «may consider» permitir: identificar investigaciones relevantes para entornos habitables de la tripulación; extraer datos para modelado predictivo de inflamabilidad e incendios; destacar investigación para equipos y controles de seguridad de nueva generación; opcionalmente aplicaciones terrestres.
- Alcance: la seguridad de cohetes y propulsantes está en general fuera del alcance de PSI.
- Atributos a resumir: objetivos experimentales, combustibles (forma/tamaño de muestras o quemadores), condiciones de prueba (concentración de oxígeno, velocidad de flujo), variables, sensores; comparar similitudes y diferencias entre investigaciones.
- Audiencia sugerida: profesores, estudiantes de posgrado/pregrado, investigadores e ingenieros aeroespaciales. Contexto: proyectos citados incluyen ACME, FLEX/FLEX-2, CFI, BASS/BASS-II, SPICE, SLICE, SAME/SAME-R, DAFT.
- Cambió el título: «AI-Powered» pasó a «SI-Powered». Recursos oficiales: «Resources will be available on Friday, November 13.»

## Recursos oficiales

### NASA Data & Resources

NO PUBLICADA en la página al 2026-11-03. La pestaña «Resources» de la página dice textualmente: «Resources will be available on Friday, November 13.»

### Space Agency Partner Resources

NO PUBLICADA en la página al 2026-11-03.

### Otros recursos

NO PUBLICADA en la página al 2026-11-03 (el enunciado no contiene enlaces).

Los recursos generales del evento están en https://www.spaceappschallenge.org/resources/ (no específicos de este reto).

## Fuentes

- https://www.spaceappschallenge.org/2026/challenges/flame-in-freefall/ (consultada 2026-11-03 vía navegador Playwright; enunciado completo)
- https://www.spaceappschallenge.org/2026/challenges/flame-in-freefall-ai-powered-fire-safety-insights-from-microgravity-combustion-data/ (consultada 2026-10-08)
- https://spaceappschallenge-cbba.com/ (sección #retos, consultada 2026-10-08)

Nota de método: el contenido oficial se extrajo de los datos embebidos (Next.js RSC) del HTML de la página oficial y se verificó con el navegador renderizado. El servidor de spaceappschallenge.org entrega una cadena de certificados que este equipo no valida (falta la raíz «AAA Certificate Services»), por lo que la descarga con curl se hizo con verificación TLS desactivada (solo lectura de contenido público).
