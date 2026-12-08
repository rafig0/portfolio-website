import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { home, site } from '@/data/content'
import { GithubIcon } from '@/components/journal/brand-icons'
import { PlateZero } from '@/components/journal/botanicals'
import { ContourBackdrop } from '@/components/journal/contour-backdrop'
import { SpecimenLabel } from '@/components/journal/devices'
import { HeadlineReveal, Reveal } from '@/components/journal/reveal'

export function Hero() {
  return (
    <section data-waypoint="00" aria-labelledby="hero-heading" className="relative overflow-hidden">
      <ContourBackdrop className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40"
        style={{ background: 'linear-gradient(to bottom, transparent, rgb(167 187 184 / 0.16) 60%, transparent)' }}
      />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-14 md:px-10 md:pb-28 md:pt-20 lg:grid-cols-12 lg:items-end lg:gap-8">
        <div className="flex flex-col gap-8 lg:col-span-9">
          <p className="label-mono flex flex-wrap items-center gap-x-3 gap-y-2">
            {home.eyebrow.map((item, i) => (
              <span key={item} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden="true" className="h-3 w-px bg-forest/40" />}
                {item}
              </span>
            ))}
          </p>
          <div id="hero-heading">
            <HeadlineReveal
              lines={home.headlineLines}
              className="font-serif text-[2.6rem] leading-[1.02] tracking-[-0.01em] text-cedar sm:text-6xl lg:text-[3.4rem] xl:text-[3.8rem]"
            />
          </div>
          <Reveal delay={0.45} className="flex max-w-xl flex-col gap-8">
            <p className="text-pretty text-lg leading-relaxed text-ink md:text-xl">{home.subtext}</p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href={home.primaryCta.href}
                className="group inline-flex items-center gap-3 bg-cedar px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-paper transition-colors hover:bg-forest"
              >
                {home.primaryCta.label}
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden className="transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={home.secondaryCta.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 border border-cedar px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-cedar transition-colors hover:bg-sage-pale"
              >
                <GithubIcon size={16} />
                {home.secondaryCta.label}
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.25} className="hidden lg:col-span-3 lg:block">
          <figure className="mx-auto flex max-w-[20rem] flex-col items-start gap-4 lg:ml-auto">
            <PlateZero className="w-full" />
            <figcaption className="flex w-full flex-wrap items-center justify-between gap-3 border-t border-paper-border pt-3">
              <span className="flex flex-col gap-1.5">
                <span className="label-mono">{home.illustrationCaption}</span>
                <span className="font-serif text-sm italic text-cedar">{home.illustrationSubcaption}</span>
              </span>
              <SpecimenLabel title="Yes, that's Pune.">{site.coordinates}</SpecimenLabel>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
