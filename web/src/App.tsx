import { useRoute, type Route } from './router'
import { AppShell } from './components/AppShell'
import { EmptyState } from './components/states'
import { ZonaProvider } from './data/zona'
import { Tr } from './i18n/Tr'
import { Calendario } from './pages/Calendario'
import { Comparar } from './pages/Comparar'
import { Confianza } from './pages/Confianza'
import { MisChakras } from './pages/MisChakras'
import { Styleguide } from './pages/Styleguide'

const EMPTY_TITLE: Record<Exclude<Route, '/' | '/calendario' | '/comparar' | '/confianza' | '/styleguide'>, string> = {
  '/municipio': 't.municipio',
}

export default function App() {
  const route = useRoute()
  return (
    <ZonaProvider>
    <AppShell>
      {route === '/' ? <MisChakras />
        : route === '/comparar' ? <Comparar />
        : route === '/calendario' ? <Calendario />
        : route === '/confianza' ? <Confianza />
        : route === '/styleguide' ? <Styleguide />
        : <EmptyState as="h1" titulo={<Tr k={EMPTY_TITLE[route]} />} />}
    </AppShell>
    </ZonaProvider>
  )
}
