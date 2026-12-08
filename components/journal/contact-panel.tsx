'use client'

import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Check, Copy, Mail, X } from 'lucide-react'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { contact, site } from '@/data/content'
import { GithubIcon, LinkedinIcon } from './brand-icons'

type ContactContextValue = { open: (trigger?: HTMLElement | null) => void }

const ContactContext = createContext<ContactContextValue | null>(null)

export function useContactPanel() {
  const ctx = useContext(ContactContext)
  if (!ctx) throw new Error('useContactPanel must be used inside ContactProvider')
  return ctx
}

export function SayHelloButton({ className, children }: { className?: string; children?: ReactNode }) {
  const { open } = useContactPanel()
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={(e) => open(e.currentTarget)}
      className={className}
    >
      {children ?? contact.panelHeading}
    </button>
  )
}

export function ContactProvider({ children, buildYear }: { children: ReactNode; buildYear: number }) {
  const [isOpen, setIsOpen] = useState(false)
  const triggerRef = useRef<HTMLElement | null>(null)

  const open = useCallback((trigger?: HTMLElement | null) => {
    triggerRef.current = trigger ?? (document.activeElement as HTMLElement | null)
    setIsOpen(true)
  }, [])

  const close = useCallback(() => {
    setIsOpen(false)
    requestAnimationFrame(() => triggerRef.current?.focus())
  }, [])

  return (
    <ContactContext.Provider value={{ open }}>
      {children}
      <AnimatePresence>{isOpen && <Panel onClose={close} buildYear={buildYear} />}</AnimatePresence>
    </ContactContext.Provider>
  )
}

function Panel({ onClose, buildYear }: { onClose: () => void; buildYear: number }) {
  const reduce = useReducedMotion()
  const panelRef = useRef<HTMLDivElement>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const panel = panelRef.current
    panel?.querySelector<HTMLElement>('[data-autofocus]')?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      if (e.key !== 'Tab' || !panel) return
      const focusables = panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
      if (focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const links = [
    { href: `mailto:${contact.email}`, label: contact.email, kind: 'Email', icon: <Mail size={18} strokeWidth={1.5} aria-hidden /> },
    { href: contact.github.href, label: contact.github.label, kind: 'GitHub', icon: <GithubIcon /> },
    { href: contact.linkedin.href, label: contact.linkedin.label, kind: 'LinkedIn', icon: <LinkedinIcon /> },
  ]

  return (
    <div className="fixed inset-0 z-50">
      <motion.div
        className="absolute inset-0 bg-cedar/25"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
        aria-hidden="true"
      />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-heading"
        className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-paper-border bg-sheet px-6 py-6 shadow-[-24px_0_48px_-24px_rgb(41_59_52/0.25)] md:px-10 md:py-10"
        initial={reduce ? { opacity: 0 } : { x: '100%' }}
        animate={reduce ? { opacity: 1 } : { x: 0 }}
        exit={reduce ? { opacity: 0 } : { x: '100%' }}
        transition={{ duration: 0.35, ease: [0.22, 0.61, 0.36, 1] }}
      >
        <div className="flex items-start justify-between gap-6">
          <p className="font-mono text-xs text-forest/70">© {buildYear}</p>
          <button
            type="button"
            onClick={onClose}
            data-autofocus
            className="-m-2 p-2 text-cedar transition-colors hover:text-forest"
          >
            <X size={20} strokeWidth={1.5} aria-hidden />
            <span className="sr-only">Close</span>
          </button>
        </div>

        <h2 id="contact-heading" className="mt-10 font-serif text-5xl leading-none text-cedar">
          {contact.panelHeading}
        </h2>
        <p className="mt-4 text-pretty text-lg leading-relaxed text-ink">{contact.panelIntro}</p>

        <ul className="mt-10 border-t border-paper-border">
          {links.map((link) => (
            <li key={link.kind} className="border-b border-paper-border">
              <a
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                className="group flex items-center gap-4 py-4 text-cedar"
              >
                <span className="text-forest">{link.icon}</span>
                <span className="flex min-w-0 flex-col gap-1.5">
                  <span className="label-mono">{link.kind}</span>
                  <span className="link-underline-grow truncate">{link.label}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={copy}
          className="mt-8 inline-flex items-center gap-2 self-start border border-forest px-4 py-2.5 font-mono text-[13px] uppercase tracking-[0.14em] text-cedar transition-colors hover:bg-sage-pale"
        >
          {copied ? <Check size={16} strokeWidth={1.5} aria-hidden /> : <Copy size={16} strokeWidth={1.5} aria-hidden />}
          {copied ? contact.copiedLabel : contact.copyLabel}
        </button>
        <p className="sr-only" role="status" aria-live="polite">
          {copied ? contact.copiedLabel : ''}
        </p>

        <p className="label-mono mt-auto pt-10 text-forest">{site.coordinates}</p>
      </motion.div>
    </div>
  )
}
