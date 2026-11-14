# Reglas de rotación con su cita

Reglas que la app usa para decir los beneficios y riesgos de una rotación. Cada una lleva su
fuente con enlace y qué tan segura es. Regla del proyecto: sin fuente, la afirmación no entra
en la app.

Fuentes leídas el 14-nov-2026. Lo que se cita está resumido, no copiado. Ninguna fuente es de
Bolivia: todas son guías generales de la FAO. Un técnico local confirma que valen para los
valles de Cochabamba.

## 1. Una leguminosa deja nitrógeno para el cultivo siguiente

- **Regla:** el haba y la arveja toman nitrógeno del aire. Parte queda en el suelo y lo
  aprovecha el cultivo que se siembra después.
- **Fuente:** FAO (2016). *Soils and pulses: symbiosis for life*.
  https://www.fao.org/3/i6437e/i6437e.pdf . Página 54 del PDF: el nitrógeno fijado que pasa al
  cultivo siguiente («efecto nitrógeno») sube su rendimiento, sobre todo cuando ese cultivo
  recibe poco o moderado fertilizante. Página 9 del PDF: las legumbres se siembran también
  porque enriquecen el suelo para los cultivos siguientes.
- **Qué tan segura:** alta para el efecto. **Sin fuente para la cantidad** en los valles de
  Cochabamba: la app no debe dar kilos de nitrógeno por hectárea.
- **Límite:** si se cosecha el grano y se retira el rastrojo, queda menos nitrógeno en el
  suelo. La fuente lo trata como un efecto que varía.

## 2. Repetir cultivos de la misma familia favorece plagas y enfermedades

- **Regla:** no sembrar papa después de papa, ni después de otro cultivo de su familia
  (tomate, ají, berenjena). Comparten plagas y enfermedades, que se acumulan en el suelo.
- **Fuente:** FAO (2002). *Irrigation Manual, Module 3: Agronomic aspects of irrigated crop
  production*, sección «Cropping programme and crop rotation».
  https://openknowledge.fao.org/server/api/core/bitstreams/614dd18f-5d69-42cc-9e02-2894497c7ca2/content .
  Dice que los cultivos de una misma familia no deben ocupar el mismo terreno en años
  seguidos porque comparten plagas y enfermedades. Para los cultivos sensibles a nematodos,
  entre ellos la papa, pide un ciclo de rotación de cuatro años como mínimo. Su tabla 5 da 4
  años para papa y 2 para frijol.
- **Fuente de apoyo:** Centro Internacional de la Papa (CIP). *Integrated control of
  bacterial wilt of potato*. https://cipotato.org/wp-content/uploads/2014/10/guiaing.pdf .
  Recomienda rotar con cereales o pastos para bajar la marchitez bacteriana en el suelo.
- **Qué tan segura:** alta para la regla. Media para el número de años: el manual de la FAO
  se escribió para África oriental y del sur.
- **Familias de los cultivos de la app:** papa, solanáceas; maíz, gramíneas; haba y arveja,
  leguminosas (el mismo manual las agrupa así en su lista de familias). Haba tras arveja también repite
  familia.

## 3. La tierra sin cultivo pierde suelo y agua

- **Regla:** el suelo descubierto pierde más tierra por la lluvia y más agua por
  escurrimiento y evaporación que un suelo cubierto con plantas o rastrojo.
- **Fuente:** FAO (2005). *The importance of soil organic matter*, capítulo 5 «Creating
  drought-resistant soil». https://www.fao.org/4/a0100e/a0100e08.htm . Dice que en suelo
  desnudo el escurrimiento y la erosión son mayores que con cobertura, y que la cobertura
  protege del golpe de la gota de lluvia, frena la evaporación y protege del calor del sol.
- **Fuente de apoyo:** FAO. *Land husbandry*, «Effects of plant cover».
  https://www.fao.org/4/t1765e/t1765e0h.htm . Mediciones de erosión y escurrimiento en suelo
  desnudo frente a suelo cubierto.
- **Qué tan segura:** alta para la dirección del efecto. **Sin fuente para la cantidad** en
  los valles de Cochabamba: las mediciones son de otros climas y pendientes.
- **Límite:** la app cuenta meses sin cultivo. No mide erosión ni sabe si queda rastrojo.

## 4. Sensibilidad a la helada según la etapa

- **Regla:** un cultivo aguanta menos frío en floración que al germinar.
- **Fuente:** FAO (2005). *Frost protection: fundamentals, practice and economics*, volumen
  1, capítulo 4, tabla 4.5 «A range of critical damage temperatures (°C) for grain, forage and
  silage crops». https://www.fao.org/4/y7223e/y7223e0a.htm .

| Cultivo en la tabla 4.5 | Germinación | Floración | Fructificación |
|---|---|---|---|
| Maíz («Corn [maize]») | -2 a -3 °C | -1 a -2 °C | -2 a -3 °C |
| Papa («Potato») | -2 a -3 °C | -1 a -2 °C | -1 a -2 °C |
| Arveja («Peas») | -7 a -8 °C | -2 a -3 °C | -3 a -4 °C |
| «Beans» | -5 a -6 °C | -2 a -3 °C | -3 a -4 °C |

- **Qué tan segura:** media. Son rangos generales. El mismo capítulo avisa que la temperatura
  crítica cambia con la variedad, la etapa y el endurecimiento de la planta.
- **Haba: sin fuente específica.** La tabla dice «Beans» sin indicar la especie. No se
  comprobó que sea haba (*Vicia faba*). Hasta confirmarlo, la app no da un umbral de helada
  para el haba.
- **Límite:** la tabla da la temperatura de daño de la planta. NASA POWER da la temperatura
  del aire a 2 m para una celda de unos 50 km, a 3126 m de altitud; el valle está cerca de
  2550 m. El motor no puede comparar los dos números sin corregir por elevación.
