import SectionHeading from '@/components/SectionHeading'
import Reveal from '@/components/Reveal'

export default function Skills({ data }) {
  const categories = Object.keys(data)

  return (
    <section id="skills" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Skills"
          title="Technologies I work with"
          description="A practical toolkit spanning modern web development, backend systems, and applied AI."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, i) => (
            <Reveal key={category} delay={(i % 3) * 0.08}>
              <div className="h-full rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40">
                <div className="mb-4 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <h3 className="font-mono text-sm uppercase tracking-wide text-muted-foreground">
                    {category}
                  </h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {data[category].map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-border bg-muted/40 px-3 py-1.5 text-sm text-foreground/90"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
