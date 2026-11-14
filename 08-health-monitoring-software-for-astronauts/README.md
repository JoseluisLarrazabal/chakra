# 08 — Create Health Monitoring Software for Astronauts on Space Missions

## Ficha (sitio local Cochabamba)

- **Categoría (sitio local):** Salud espacial
- **Nivel de dificultad declarado en el sitio local:** Intermedio
- **Nivel de dificultad declarado por NASA (página oficial):** Intermediate
- **Subjects / temas (página oficial NASA):** Human Exploration, Software, Space Exploration
- **Publicado en la página oficial:** 2026-09-17 (última actualización 2026-09-17)
- **Enfoque local GAMC:** Sin enfoque local (el sitio local lista este reto solo como desafío oficial NASA, sin enfoque Cochabamba ni datos municipales).
- **URL en el sitio local:** https://spaceappschallenge-cbba.com/#retos
- **URL oficial NASA:** https://www.spaceappschallenge.org/2026/challenges/health-monitoring-software/

## Resumen en español

Las misiones de larga duración exponen a los astronautas a radiación espacial, aislamiento y confinamiento, gravedad alterada y un entorno cerrado hostil, lo que puede traer cambios inmunológicos, pérdida ósea, eventos cardiovasculares y problemas de salud conductual. En misiones largas, los astronautas asumen gran parte de la responsabilidad de detectar esos cambios en sí mismos. El reto es construir software de monitoreo de salud que reúna indicadores de salud y permita a los astronautas evaluar su estado y actuar en consecuencia.

## Texto oficial NASA (verbatim, inglés)

Título: **Create Health Monitoring Software for Astronauts on Space Missions**  
Difficulty: Intermediate  
Subjects: Human Exploration, Software, Space Exploration  
Última actualización: NO PUBLICADA en la página al 2026-11-03.

> Cambió respecto del 2026-10-08: slug URL create-health-monitoring-software-for-astronauts-on-space-missions → health-monitoring-software.

### Summary

Long-duration missions expose astronauts to space radiation, isolation and confinement, altered gravity, and a hostile closed environment, which can bring immune changes, bone loss, cardiovascular events, and behavioral health problems. On long missions, astronauts carry much of the responsibility for spotting these changes in themselves. Your challenge is to build a health monitoring software that gathers health indicators and enables astronauts to evaluate and act on the status of their health.

### Objectives

Your challenge is to create a visual tool that helps astronauts assess their own health during space missions and provides guidance on treatments and health improvements. You may consider gathering data from the user through any kind of input—keyboard text, mouse clicks, or camera images, for example. Any kind of data can be used, as long as it represents a health indicator, such as blood sugar levels in mg/dL or ultrasound images.

You can use NASA’s Human Research Program resources, along with the publicly available resources from other space agencies, to understand how spaceflight hazards affect human health, and to decide which indicators are useful and how they can support a quick assessment. Which measurements can be performed in space? Why is an exam needed? How do spaceflight hazards affect these health indicators? When might a result warrant attention from the crew or from flight surgeons on the ground? What actions can be taken to prevent a critical health condition? These are questions worth considering as you develop your solution.

User interface design plays an important role in presenting metrics and diagnosis clearly. You may consider taking advantage of animations and interactivity to present the information. For example, the software could display a human figure where each part of the body is clickable and displays information about its function and health status.

### Background

With rising investment in spacecraft technology and research, space missions have become more ambitious. NASA’s Artemis program recently accomplished a crewed lunar flyby, and NASA and others have plans to send humans to Mars in the future. With increasingly longer missions, astronauts will be more exposed to the hostile space environment, which brings both physical and mental health risks.

NASA’s Human Research Program has mapped the five hazards of human spaceflight, which are space radiation, isolation and confinement, distance from Earth, gravity fields, and hostile closed environments. These hazards can contribute to health problems such as immune system changes, bone density loss, cardiovascular events, inadequate nutrition, behavioral health conditions, and others. Astronauts must be capable of making health assessments on themselves during a mission, to prevent and treat health problems that may arise. Some useful health indicators are blood pressure, heart rate, blood sugar, body temperature, daily sleep hours, and mood.

### Potential Considerations

You may (but are not required to) consider the following:

Your tool could provide health insights for astronauts in different environments, such as a spacecraft, a space station, a rover, or a base on another planet or moon.
Your tool could prompt astronauts to take measurements or complete specific actions from time to time as a part of the mission routine.
Your tool could include the following features:
A gamification system to help astronauts engage with tasks that support their health
Dynamic charts that show how astronaut’s health indicators change over time
Color coding that helps the astronaut interpret the status of a health indicator at a glance
Do not assume that astronauts know everything about how to assess their health. Your tool could provide simple instructions and explanations covering measurements, health indicators, and risks.

> For data and resources related to this challenge, refer to the Resources tab at the top of the page. More resources may be added before the hackathon begins.

## Resumen en español del enunciado completo (2026-11-03)

- Entregable: una herramienta visual que ayude a los astronautas a evaluar su propia salud en misión y dé orientación sobre tratamientos y mejoras de salud.
- Entrada de datos libre (texto, clics, imágenes de cámara, etc.), siempre que represente un indicador de salud (p. ej., glucosa en mg/dL o imágenes de ultrasonido).
- Fuentes sugeridas: recursos del NASA Human Research Program y de otras agencias espaciales para decidir qué indicadores son útiles; preguntas guía: qué se puede medir en el espacio, cuándo un resultado requiere atención del equipo o de cirujanos de vuelo, qué acciones previenen una condición crítica.
- Presentación: métricas y diagnóstico claros; se sugieren animaciones e interactividad (p. ej., figura humana con partes clicables que muestran función y estado de salud).
- Opcional: considerar distintos entornos (nave, estación, rover, base), recordatorios de mediciones periódicas, gamificación, gráficos dinámicos de tendencias, codificación por colores e instrucciones simples (no asumir que el astronauta sabe evaluar su salud).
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

- https://www.spaceappschallenge.org/2026/challenges/health-monitoring-software/ (consultada 2026-11-03 vía navegador Playwright; enunciado completo)
- https://www.spaceappschallenge.org/2026/challenges/create-health-monitoring-software-for-astronauts-on-space-missions/ (consultada 2026-10-08)
- https://spaceappschallenge-cbba.com/ (sección #retos, consultada 2026-10-08)

Nota de método: el contenido oficial se extrajo de los datos embebidos (Next.js RSC) del HTML de la página oficial y se verificó con el navegador renderizado. El servidor de spaceappschallenge.org entrega una cadena de certificados que este equipo no valida (falta la raíz «AAA Certificate Services»), por lo que la descarga con curl se hizo con verificación TLS desactivada (solo lectura de contenido público).
