// Set único de iconos SVG inline (de la propuesta B). Sin emojis.
const PATHS = {
  water: 'M12 3c3.5 4.2 6 7.2 6 10.5a6 6 0 0 1-12 0C6 10.2 8.5 7.2 12 3z',
  frost: 'M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5',
  soil: 'M3 19h18M6 15h12M9 11h6',
  check: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 12.5l3 3 5-6',
  warn: 'M12 3.5L21.5 20h-19zM12 10v4.5M12 17.2v.1',
  stop: 'M8.2 3h7.6L21 8.2v7.6L15.8 21H8.2L3 15.8V8.2zM12 7.5V13M12 16.2v.1',
  help: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17v.1',
  chev: 'M6 9l6 6 6-6',
  home: 'M3 11l9-7 9 7M5 10v10h14V10',
  compare: 'M6 20V10M12 20V4M18 20v-7',
  cal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-4.5',
  send: 'M21 3L3 11l7 2.5L12.5 21zM10 13.5L21 3',
  map: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14',
  bell: 'M6 17v-6a6 6 0 0 1 12 0v6l2 2H4zM10 21h4',
  chat: 'M4 5h16v11H10l-5 4v-4H4zM8 10h8M8 13h5',
  rain: 'M7 15a4 4 0 1 1 1-7.8A5 5 0 0 1 18 9a3.5 3.5 0 0 1 0 7H7zM9 19l-1 2M13 19l-1 2M17 19l-1 2',
} as const

export type IconName = keyof typeof PATHS
const SIZES = { sm: 16, md: 20, lg: 24 } as const

export function Icon({ name, size = 'md', className = '' }: { name: IconName; size?: keyof typeof SIZES; className?: string }) {
  const px = SIZES[size]
  return (
    <svg width={px} height={px} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={`flex-none ${className}`}>
      <path d={PATHS[name]} />
    </svg>
  )
}

/** Símbolo de marca «Anillo de rotación»: tres arcos y un punto en la abertura. Sin contenedor; hereda el color de marca. */
export function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="flex-none text-brand">
      <path d="M17.95 17.35A8 8 0 0 1 7.53 18.63M6.05 17.35A8 8 0 0 1 5.87 6.86M7.3 5.53A8 8 0 0 1 17.75 6.44" fill="none" stroke="currentColor" strokeWidth="4" />
      <circle cx="20" cy="12" r="2.4" fill="currentColor" />
    </svg>
  )
}
