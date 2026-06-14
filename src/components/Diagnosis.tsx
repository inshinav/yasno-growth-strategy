import Section from './Section'
import { SectionHeader } from './SectionHeader'
import { Stagger, StaggerItem } from './Reveal'
import { diagnosis, diagnosisLead, type DiagTone } from '../data/diagnosis'

const toneMap: Record<DiagTone, { border: string; label: string; cls: string }> = {
  pressure: { border: 'var(--clay)', label: 'давление', cls: 'text-clay-deep' },
  strength: { border: 'var(--care)', label: 'опора', cls: 'text-care-deep' },
  edge: { border: 'var(--line)', label: 'расклад', cls: 'text-ink-soft' },
}

export default function Diagnosis() {
  return (
    <Section id="diagnosis">
      <SectionHeader
        index="02"
        kicker="диагноз · где мы"
        title="Где мы и что изменилось"
        intro={diagnosisLead}
      />
      <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
        {diagnosis.map((d) => {
          const t = toneMap[d.tone]
          return (
            <StaggerItem key={d.title} className="h-full">
              <div className="card h-full p-6" style={{ borderLeft: `3px solid ${t.border}` }}>
                <p className={`eyebrow !text-[0.6rem] mb-3 ${t.cls}`}>{t.label}</p>
                <h3 className="text-lg font-semibold text-ink">{d.title}</h3>
                <p className="mt-2 text-[0.96rem] leading-relaxed text-ink-soft">{d.body}</p>
              </div>
            </StaggerItem>
          )
        })}
      </Stagger>
    </Section>
  )
}
