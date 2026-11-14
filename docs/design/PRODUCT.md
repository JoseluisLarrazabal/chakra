# CHAKRA — producto, marca y brief de diseño

Fuente de verdad de diseño. Decidido el 2026-11-14 (plan: [plan-ui-ux-chakra.md](../plan-ui-ux-chakra.md)).
La expresión visual final (logo, paleta, tipografía) sale del bake-off y se registra en `DESIGN.md`.

## Qué es

Herramienta de apoyo a decisiones para agricultores de los valles de Cochabamba (La Maica,
Distrito 9, Distrito 13). Compara la rotación de cultivos que el agricultor ya usa con otras dos,
usando un balance de agua diario (FAO-56) alimentado con datos de la NASA. Muestra cuánto acierta
el modelo frente al satélite SMAP y avisa al municipio (GAMC) y a los regantes del riesgo de agua
a 7–14 días. Apoya la decisión; no reemplaza al agricultor ni al técnico.

## Marca

- **Nombre:** CHAKRA. *Chakra* es «parcela cultivada» en quechua.
- **Descriptor obligatorio en la primera aparición:** «CHAKRA · rotaciones de cultivo con datos de
  la NASA». En inglés: «Chakra, Quechua for a farm plot».
- **Promesa:** antes de sembrar, compare su rotación con otras dos y vea cuál aguanta mejor un año
  seco, con lo que sabemos y lo que no.
- **Pilares:** claro · honesto · con evidencia · local.
- **Lo que no es:** panel SaaS verde genérico, estética espacial oscura, gradientes púrpura,
  emojis como iconos, tablero de tarjetas KPI iguales sin jerarquía.
- **Marca mínima:** wordmark + símbolo legible a 16 px (favicon, avatar del bot de Telegram).

## Usuarios (orden de prioridad)

| Usuario | Contexto | Qué necesita |
|---|---|---|
| Agricultor / regante | Móvil, al sol, poca práctica digital, parcela menor a 1 ha | Saber qué rotación le conviene y por qué, sin tecnicismos |
| Técnico GAMC | Escritorio | Ver zonas en riesgo y mandar alertas |
| Juez | Demo proyectada, pocos minutos | Entender el valor y encontrar la validación en un clic |

Dispositivo, alfabetización y conectividad del agricultor son supuestos del equipo, no datos medidos.

## Voz

- Trato de «usted». Frases cortas. Un dato por frase. Unidad siempre visible.
- Primero qué hacer, después por qué.
- Se dice lo que no se sabe: «No tenemos dato de su suelo. Pregunte a un técnico».
- Sin siglas en la vista del agricultor.

| Término técnico | En la interfaz |
|---|---|
| ETc / evapotranspiración del cultivo | Agua que pide el cultivo |
| Déficit hídrico | Falta de agua |
| Balance hídrico | Cuenta del agua: lo que llueve menos lo que el cultivo pide |
| Suelo desnudo | Tierra sin cultivo |
| Fijación de nitrógeno | Abona la tierra |
| Incertidumbre | Qué tan seguros estamos |
| Celda de 10 km | Dato de la zona, no de su parcela |
| Año seco / normal / húmedo | Año seco / año normal / año lluvioso |

## Arquitectura de información

| Ruta | Pantalla | Dispositivo | Qué se ve primero |
|---|---|---|---|
| `/` | Mi chacra: zona → rotación actual → prioridades | Móvil | Un paso por pantalla |
| `/comparar` | 3 tarjetas de estrategia (la actual + 2) | Móvil | Veredicto de una línea |
| `/calendario` | Año agrícola × cultivo | Móvil | Meses de tierra sin cultivo |
| `/confianza` | Modelo contra SMAP + límites | Ambos | Una frase: cuánto acierta |
| `/municipio` | Mapa de riesgo por zona, hoy y 7–14 días, alertas | Escritorio | Zonas en riesgo alto |
| Bot Telegram | Plantillas de alerta | Chat | Qué hacer, luego por qué |

Navegación: barra inferior de 4 pestañas en móvil (Mi chacra, Comparar, Calendario, Confianza);
`/municipio` con barra lateral en escritorio; selector de idioma en la cabecera.

### Tarjeta de estrategia

1. Veredicto de una línea y posición según las prioridades del agricultor.
2. Tres indicadores: agua, helada, tierra sin cultivo. Cada uno con icono + palabra + color.
3. Desplegable: por qué · evidencia (número + fuente) · beneficios · lo que no sabemos ·
   «revisar con técnico local».

Selector de tipo de año (seco / normal / lluvioso) sobre las tres tarjetas.

## Reglas de diseño (obligatorias en las dos propuestas)

- Una acción principal por pantalla. Veredicto antes que números, números antes que gráficos.
- El riesgo nunca va solo por color: icono + palabra + patrón. Nada de rojo/verde como único canal.
- Texto de 16 px o más. Contraste 7:1 en la vista del agricultor, mínimo 4,5:1 en el resto.
  Objetivos táctiles de 44 px con 8 px de separación.
