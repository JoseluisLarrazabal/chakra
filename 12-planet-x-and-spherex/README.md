# 12 — Planet X and SPHEREx

## Ficha (sitio local Cochabamba)

- **Categoría (sitio local):** Astronomía
- **Nivel de dificultad declarado en el sitio local:** Avanzado
- **Nivel de dificultad declarado por NASA (página oficial):** Advanced
- **Subjects / temas (página oficial NASA):** Astrophysics, Planets & Moons, Software
- **Publicado en la página oficial:** 2026-09-17 (última actualización 2026-09-17)
- **Enfoque local GAMC:** Sin enfoque local (el sitio local lista este reto solo como desafío oficial NASA, sin enfoque Cochabamba ni datos municipales).
- **URL en el sitio local:** https://spaceappschallenge-cbba.com/#retos
- **URL oficial NASA:** https://www.spaceappschallenge.org/2026/challenges/planet-x-and-spherex/

## Resumen en español

Desde 2025, la misión SPHEREx de NASA mapea todo el cielo cada seis meses en 102 bandas de luz infrarroja cercana y devuelve imágenes de más de mil millones de objetos. Cometas, asteroides, estrellas, enanas marrones e incluso planetas nuevos se revelan al cambiar de posición entre imágenes, pero nadie puede revisar solo tantos datos. El reto es crear una herramienta web pública para mostrar imágenes del cielo de SPHEREx y facilitar que cualquiera vea rápidamente cómo cambian en el tiempo.

## Texto oficial NASA (verbatim, inglés)

Título: **Planet X and SPHEREx**  
Difficulty: Advanced  
Subjects: Astrophysics, Planets & Moons, Software  
Última actualización: NO PUBLICADA en la página al 2026-11-03.

### Summary

Since 2025, NASA’s SPHEREx mission has been mapping the entire sky every six months in 102 bands of near-infrared light, returning images of more than a billion objects. Comets, asteroids, stars, brown dwarfs, and even new planets reveal themselves by shifting position between images, but no one person can sift through all that data alone. Your challenge is to create a public-facing web tool to display images of the sky from SPHEREx mission, making it easy for anyone to quickly see how they change over time.

### Objectives

Your challenge is to create a public-facing web tool to display images of the sky from the SPHEREx mission, making it easy for anyone to quickly see how they change over time. Users will enter the coordinates of a patch of sky (Right Ascension and declination). Your tool will display a series of images of that patch like a little video, making it easy to spot moving objects.

Test your tool on Barnard’s Star, Epsilon Indi B (a pair of brown dwarfs orbiting a star), WISE 0855 (a fast-moving brown dwarf Right Ascension 08h55m10.831s, declination -7d14m42.53s), and variable stars RW Aurigae and R Draconis.

### Background

Asteroids and comets orbit around the Sun. Nearby stars march across the sky as they orbit around the Galaxy. The Earth orbits the Sun too, causing objects near us to change their apparent positions. Watching for these motions help us discover new astronomical objects and also help measure the distances to these objects. For example, the dwarf planet Pluto was discovered when an astronomer compared two images of the sky taken at different times and recognized that one point of light had shifted between images.

