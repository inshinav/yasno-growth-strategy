import Section from './Section'
import { SectionHeader } from './SectionHeader'
import { Stagger, StaggerItem } from './Reveal'
import { modules, type ModuleKind } from '../data/modules'
import { loopTints } from '../data/loops'

const kindLabel: Record<ModuleKind, string> = {
  funnel: 'воронка',
  enablement: 'операционка',
  core: 'ядро',
}

export default function ModulesDone() {
  return (
    <Section id="modules">
      <SectionHeader
        index="06"
        kicker="что мы уже сделали"
        title="Модули, привязанные к ставкам и петлям"
        intro="Стратегия уже исполняется. Вот что собрано и как каждый модуль ложится в ставки и петли."
      />
      <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
        {modules.map((m) => (
          <StaggerItem key={m.index} className="h-full">
            <div className="card h-full p-6">
              <div className="flex items-center justify-between">
                <span className="data-mono text-2xl text-ink-soft/70">{m.index}</span>
                <span
                  className={`chip ${
                    m.kind === 'core' ? 'border-blue/40 text-blue-deep' : ''
                  }`}
                >
                  {kindLabel[m.kind]}
                </span>
              </div>
              <h3 className="mt-3 text-lg font-semibold text-ink">{m.title}</h3>
              <p className="mt-1 data-mono text-xs text-blue-deep">{m.role}</p>
              <p className="mt-2 text-[0.94rem] leading-relaxed text-ink-soft">{m.does}</p>
              {m.loops.length > 0 && (
                <div className="mt-3 flex items-center gap-1.5" aria-hidden>
                  {m.loops.map((l) => (
                    <span
                      key={l}
                      className="h-2 w-2 rounded-full"
                      style={{ background: loopTints[l] }}
                    />
                  ))}
                </div>
              )}
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
