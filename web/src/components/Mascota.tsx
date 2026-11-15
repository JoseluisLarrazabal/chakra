import chakarero from '../assets/chakarero.png'

// Chakarero: gato granjero en pixel art (PNG 53×63). `size` es el alto; el ancho sigue la proporción.. Sin image-rendering: se muestra reducida (~0,5x) y pixelated se comería filas.
const ASPECTO = 53 / 63

export function Mascota({ size = 32, pensando = false }: { size?: number; pensando?: boolean }) {
  return (
    <img
      src={chakarero}
      alt=""
      aria-hidden="true"
      width={Math.round(size * ASPECTO)}
      height={size}
      className={pensando ? 'mascota-salta' : undefined}
    />
  )
}
