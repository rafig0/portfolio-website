'use client'

import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { nav, site } from '@/data/content'
import { SayHelloButton } from './contact-panel'

export function SiteHeader() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header className="sticky top-0 z-40 border-b border-paper-border/70 bg-paper/85 backdrop-blur-[6px]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 md:px-10">
        <Link href="/" className="font-serif text-xl text-cedar md:text-[1.4rem]">
          {site.name}
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={cn(
                'font-mono text-[13px] uppercase tracking-[0.14em] text-cedar',
                isActive(item.href) ? 'link-underline' : 'link-underline-grow',
              )}
            >
              {item.label}
            </Link>
          ))}
          <SayHelloButton className="border border-cedar px-3.5 py-2 font-mono text-[13px] uppercase tracking-[0.14em] text-cedar transition-colors hover:bg-cedar hover:text-paper" />
        </nav>

        <button
          type="button"
          className="-mr-2 p-2 text-cedar md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X size={22} strokeWidth={1.5} aria-hidden /> : <Menu size={22} strokeWidth={1.5} aria-hidden />}
          <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" aria-label="Primary" className="border-t border-paper-border px-5 pb-6 pt-2 md:hidden">
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.href} className="border-b border-paper-border">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className="block py-4 font-serif text-2xl text-cedar"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <SayHelloButton className="mt-5 border border-cedar px-4 py-2.5 font-mono text-[13px] uppercase tracking-[0.14em] text-cedar" />
        </nav>
      )}
    </header>
  )
}
