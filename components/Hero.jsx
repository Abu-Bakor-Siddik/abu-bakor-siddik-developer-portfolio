'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { ArrowRight, FileText, MapPin, Sparkles } from 'lucide-react'
import { Icon } from '@/components/icons'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.21, 0.6, 0.35, 1] } },
}

export default function Hero({ data, personal, socials }) {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="glow-radial absolute inset-x-0 top-0 h-[520px]" style={{ '--x': '50%', '--y': '10%' }} />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.div variants={item}>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-3 py-1 text-sm text-muted-foreground">
                <Sparkles size={14} className="text-primary" />
                {data.greeting}
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="mt-6 text-balance text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"
            >
              <span className="text-gradient">{data.headline}</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-pretty leading-relaxed text-muted-foreground"
            >
              {data.description}
            </motion.p>

            <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {data.primaryButton}
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/50 px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {data.secondaryButton}
              </a>
            </motion.div>

            <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card/50 text-muted-foreground transition-colors hover:text-primary"
                >
                  <Icon name={s.icon} size={18} />
                </a>
              ))}
              <a
                href={personal.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/50 px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <FileText size={16} />
                Resume
              </a>
            </motion.div>
          </motion.div>

          {/* Profile visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.21, 0.6, 0.35, 1] }}
            className="relative mx-auto w-full max-w-sm"
          >
            <div className="glow-radial absolute -inset-6 -z-10" style={{ '--x': '50%', '--y': '50%' }} />
            <div className="relative overflow-hidden rounded-3xl border border-border bg-card">
              <Image
                src={personal.profileImage}
                alt={`${personal.fullName}, ${personal.role}`}
                width={640}
                height={720}
                priority
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-xl border border-border glass px-4 py-3">
                <div>
                  <p className="text-sm font-semibold">{personal.fullName}</p>
                  <p className="text-xs text-muted-foreground">{personal.role}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin size={13} className="text-primary" />
                  {personal.location}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Tech marquee-ish stack */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-16 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-6"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Working with
          </span>
          {data.stack.map((tech) => (
            <span key={tech} className="font-mono text-sm text-foreground/80">
              {tech}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
