import { AppProvider, useApp } from './context/AppContext'
import { WelcomeScreen } from './components/WelcomeScreen'
import { AdventureMap } from './components/AdventureMap'
import { WorldScreen } from './components/WorldScreen'
import { MissionScreen } from './components/MissionScreen'
import { ParentPanel } from './components/ParentPanel'
import { RewardsScreen } from './components/RewardsScreen'

function Router() {
  const { screen } = useApp()

  switch (screen) {
    case 'welcome':
      return <WelcomeScreen />
    case 'map':
      return <AdventureMap />
    case 'world':
      return <WorldScreen />
    case 'mission':
      return <MissionScreen />
    case 'parent':
      return <ParentPanel />
    case 'rewards':
      return <RewardsScreen />
    default:
      return <WelcomeScreen />
  }
}

export default function App() {
  return (
    <AppProvider>
      <Router />
    </AppProvider>
  )
}
