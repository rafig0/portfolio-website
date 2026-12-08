import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { certifications, experience, home, projects } from '@/data/content'
import { CedarSprig } from '@/components/journal/botanicals'
import { SayHelloButton } from '@/components/journal/contact-panel'
import { SectionLabel } from '@/components/journal/devices'
import { Reveal } from '@/components/journal/reveal'
import { WorkRow } from '@/components/journal/work-row'

function Shell({
  id,
  waypoint,
  label,
  heading,
  children,
}: {
  id: string
  waypoint: string
  label: string
  heading: string
  children: React.ReactNode
}) {
  return (
    <section id={id} data-waypoint={waypoint} aria-labelledby={`${id}-heading`} className="mx-auto max-w-7xl px-5 py-12 md:px-10 md:py-16">
      <Reveal className="mb-8 flex flex-col gap-5 md:mb-10">
        <SectionLabel index={waypoint} label={label} />
        <h2 id={`${id}-heading`} className="font-serif text-4xl leading-none text-cedar md:text-6xl">
          {heading}
        </h2>
      </Reveal>
      {children}
    </section>
  )
}

export function SelectedWork() {
  return (
    <Shell id="work" waypoint="01" label={home.selectedWorkLabel} heading={home.selectedWorkHeading}>
      <ol>
        {projects.map((project) => (
          <WorkRow key={project.slug} project={project} />
        ))}
      </ol>
    </Shell>
  )
}

export function ExperienceLedger() {
  return (
    <Shell id="experience" waypoint="02" label={home.experienceLabel} heading={home.experienceHeading}>
      <div className="grid gap-8 lg:grid-cols-12">
        <ol className="lg:col-span-8 lg:col-start-2">
          {experience.map((entry, i) => (
            <Reveal key={entry.title} delay={i * 0.06}>
              <li className="grid gap-2 border-t border-paper-border py-6 md:grid-cols-[12rem_1fr] md:gap-8">
                <p className="font-mono text-[13px] uppercase tracking-[0.12em] text-forest md:pt-1.5">{entry.date}</p>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-serif text-2xl text-cedar md:text-[1.75rem]">{entry.title}</h3>
                  <p className="text-lg text-forest">{entry.org}</p>
                  {entry.detail && <p className="mt-2 max-w-xl text-pretty text-xl leading-relaxed text-ink">{entry.detail}</p>}
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
        <div className="hidden items-end justify-end lg:col-span-3 lg:flex">
          <CedarSprig className="h-40 w-52 -rotate-6 text-forest/80" seed={14} />
        </div>
      </div>
    </Shell>
  )
}

export function Certifications() {
  return (
    <section data-waypoint="03" aria-labelledby="certs-heading" className="mx-auto max-w-7xl px-5 py-8 md:px-10 md:py-12">
      <Reveal className="mb-6">
        <SectionLabel index="03" label={home.certificationsLabel} />
        <h2 id="certs-heading" className="sr-only">
          {home.certificationsHeading}
        </h2>
      </Reveal>
      <ul className="flex flex-wrap gap-4">
        {certifications.map((cert, i) => (
          <Reveal key={cert.name} delay={i * 0.06}>
            <li
              className="flex flex-col gap-2 border border-double border-forest/70 px-5 py-4 outline outline-1 outline-offset-[3px] outline-forest/30"
              style={{ rotate: `${[-0.8, 0.6, -0.3][i]}deg` }}
            >
              <span className="label-mono">{cert.issuer}</span>
              <span className="font-serif text-lg text-cedar">{cert.name}</span>
            </li>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}

export function Closing() {
  return (
    <section data-waypoint="04" aria-labelledby="closing-heading" className="mx-auto max-w-7xl px-5 pb-8 pt-12 md:px-10 md:pt-20">
      <Reveal className="flex flex-col gap-6 border-t border-cedar/40 pt-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-5">
          <SectionLabel index="04" label={home.closingLabel} />
          <h2 id="closing-heading" className="max-w-3xl text-balance font-serif text-4xl leading-[1.05] text-cedar md:text-6xl">
            {home.closingHeading}
          </h2>
          <p className="max-w-3xl text-pretty text-xl leading-relaxed text-ink">{home.closingSubtext}</p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <SayHelloButton className="group inline-flex items-center gap-3 bg-cedar px-6 py-3.5 font-mono text-[13px] uppercase tracking-[0.14em] text-paper transition-colors hover:bg-forest">
            {home.closingCta}
            <ArrowRight size={16} strokeWidth={1.5} aria-hidden className="transition-transform group-hover:translate-x-1" />
          </SayHelloButton>
          <Link href="/about" className="link-underline-grow font-mono text-[13px] uppercase tracking-[0.14em] text-cedar">
            About
          </Link>
        </div>
      </Reveal>
    </section>
  )
}
