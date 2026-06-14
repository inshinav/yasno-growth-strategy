import Section from './Section'
import { SectionHeader } from './SectionHeader'
import { Reveal, Stagger, StaggerItem } from './Reveal'
import { engineStack, engineIntro, pipeline, engineHonest } from '../data/engine'

export default function Engine() {
  return (
    <Section id="engine">
      <SectionHeader
        index="10"
        kicker="инсайт-движок · вайб-кодинг"
        title="Инсайт-движок: метод, собранный вживую"
        intro={engineIntro}
      />

      <Reveal className="mt-5">
        <span className="chip data-mono">{engineStack}</span>
      </Reveal>

      {/* Пайплайн 1→8 как поток-лента */}
      <Stagger className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" gap={0.06}>
        {pipeline.map((step) => (
          <StaggerItem key={step.n} className="h-full">
            <div className="card flex h-full flex-col p-5">
              <span className="data-mono text-sm text-blue-deep">{`0${step.n}`}</span>
              <h3 className="mt-1 text-[0.98rem] font-semibold text-ink">{step.title}</h3>
              <p className="mt-1.5 text-[0.88rem] leading-relaxed text-ink-soft">{step.body}</p>
              {step.example && (
                <div className="mt-3 rounded-[12px] bg-surface-2 p-3">
                  <p className="eyebrow !text-[0.54rem] mb-1">пример</p>
                  <p className="text-[0.82rem] leading-snug text-ink-soft">{step.example}</p>
                </div>
              )}
            </div>
          </StaggerItem>
        ))}
      </Stagger>

      {/* Честная механика «пачками» */}
      <Reveal className="mt-6">
        <div className="card p-5 sm:p-6" style={{ borderLeft: '3px solid var(--blue)' }}>
          <p className="eyebrow !text-[0.6rem] mb-2 text-blue-deep">{engineHonest.title}</p>
          <p className="text-[0.96rem] leading-relaxed text-ink-soft">{engineHonest.body}</p>
        </div>
      </Reveal>
    </Section>
  )
}
