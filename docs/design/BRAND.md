# Marca de CHAKRA

Decisión del CTO del 2026-11-14 (noche): símbolo **«Anillo de rotación»**. Issue NAS-58.
La voz, la promesa y los usuarios están en [PRODUCT.md](PRODUCT.md); los tokens y componentes,
en [DESIGN.md](DESIGN.md). Este documento cubre solo el símbolo, el nombre y sus usos.

## Idea

El año agrícola es un anillo abierto. Los tres tramos son los cultivos que se suceden en una
rotación. El punto en la abertura es la siembra, el «ahora». La abertura forma la C de CHAKRA.

Dice lo que hace el producto (comparar qué cultivo sigue a cuál) y no usa ningún cliché
agrícola ni espacial.

## Símbolo

Geometría fija, en un lienzo de 24 × 24. No se redibuja a ojo.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
  <path d="M17.95 17.35A8 8 0 0 1 7.53 18.63M6.05 17.35A8 8 0 0 1 5.87 6.86M7.3 5.53A8 8 0 0 1 17.75 6.44"
        fill="none" stroke="currentColor" stroke-width="4"/>
  <circle cx="20" cy="12" r="2.4" fill="currentColor"/>
</svg>
```

- Tres arcos de radio 8 con centro en (12, 12), trazo de 4, separados por cortes de 14°.
- Un círculo de radio 2,4 en (20, 12), en la abertura.
- Ocupa de x = 2 a x = 22,4. El punto más lejano del centro está a 10,4 unidades.

## Versiones

| Versión | Dónde | Cómo |
|---|---|---|
| Símbolo solo | Cabecera de la app, junto al nombre | Ciruela sobre crema, sin contenedor |
| Con contenedor | Favicon, icono del APK, avatar | Cuadrado ciruela de esquinas redondeadas (radio 5 de 24) y anillo crema escalado a 0,78 aprox. |
| Negativo | Sobre fondo ciruela | Anillo crema |
| Un color | Impresión, sellos | Negro sobre blanco |

Icono adaptable de Android: el dibujo va centrado en un lienzo de 38,2 unidades
(`viewBox="-7.1 -7.1 38.2 38.2"`), para que quepa en el recorte circular (10,4 / 38,2 = 0,272,
por debajo del radio seguro de 0,305). Los PNG se regeneran con `app/assets/generar.sh`.

## Nombre

**CHAKRA**, en mayúsculas, Atkinson Hyperlegible Next ExtraBold (800), con espaciado entre
letras de 0,07 a 0,09 em. Es la misma familia del producto: no hay una fuente aparte para el
nombre.

La primera vez que aparece va con su descriptor: «CHAKRA · rotaciones de cultivo con datos de
la NASA». En inglés: «Chakra, Quechua for a farm plot».

## Color

| Nombre | Valor | Uso |
|---|---|---|
| Ciruela | `#4a1942` | Símbolo, nombre, botón principal. 12,8:1 sobre crema |
| Crema | `#f7f5f0` | Fondo |
| Tinta | `#14202b` | Texto. 15,2:1 sobre crema |
| Ciruela clara | `#e9dde6` | Fondos de selección de marca |

Verde, amarillo y rojo (`#17602f`, `#f5c518`, `#8f1e13`) están **reservados para el riesgo**.
Nunca se usan en la marca. No hay segundo color de marca por esa razón.

## Tamaño mínimo

- 16 px: se lee como una C abierta con un punto. Los cortes entre tramos miden cerca de 1 px y
  casi se funden; es aceptable, pero no se baja de ahí.
- Desde 24 px se distinguen los tres tramos.

## Lo que no se hace

- Cambiar el número de tramos, cerrar el anillo o mover el punto.
- Pintar los tramos con los colores del semáforo.
- Degradados, sombras o contornos.
- Poner el anillo junto a logos, insignias o identificadores de misión de la NASA (regla del
  evento).
- Girarlo en bucle como indicador de carga: se parece a uno, y eso es justo el riesgo a evitar.

## Riesgos conocidos

- Un anillo con un punto se parece a un indicador de carga o a un icono de ajustes. La abertura
  y el punto lo separan; hay que vigilarlo a 16 px.
- No muestra la parcela: la relación con el campo en 3D de la portada es indirecta.

## De dónde sale

Se compararon cuatro símbolos en dos propuestas (archivos en `propuestas/`):

| Propuesta | Símbolos | Archivo |
|---|---|---|
| A | Parcela elevada · Surcos | [marca-a.html](propuestas/marca-a.html) |
| B | **Anillo de rotación** · Parcelas en C | [marca-b.html](propuestas/marca-b.html) |

Descartadas: Parcela elevada (a 16 px la elevación se funde), Surcos (se lee como gráfico de
barras), Parcelas en C (a 16 px es una mancha de bloques).

## No verificado

- El anillo en un teléfono real y como favicon en una pestaña real.
- El tema oscuro de las páginas de propuesta.
- El nombre del logotipo es texto, no trazados: para imprimir habría que convertirlo a curvas.
