import { Icon, type IconName } from '@/components/Icon'

const NAMES: IconName[] = ['water', 'frost', 'soil', 'check', 'warn', 'stop', 'help', 'chev', 'home', 'compare', 'cal', 'shield', 'send', 'map', 'bell', 'rain']

export function AppIcons() {
  return (
    <ul className="m-0 flex list-none flex-wrap gap-3 p-0">
      {NAMES.map((n) => (
        <li key={n} className="flex items-center gap-2 font-mono">
          <Icon name={n} size="lg" />
          {n}
        </li>
      ))}
    </ul>
  )
}
