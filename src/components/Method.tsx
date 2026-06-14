import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, ChevronDown } from 'lucide-react'
import Section from './Section'
import { SectionHeader } from './SectionHeader'
import { Reveal } from './Reveal'
import { method, methodIntro, type MethodStep } from '../data/method'
import { soft } from '../lib/motion'

function StepExtras({ step }: { step: MethodStep }) {
  return (
    <>
      {step.sources && (
        <div className="mt-4">
          <p className="eyebrow-sm mb-2">источники</p>
          <ul className="space-y-1 text-[0.92rem] text-ink-soft">
            {step.sources.map((s) => (
              <li key={s} className="flex gap-2">
                <span className="text-ink-soft/40">·</span>
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}

      {step.template && (
        <div className="mt-4 rounded-[14px] bg-surface-2 p-4">
          <p className="eyebrow-sm mb-2">шаблон гипотезы</p>
          <p className="data-mono text-[0.84rem] leading-relaxed text-ink">{step.template}</p>
          {step.tags && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {step.tags.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      {step.backlog && (
        <div className="mt-4">
          <p className="eyebrow-sm mb-2">бэклог · ICE 1–10</p>
          <ul className="space-y-1.5">
            {step.backlog.map((b) => (
              <li
                key={b.label}
                className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-1.5 text-[0.9rem]"
              >
                <span className="text-ink">{b.label}</span>
                <span className="data-mono text-xs text-ink-soft">
                  I {b.i} · C {b.c} · E {b.e}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {step.experimentTypes && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {step.experimentTypes.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
      )}

      {step.guardrails && (
        <div className="mt-3">
          <p className="eyebrow-sm mb-2 text-care-deep">гард-рейлы</p>
          <ul className="space-y-1 text-[0.9rem] text-ink-soft">
            {step.guardrails.map((g) => (
              <li key={g} className="flex gap-2">
                <Check
                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                  style={{ color: 'var(--care)' }}
                  aria-hidden
                />
                {g}
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  )
}

export default function Method() {
  const reduce = useReducedMotion()
  const [open, setOpen] = useState<Set<number>>(new Set([1]))

  const toggle = (n: number) =>
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(n)) next.delete(n)
      else next.add(n)
      return next
    })

  return (
    <Section id="method">
      <SectionHeader
        index="08"
        kicker="метод · как мы крутим рост"
        title="Шесть шагов цикла — каждый с примером"
        intro={methodIntro}
      />

      <div className="mt-10 space-y-4 lg:mt-14">
        {method.map((step) => {
          const isOpen = open.has(step.n)
          return (
            <Reveal key={step.key}>
              <div className="card p-6 sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="data-mono text-xl font-semibold text-blue-deep">{`0${step.n}`}</span>
                  <div className="min-w-0 flex-1">
                    <p className="eyebrow-sm">{step.kicker}</p>
                    <h3 className="mt-1 text-lg font-semibold text-ink sm:text-xl">{step.title}</h3>
                    <p className="mt-2 text-[0.97rem] leading-relaxed text-ink-soft">{step.body}</p>

                    <StepExtras step={step} />

                    {/* Пример Ясно — раскрывается по тапу */}
                    <button
                      type="button"
                      onClick={() => toggle(step.n)}
                      aria-expanded={isOpen}
                      aria-controls={`method-ex-${step.n}`}
                      className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-care-deep"
                    >
                      пример Ясно
                      <ChevronDown
                        aria-hidden
                        className={`h-4 w-4 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`method-ex-${step.n}`}
                          initial={reduce ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.3, ease: soft }}
                          className="overflow-hidden"
                        >
                          <div
                            className="mt-2 rounded-[14px] bg-paper/60 p-4"
                            style={{ borderLeft: '3px solid var(--care)' }}
                          >
                            <p className="eyebrow-xs mb-1.5 text-care-deep">иллюстративный пример</p>
                            <p className="text-[0.94rem] leading-relaxed text-ink">{step.example}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>

      <Reveal className="mt-6">
        <p className="text-center text-sm text-ink-soft">
          <span className="data-mono text-base" style={{ color: 'var(--blue)' }} aria-hidden>
            ↻
          </span>{' '}
          цикл замыкается: шаг 06 кормит шаг 01 — каждый тест делает следующий умнее.
        </p>
      </Reveal>
    </Section>
  )
}
