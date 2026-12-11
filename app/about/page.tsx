import type { Metadata } from 'next'
import { CedarSprig } from '@/components/journal/botanicals'
import { SayHelloButton } from '@/components/journal/contact-panel'
import { SectionLabel, SpecimenLabel } from '@/components/journal/devices'
import { PhotoMount } from '@/components/journal/photo-mount'
import { Reveal } from '@/components/journal/reveal'
import { about, certifications, site } from '@/data/content'

export const metadata: Metadata = {
  title: 'About',
  description: about.closing,
}

export default function AboutPage() {
  const entries = [
    { label: about.education.label, title: about.education.title, sub: about.education.org, date: about.education.date },
    { label: about.leadership.label, title: about.leadership.title, sub: about.leadership.body, date: about.leadership.date },
  ]

  return (
    <div className="mx-auto max-w-7xl px-5 pb-10 pt-12 md:px-10 md:pt-16">
      <header data-waypoint="00" className="grid gap-8 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-7 lg:col-span-7">
          <SectionLabel label={about.label} />
          <h1 className="text-balance font-serif text-5xl leading-[1.02] text-cedar md:text-7xl">{about.heading}</h1>
          <p className="max-w-xl text-pretty font-serif text-2xl leading-snug text-cedar md:text-[1.75rem]">{about.closing}</p>
          <div className="flex flex-wrap items-center gap-3">
            <SpecimenLabel>{site.location}</SpecimenLabel>
            <SpecimenLabel title="Yes, that's Pune.">{site.coordinates}</SpecimenLabel>
          </div>
        </div>
        <div className="flex flex-col items-center gap-6 lg:col-span-4 lg:col-start-9">
          <PhotoMount item={about.photo} className="w-full max-w-xs pb-10 md:pb-12" sizes="320px" showCaption={false} />
          <figure className="flex flex-col items-center gap-2">
            <CedarSprig className="h-32 w-44 text-forest/85" seed={6} />
            <figcaption className="flex flex-col items-center gap-1">
              <span className="label-mono">{about.illustrationCaption}</span>
              <span className="font-serif text-sm italic text-cedar">{about.illustrationSubcaption}</span>
            </figcaption>
          </figure>
        </div>
      </header>

      <section data-waypoint="01" aria-label="About" className="mt-12 grid gap-0 lg:grid-cols-12">
        <ol className="lg:col-span-8">
          {entries.map((e) => (
            <Reveal key={e.label}>
              <li className="grid gap-2 border-t border-paper-border py-6 md:grid-cols-[12rem_1fr] md:gap-8">
                <div className="flex flex-col gap-2">
                  <span className="label-mono">{e.label}</span>
                  <span className="font-mono text-[13px] text-forest">{e.date}</span>
                </div>
                <div className="flex flex-col gap-2">
                  <h2 className="font-serif text-2xl text-cedar md:text-3xl">{e.title}</h2>
                  <p className="max-w-xl text-pretty text-xl leading-relaxed text-ink">{e.sub}</p>
                </div>
              </li>
            </Reveal>
          ))}
          <Reveal>
            <li className="grid gap-4 border-y border-paper-border py-6 md:grid-cols-[12rem_1fr] md:gap-8">
              <span className="label-mono">Certifications</span>
              <ul className="flex flex-col gap-2">
                {certifications.map((c) => (
                  <li key={c.name} className="flex items-baseline gap-3 text-lg text-ink">
                    <span>{c.name}</span>
                    <span aria-hidden="true" className="dotted-leader" />
                    <span className="font-mono text-[13px] text-forest">{c.issuer}</span>
                  </li>
                ))}
              </ul>
            </li>
          </Reveal>
        </ol>
      </section>

      <div data-waypoint="02" className="mt-12 flex flex-wrap items-center gap-6">
        <SayHelloButton className="bg-cedar px-6 py-3.5 font-mono text-[13px] uppercase tracking-[0.14em] text-paper transition-colors hover:bg-forest" />
      </div>
    </div>
  )
}
