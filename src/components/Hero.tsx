import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import Flywheel from './Flywheel'
import { hero } from '../data/meta'
import { loops, type LoopKey } from '../data/loops'
import { soft } from '../lib/motion'

export default function Hero() {
  const reduce = useReducedMotion()
  const [hovered, setHovered] = useState<LoopKey | null>(null)
  const activeLoop = hovered ? loops.find((l) => l.key === hovered) : null

  const goToLoops = () => {
    const el = document.getElementById('loops')
    el?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <header className="relative overflow-hidden">
      <div className="paper-grain absolute inset-0" aria-hidden />
      {/* Мягкое свечение за маховиком — характер, не декор */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-8%] top-[6%] h-[520px] w-[520px] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            'radial-gradient(closest-side, var(--glow-trust), var(--glow-outcome), transparent)',
        }}
      />

      <div className="shell relative">
        <div className="grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-24">
          {/* Тезис */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: soft, delay: 0.35 }}
          >
            <p className="eyebrow mb-6">{hero.eyebrow}</p>
            <h1 className="text-[clamp(2.3rem,5.4vw,3.9rem)] font-semibold leading-[1.0]">
              <span>Мы растём не привлечением.</span>
              <br />
              <span>
                Мы растём <span className="text-blue-deep">доверием</span> и{' '}
                <span className="text-care-deep">исходом</span>.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink sm:text-xl">{hero.lead}</p>
            <p className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-ink-soft">{hero.sub}</p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#loops"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-blue-deep px-5 py-3 text-sm font-medium text-white shadow-btn transition-transform duration-300 ease-soft hover:-translate-y-0.5"
              >
                {hero.scrollHint}
                <ArrowDown
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </a>
              <span className="data-mono text-xs text-ink-soft">5 петель · 1 ядро · Доверие × Исход</span>
            </div>
          </motion.div>

          {/* Сигнатура — маховик */}
          <div className="mx-auto w-full max-w-[460px] lg:pl-2">
            <Flywheel
              active={hovered}
              onHover={setHovered}
              onSelect={goToLoops}
              spin="mount"
              compact
            />
            <p
              className="mt-3 min-h-[2.5rem] text-center text-sm text-ink-soft"
              aria-live="polite"
            >
              {activeLoop ? (
                <span>
                  <span className="data-mono mr-1 text-ink">{`0${activeLoop.n}`}</span>
                  {activeLoop.label} — {activeLoop.tagline}
                </span>
              ) : (
                hero.flywheelCaption
              )}
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}
