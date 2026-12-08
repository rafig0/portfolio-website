import { DistributionFigure } from '@/components/figures/distribution-figure'
import { HomelabFigure } from '@/components/figures/homelab-figure'
import { IvBagFigure } from '@/components/figures/iv-bag-figure'
import { RefusalBarsFigure } from '@/components/figures/refusal-bars'
import { RefusalFlowFigure } from '@/components/figures/refusal-flow'
import { SkeletonFigure } from '@/components/figures/skeleton-figure'
import { Marginalia, SpecimenLabel } from '@/components/journal/devices'
import { PhotoMount } from '@/components/journal/photo-mount'
import { Reveal } from '@/components/journal/reveal'
import { caseStudyLabels, type FigureKey, type Section } from '@/data/content'

const figures: Record<FigureKey, () => React.JSX.Element> = {
  'refusal-flow': RefusalFlowFigure,
  'refusal-bars': RefusalBarsFigure,
  distribution: DistributionFigure,
  skeleton: SkeletonFigure,
  'iv-bag': IvBagFigure,
  homelab: HomelabFigure,
}

function Row({ index, margin, children }: { index: number; margin?: React.ReactNode; children: React.ReactNode }) {
  return (
    <Reveal>
      <section data-waypoint={String(index + 1).padStart(2, '0')} className="grid gap-5 py-8 md:py-10 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-5 lg:col-span-3">
          <span className="label-mono">§ {String(index + 1).padStart(2, '0')}</span>
          {margin && <div className="hidden lg:block">{margin}</div>}
        </div>
        <div className="min-w-0 lg:col-span-8 lg:col-start-4">{children}</div>
        {margin && <div className="lg:hidden">{margin}</div>}
      </section>
    </Reveal>
  )
}

const H = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mb-6 font-serif text-3xl leading-tight text-cedar md:text-4xl">{children}</h2>
)

export function CaseSection({ section, index }: { section: Section; index: number }) {
  switch (section.type) {
    case 'text':
      return (
        <Row index={index} margin={section.margin && <Marginalia>{section.margin}</Marginalia>}>
          <H>{section.heading}</H>
          <div className="flex max-w-2xl flex-col gap-5">
            {section.paragraphs.map((p) => (
              <p key={p} className="text-pretty text-xl leading-relaxed text-ink md:text-[1.375rem]">
                {p}
              </p>
            ))}
          </div>
        </Row>
      )
    case 'methods':
      return (
        <Row index={index}>
          <H>{section.heading}</H>
          <ol className="flex flex-col">
            {section.steps.map((step, i) => (
              <li key={step.title} className="grid gap-2 border-t border-paper-border py-6 md:grid-cols-[3rem_1fr]">
                <span className="font-mono text-sm text-forest">{String(i + 1).padStart(2, '0')}</span>
                <div className="flex flex-col gap-2">
                  <h3 className="font-serif text-2xl text-cedar">{step.title}</h3>
                  <p className="max-w-2xl text-pretty text-xl leading-relaxed text-ink">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Row>
      )
    case 'figure': {
      const Figure = figures[section.figure]
      return (
        <Row index={index} margin={section.margin && <Marginalia arrow="down">{section.margin}</Marginalia>}>
          <figure className="flex flex-col gap-5 border-y border-cedar/30 py-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="label-mono">{section.fig}</span>
              {section.illustrative && <SpecimenLabel>{caseStudyLabels.illustrative}</SpecimenLabel>}
            </div>
            <h2 className="font-serif text-3xl text-cedar md:text-4xl">{section.title}</h2>
            <Figure />
            {section.caption && (
              <figcaption className="max-w-2xl border-t border-paper-border pt-4 font-mono text-[13px] leading-relaxed text-cedar">
                {section.caption}
              </figcaption>
            )}
          </figure>
        </Row>
      )
    }
    case 'mounts':
      return (
        <Row index={index}>
          {section.heading && <H>{section.heading}</H>}
          <div className="flex flex-col gap-8">
            {section.items.map((item) => (
              <PhotoMount key={item.label} item={item} className={item.src ? 'w-full' : 'w-full max-w-md'} />
            ))}
          </div>
        </Row>
      )
    case 'notes':
      return (
        <Row index={index}>
          <H>{section.heading}</H>
          <ol className="flex flex-col">
            {section.items.map((item, i) => (
              <li key={item} className="grid gap-2 border-t border-paper-border py-5 md:grid-cols-[3.5rem_1fr]">
                <span className="font-mono text-[13px] text-forest md:pt-1.5">n.{String(i + 1).padStart(2, '0')}</span>
                <p className="max-w-2xl text-pretty text-xl leading-relaxed text-ink">{item}</p>
              </li>
            ))}
          </ol>
        </Row>
      )
    case 'findings':
      return (
        <Row index={index} margin={section.margin && <Marginalia>{section.margin}</Marginalia>}>
          <H>{section.heading}</H>
          <p className="max-w-2xl text-pretty font-serif text-2xl leading-snug text-cedar md:text-[1.85rem]">{section.body}</p>
        </Row>
      )
    case 'limitations':
      return (
        <Row index={index}>
          <H>{section.heading}</H>
          <ul className="flex max-w-2xl flex-col gap-3">
            {section.items.map((item) => (
              <li key={item} className="flex gap-4 text-lg leading-relaxed text-ink">
                <span aria-hidden="true" className="mt-[0.8em] h-px w-4 shrink-0 bg-forest" />
                {item}
              </li>
            ))}
          </ul>
        </Row>
      )
    case 'pinned':
      return (
        <Row index={index}>
          <div className="mount relative max-w-xl -rotate-[0.8deg] px-6 pb-6 pt-8">
            <span aria-hidden="true" className="absolute left-1/2 top-2.5 size-2.5 -translate-x-1/2 rounded-full border border-cedar bg-earth/70" />
            <h2 className="label-mono mb-3">{section.heading}</h2>
            <p className="text-pretty text-lg leading-relaxed text-ink">{section.body}</p>
          </div>
        </Row>
      )
    case 'results-slot':
      return (
        <Row index={index}>
          <H>{section.heading}</H>
          <div className="placeholder-hatch flex max-w-2xl flex-col gap-2 border border-dashed border-forest/60 px-6 py-8">
            <p className="text-xl text-ink">{section.body}</p>
            <p className="font-mono text-[13px] text-forest">{section.editHint}</p>
          </div>
        </Row>
      )
  }
}
