import Link from 'next/link'
import { contact, footer, nav, site } from '@/data/content'
import { Fern } from './botanicals'

export function SiteFooter({ buildYear }: { buildYear: number }) {
  return (
    <footer className="relative mt-16 border-t border-paper-border md:mt-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 md:grid-cols-12 md:px-10 md:py-12">
        <div className="flex items-end gap-5 md:col-span-5">
          <Fern className="h-28 w-16 shrink-0 text-forest" seed={4} fronds={11} />
          <div className="flex flex-col gap-2">
            <p className="font-serif text-2xl text-cedar">{site.name}</p>
            <p className="label-mono normal-case tracking-[0.06em]">{footer.note}</p>
          </div>
        </div>
        <div className="flex flex-col gap-3 font-mono text-[13px] leading-relaxed text-forest md:col-span-4">
          <p>{footer.colophon}</p>
          <p>{site.location}</p>
          <p className="text-xs text-forest/70">© {buildYear}</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <ul className="flex flex-col gap-2.5 font-mono text-[13px] uppercase tracking-[0.12em] text-cedar">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-underline-grow">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={contact.github.href} target="_blank" rel="noreferrer" className="link-underline-grow">
                GitHub
              </a>
            </li>
            <li>
              <a href={contact.linkedin.href} target="_blank" rel="noreferrer" className="link-underline-grow">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="link-underline-grow">
                Email
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}
