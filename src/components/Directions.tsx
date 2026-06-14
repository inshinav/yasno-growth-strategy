import Section from './Section'
import { SectionHeader } from './SectionHeader'
import { Stagger, StaggerItem } from './Reveal'
import { directions } from '../data/directions'

export default function Directions() {
  return (
    <Section id="directions">
      <SectionHeader
        index="07"
        kicker="что ещё можно"
        title="Горизонт: восемь направлений"
        intro="Куда расширяем стратегию — направления A–H. Это горизонт гипотез, а не обещанные релизы."
      />
      <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
        {directions.map((d) => (
          <StaggerItem key={d.letter} className="h-full">
            <div className="card flex h-full flex-col p-5">
              <span className="font-display text-3xl font-semibold leading-none text-ink-soft/70">
                {d.letter}
              </span>
              <h3 className="mt-2 text-base font-semibold text-ink">{d.title}</h3>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-soft">{d.body}</p>
              <div className="mt-4">
                <span className="chip data-mono">{d.bet}</span>
              </div>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
