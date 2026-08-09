import SectionHeading from '@/components/SectionHeading'
import Reveal from '@/components/Reveal'
import { GraduationCap } from 'lucide-react'

export default function Education({ data }) {
  return (
    <section id="education" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Education" title="Academic background" />

        <div className="grid gap-4">
          {data.map((edu, i) => (
            <Reveal key={`${edu.institution}-${i}`} delay={i * 0.05}>
              <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-start">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <GraduationCap size={24} />
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{edu.degree}</h3>
                  <p className="text-sm text-primary">{edu.institution}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{edu.location}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {edu.summary}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
