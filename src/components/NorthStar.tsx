import { Fragment } from 'react'
import Section from './Section'
import { SectionHeader } from './SectionHeader'
import { Reveal } from './Reveal'
import {
  northStar,
  equationFactors,
  equationGate,
  equationMultiplier,
  equationLine,
} from '../data/northstar'

type EqKind = 'factor' | 'gate' | 'mult'
type EqItem = { kind: EqKind; label: string; note: string }

const kindMeta: Record<EqKind, { border: string; tag: string; tagCls: string }> = {
  factor: { border: 'var(--line)', tag: 'множитель', tagCls: 'text-ink-soft' },
  gate: { border: 'var(--blue)', tag: 'гейт воронки', tagCls: 'text-blue-deep' },
  mult: { border: 'var(--care)', tag: 'главный множитель', tagCls: 'text-care-deep' },
}

export default function NorthStar() {
  const items: EqItem[] = [
    ...equationFactors.map((f) => ({ kind: 'factor' as const, label: f.symbol, note: f.note })),
    { kind: 'gate', label: equationGate.label, note: equationGate.note },
    { kind: 'mult', label: equationMultiplier.label, note: equationMultiplier.note },
  ]

  return (
    <Section id="northstar">
      <SectionHeader
        index="03"
        kicker="north star + уравнение"
        title="Северная звезда — активные клиенты в терапии"
        intro="Мы измеряем прогресс активной терапией — это исход, а не прокси вроде регистраций. И раскладываем рост в уравнение, где доверие открывает воронку, а исход её множит."
      />

      <Reveal className="mt-10 lg:mt-14">
        <div className="card p-6 sm:p-8" style={{ borderLeft: '3px solid var(--blue)' }}>
          <p className="eyebrow text-blue-deep">северная звезда</p>
          <p className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
            {northStar.metric}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="chip data-mono" style={{ borderColor: 'var(--blue)' }}>
              {northStar.definition}
            </span>
            <span className="text-sm text-clay-deep">{northStar.not}</span>
          </div>
          <p className="mt-4 max-w-2xl text-[1rem] leading-relaxed text-ink-soft">{northStar.why}</p>
        </div>
      </Reveal>

      <Reveal className="mt-6">
        <div className="card p-5 sm:p-6">
          <p className="eyebrow mb-3">уравнение роста</p>
          <p className="data-mono text-[0.92rem] leading-relaxed text-ink sm:text-[1rem]">
            {equationLine}
          </p>
        </div>
      </Reveal>

      {/* Множители × гейт-Доверие × множитель-Исход */}
      <Reveal className="mt-4">
        <div className="flex flex-wrap items-stretch gap-2">
          {items.map((it, i) => {
            const m = kindMeta[it.kind]
            return (
              <Fragment key={it.label}>
                {i > 0 && (
                  <span className="self-center data-mono text-lg text-ink-soft" aria-hidden>
                    ×
                  </span>
                )}
                <div
                  className="card flex-1 basis-[8.5rem] p-4"
                  style={{ borderTop: `3px solid ${m.border}` }}
                >
                  <p className={`eyebrow-xs mb-1.5 ${m.tagCls}`}>{m.tag}</p>
                  <p className="font-display text-base font-semibold text-ink">{it.label}</p>
                  <p className="mt-1 text-[0.84rem] leading-snug text-ink-soft">{it.note}</p>
                </div>
              </Fragment>
            )
          })}
        </div>
      </Reveal>
    </Section>
  )
}
