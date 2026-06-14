import { MotionConfig } from 'framer-motion'
import Hero from './components/Hero'
import Diagnosis from './components/Diagnosis'
import NorthStar from './components/NorthStar'
import Bets from './components/Bets'
import Loops from './components/Loops'
import ModulesDone from './components/ModulesDone'
import Directions from './components/Directions'
import Method from './components/Method'
import Impact from './components/Impact'
import Engine from './components/Engine'
import Backlog from './components/Backlog'
import Metrics from './components/Metrics'
import QuietClose from './components/QuietClose'

export default function App() {
  // reducedMotion="user" — уважает системную настройку, гасит transform-анимации.
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#loops"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-blue-deep focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        К петлям роста
      </a>

      <main>
        <Hero />
        <Diagnosis />
        <NorthStar />
        <Bets />
        <Loops />
        <ModulesDone />
        <Directions />
        <Method />
        <Impact />
        <Engine />
        <Backlog />
        <Metrics />
        <QuietClose />
      </main>
    </MotionConfig>
  )
}