More recently, astronomers have mounted massive searches for nearby objects using this process with help from the public. Hundreds of thousands of volunteers have used this technique to discover asteroids, comets, stars and brown dwarfs—balls of gas too massive to be considered planets yet without enough mass to burn like stars. In fact, most of the known comets and brown dwarfs were discovered by volunteers in this manner through projects like [backyardworlds.org](http://backyardworlds.org/).

Since May 2025, NASA’s new SPHEREx mission has been returning unique data that could yield new discoveries. SPHEREx is mapping the whole sky once every six months in 102 bands of near-infrared light, making it uniquely sensitive to objects that are rich in hydrogen, water, carbon dioxide, carbon monoxide, and many other molecules. There will be too much data for any one person or even computer code to completely comprehend. There will be images of more than a billion objects - including brown dwarfs, quasars, comets, asteroids, stars, supernovae and galaxies - which often overlap or vary in brightness. We need your creative new tools to make the most of this treasure trove and help as many people as possible pitch in to make discoveries.

### Potential Considerations

You may (but are not required to) consider the following:

New SPHEREx data is arriving fast! Make sure to design a tool that’s easy to update with the latest data releases.
Think creatively about how to display those 102 infrared bands so users can take advantage of them to make new discoveries! For example, it may make sense to separately add together all the data taken by each of the six detector arrays to improve the signal-to-noise in the images you display. Extra kudos if your tool can generate spectra on the fly.
It may help users discover moving objects if they have the options to add together or subtract images taken at different times.
Let users choose the field of view! Larger fields of view can make it possible to track faster-moving sources, at the cost of longer data transfer times.
Users could benefit from having the option to overlay astronomical data from other telescopes, such as the Gaia mission or the WISE mission.
If you make it possible to query your tool by including coordinates in the URL, users will be able to easily embed it in other websites and projects.
It can be useful to display metadata, like contamination flags.
Consider looking for publicly available tools that may help in handling astronomical data, like the Astrophy tools, and in displaying astronomical data, like the Aladin tool developed by the Strasbourg Astronomical Data Center (CDS).

> For data and resources related to this challenge, refer to the Resources tab at the top of the page. More resources may be added before the hackathon begins.

## Resumen en español del enunciado completo (2026-11-03)

- Entregable: una herramienta web pública que muestre imágenes del cielo de la misión SPHEREx y facilite ver cómo cambian en el tiempo.
- Requisito de uso: el usuario ingresa coordenadas de un parche de cielo (ascensión recta y declinación) y la herramienta muestra una serie de imágenes del parche «like a little video» para detectar objetos en movimiento.
- Casos de prueba explícitos: Barnard's Star, Epsilon Indi B, WISE 0855 (RA 08h55m10.831s, Dec -7d14m42.53s) y las variables RW Aurigae y R Draconis.
- Datos: SPHEREx (mapea todo el cielo cada seis meses en 102 bandas de infrarrojo cercano desde mayo 2025); opcional superponer datos de Gaia o WISE. Herramientas citadas: Astropy y Aladin (CDS).
- Considerandos opcionales: diseño fácil de actualizar con nuevas entregas de datos, sumar/restar imágenes de distintas fechas, campo de visión elegible, espectros al vuelo (sumar datos de cada uno de los seis arreglos de detectores), coordenadas en la URL para incrustar, mostrar metadatos (flags de contaminación).
- Recursos oficiales: «Resources will be available on Friday, November 13.»

## Recursos oficiales

### NASA Data & Resources

NO PUBLICADA en la página al 2026-11-03. La pestaña «Resources» de la página dice textualmente: «Resources will be available on Friday, November 13.»

### Space Agency Partner Resources

NO PUBLICADA en la página al 2026-11-03.

### Otros recursos

Único enlace en el texto del enunciado (no en la pestaña Resources): [backyardworlds.org](http://backyardworlds.org/) (proyecto de ciencia ciudadana mencionado en Background).

Los recursos generales del evento están en https://www.spaceappschallenge.org/resources/ (no específicos de este reto).

## Fuentes

- https://www.spaceappschallenge.org/2026/challenges/planet-x-and-spherex/ (consultada 2026-11-03 vía navegador Playwright; enunciado completo)
- https://www.spaceappschallenge.org/2026/challenges/planet-x-and-spherex/ (consultada 2026-10-08)
- https://spaceappschallenge-cbba.com/ (sección #retos, consultada 2026-10-08)

Nota de método: el contenido oficial se extrajo de los datos embebidos (Next.js RSC) del HTML de la página oficial y se verificó con el navegador renderizado. El servidor de spaceappschallenge.org entrega una cadena de certificados que este equipo no valida (falta la raíz «AAA Certificate Services»), por lo que la descarga con curl se hizo con verificación TLS desactivada (solo lectura de contenido público).