- Tema claro (uso al sol).
- En móvil, lista antes que mapa. El mapa es protagonista solo en `/municipio`, con 3 niveles
  discretos, leyenda con texto y tabla alternativa.
- Incertidumbre y fuente siempre alcanzables en segundo nivel.
- Todo dato simulado lleva «dato de ejemplo». La fecha del último dato siempre visible.
- Escala a la vista: «dato de la zona (~10 km), no de su parcela». Estado «sin dato» para suelo.
- Recordatorio fijo: la herramienta apoya, no reemplaza el criterio del agricultor ni del técnico.
- Ayuda de una frase al tocar un término (helada, cuenta del agua).
- Iconos SVG de un solo set. Sin emojis.
- «NASA» solo como texto y como fuente de datos. Nunca su logo, bandera ni identificadores de
  misión (regla oficial del evento).
- Cada número muestra de qué dato NASA sale (SMAP, IMERG, POWER): el criterio Relevance lo premia.
- Sin fotos ni imágenes de personas menores de 18 años.

## Punto de partida visual (lookup `ui-ux-pro-max`, 2026-11-14)

- Estilo: Organic Biophilic + Accessible & Ethical.
- Paletas candidatas: agro (`#15803D`, `#A16207`, fondo `#F0FDF4`, texto `#14532D`) y agua
  (`#0284C7`, `#0891B2`, fondo `#F0F9FF`, texto `#0F172A`). La escala de riesgo la define cada propuesta.
- Tipografías candidatas: Atkinson Hyperlegible, o Lexend + Source Sans 3.
- Gráficos: calendario en barras de rango por cultivo con franjas de riesgo; cuenta del agua como
  línea con banda de confianza; comparación en tarjetas y barras, no radar.

Son candidatos, no mandato: cada propuesta puede apartarse si lo justifica.

## Contenido de ejemplo (el mismo en las dos propuestas)

Todo es **dato de ejemplo**, no sale del modelo. Zona: La Maica. Año agrícola de julio a junio;
lluvias de noviembre a marzo. Prioridades elegidas: 1) agua, 2) ingreso, 3) suelo.

| | A. Su rotación actual | B. Maíz + haba | C. Papa + arveja |
|---|---|---|---|
| Cultivos | Maíz (nov–abr), luego tierra sin cultivo | Maíz (nov–abr) → haba (may–sep) | Papa (oct–feb) → arveja (mar–jun) |
| Veredicto | Aguanta un año seco, pero deja la tierra sola medio año | La más equilibrada para sus prioridades | Más ingreso, más riesgo de helada |
| Falta de agua en año seco | 120 mm | 210 mm (la haba necesita riego) | 160 mm |
| Riesgo de helada | Bajo | Medio: haba en flor en junio–julio | Alto: papa temprana en octubre |
| Tierra sin cultivo | 6 meses (may–oct) | 1 mes (oct) | 3 meses (jul–sep) |
| Beneficio | Menos trabajo y menos agua | La haba abona la tierra; cubre el suelo en invierno | Dos cosechas para vender |
| Lo que no sabemos | Tipo de suelo de su parcela | Si tiene turno de riego en invierno | Precio de venta de este año |
| Revisar con técnico | Erosión por viento en invierno | Variedad de haba resistente a helada | Fecha de siembra de papa |

Confianza (ejemplo): «El modelo siguió al satélite en 8 de cada 10 semanas» · correlación 0,78 ·
error medio 0,04 m³/m³ · años de prueba 2021–2024 (no usados para ajustar).

Municipio (ejemplo): La Maica riesgo alto (anegamiento, lluvia prevista 45 mm en 3 días) ·
Distrito 9 riesgo medio (falta de agua) · Distrito 13 riesgo bajo. Dos alertas enviadas por Telegram hoy.

## Idiomas

Español completo e inglés completo. Quechua en el flujo del agricultor; lo que falte cae a
español. **Todo el quechua está por validar con un hablante** y la interfaz lo dice.

| Clave | ES | EN | QU (por validar) |
|---|---|---|---|
| nav.comparar | Comparar | Compare | Tinkuchiy |
| nav.calendario | Calendario | Calendar | Wata |
| ind.agua | Agua | Water | Yaku |
| ind.helada | Helada | Frost | Qasa |
| ind.suelo | Tierra sin cultivo | Bare soil | Ch'usaq allpa |
| anio.seco | Año seco | Dry year | Ch'aki wata |
| anio.lluvioso | Año lluvioso | Wet year | Paray wata |
| cultivo.maiz | Maíz | Maize | Sara |
| cultivo.papa | Papa | Potato | Papa |
| cultivo.haba | Haba | Broad bean | Hawas |
| aviso.tecnico | Revise con un técnico local | Check with a local technician | (cae a español) |
