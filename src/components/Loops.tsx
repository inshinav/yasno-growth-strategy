import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import Section from './Section'
import { SectionHeader } from './SectionHeader'
import { Reveal } from './Reveal'
import Flywheel from './Flywheel'
import { loops, loopTints, type LoopKey } from '../data/loops'

export default function Loops() {
  const [selected, setSelected] = useState<LoopKey>('trust')
  const [hovered, setHovered] = useState<LoopKey | null>(null)
  const activeKey = hovered ?? selected
  const loop = loops.find((l) => l.key === activeKey)!
  const tint = loopTints[loop.tint]

  return (
    <Section id="loops">
      <SectionHeader
        index="05"
        kicker="петли роста · ядро"
        title="Пять петель, которые крутят друг друга"
        intro="Это не воронка и не лестница, а маховик: каждая петля питает следующую и компаундится. Привлечение пришлось бы покупать заново каждый раз — петли работают на накопленном."
      />

      <div className="mt-10 grid items-center gap-8 lg:mt-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
        {/* Маховик */}
        <Reveal className="mx-auto w-full max-w-[440px]">
          <Flywheel
            active={activeKey}
            onHover={setHovered}
            onSelect={setSelected}
            spin="inView"
            showLabels
          />
        </Reveal>

        {/* Селектор + карточка активной петли */}
        <div>
          {/* Чипы-селектор — дублируют узлы для мобайла и клавиатуры */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Петли роста">
            {loops.map((l) => {
              const isOn = l.key === selected
              return (
                <button
                  key={l.key}
                  type="button"
                  role="tab"
                  aria-selected={isOn}
                  onMouseEnter={() => setHovered(l.key)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(l.key)}
                  onBlur={() => setHovered(null)}
                  onClick={() => setSelected(l.key)}
                  className={`chip transition-all duration-200 ${
                    isOn ? 'border-transparent text-ink' : 'hover:border-ink-soft/40'
                  }`}
                  style={isOn ? { background: 'var(--surface)', boxShadow: `inset 0 0 0 1.5px ${loopTints[l.tint]}` } : undefined}
                >
                  <span
                    className="inline-block h-2 w-2 rounded-full"
                    style={{ background: loopTints[l.tint] }}
                    aria-hidden
                  />
                  {l.label}
                </button>
              )
            })}
          </div>

          {/* Карточка активной петли */}
          <div
            className="card mt-5 p-6 sm:p-7"
            style={{ borderLeft: `3px solid ${tint}` }}
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="data-mono text-xs uppercase tracking-wider text-ink-soft">
                петля {`0${loop.n}`}
              </span>
              <h3 className="text-xl font-semibold text-ink">{loop.label}</h3>
              <span className="chip" style={{ borderColor: 'var(--line)' }}>
                {loop.bet} · {loop.tagline}
              </span>
            </div>

            <p className="mt-4 text-[1rem] leading-relaxed text-ink-soft">{loop.summary}</p>

            {/* Звенья цикла — замкнутая цепочка */}
            <div className="mt-5">
              <p className="eyebrow !text-[0.6rem] mb-2">цикл</p>
              <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1.5">
                {loop.chain.map((step, i) => (
                  <span key={i} className="inline-flex items-center gap-1.5">
                    <span className="rounded-full bg-surface-2 px-2.5 py-1 text-[0.82rem] text-ink">
                      {step}
                    </span>
                    {i < loop.chain.length - 1 ? (
                      <ArrowRight aria-hidden className="h-3.5 w-3.5 text-ink-soft/45" />
                    ) : (
                      <span
                        className="data-mono text-base leading-none"
                        style={{ color: tint }}
                        aria-label="замыкается"
                      >
                        ↻
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            {/* Что крутит сейчас + что ускорит */}
            <dl className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <dt className="eyebrow !text-[0.6rem] mb-2">крутит сейчас</dt>
                <dd>
                  <ul className="space-y-1.5">
                    {loop.drives.length > 0 ? (
                      loop.drives.map((d) => (
                        <li key={d.index} className="flex items-baseline gap-2 text-[0.92rem] text-ink">
                          <span className="data-mono text-xs text-blue-deep">{d.index}</span>
                          {d.label}
                        </li>
                      ))
                    ) : (
                      <li className="text-[0.92rem] text-ink-soft">новое направление — модулей пока нет</li>
                    )}
                  </ul>
                </dd>
              </div>
              <div>
                <dt className="eyebrow !text-[0.6rem] mb-2">ускорят</dt>
                <dd>
                  <ul className="space-y-1.5">
                    {loop.accelerators.map((a) => (
                      <li key={a.id} className="flex items-baseline gap-2 text-[0.92rem] text-ink">
                        <span className="data-mono text-xs" style={{ color: 'var(--care-deep)' }}>
                          {a.id}
                        </span>
                        {a.label}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </Section>
  )
}
