import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, MessageCircle, Phone, ArrowUpRight, X } from 'lucide-react'
import { BrandLogo } from './BrandLogo'
import { WhatsAppButton } from './WhatsAppButton'
import { BRAND, NAV_ITEMS, buildWhatsAppUrl } from '../data/creoxy'

interface LayoutProps {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const headerRef = useRef<HTMLElement>(null)
  const mainRef = useRef<HTMLElement>(null)
  const footerRef = useRef<HTMLElement>(null)

  // Close drawer on route navigation
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  // Manage inert background, Escape key, and focus transfer for mobile drawer
  useEffect(() => {
    const headerEl = headerRef.current as (HTMLElement & { inert: boolean }) | null
    const mainEl = mainRef.current as (HTMLElement & { inert: boolean }) | null
    const footerEl = footerRef.current as (HTMLElement & { inert: boolean }) | null

    if (menuOpen) {
      if (headerEl) headerEl.inert = true
      if (mainEl) mainEl.inert = true
      if (footerEl) footerEl.inert = true
      document.body.style.overflow = 'hidden'
      closeButtonRef.current?.focus()

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          setMenuOpen(false)
          menuButtonRef.current?.focus()
        }
      }
      window.addEventListener('keydown', handleKeyDown)
      return () => {
        window.removeEventListener('keydown', handleKeyDown)
        document.body.style.overflow = ''
        if (headerEl) headerEl.inert = false
        if (mainEl) mainEl.inert = false
        if (footerEl) footerEl.inert = false
      }
    }

    if (headerEl) headerEl.inert = false
    if (mainEl) mainEl.inert = false
    if (footerEl) footerEl.inert = false
    document.body.style.overflow = ''
  }, [menuOpen])

  const closeDrawer = () => {
    setMenuOpen(false)
    requestAnimationFrame(() => {
      menuButtonRef.current?.focus()
    })
  }

  return (
    <div className="flex min-h-dvh flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[var(--stone-900)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <header
        ref={headerRef}
        className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/95 backdrop-blur-md"
      >
        <div className="mx-auto flex h-[var(--header-height)] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="rounded-lg py-1 pr-2"
            aria-label="Creoxy Home"
          >
            <BrandLogo tone="light" size="md" />
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]/70 hover:text-[var(--text-primary)]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <WhatsAppButton
              size="sm"
              variant="outline"
              message={BRAND.defaultWhatsappMessage}
            >
              WhatsApp
            </WhatsAppButton>
            <Link
              to="/launch-package"
              className="btn-press inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-[var(--accent-solid)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--accent-solid-hover)]"
            >
              <span className="tabular-nums">Launch at ₹1,999</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            className="btn-press inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {menuOpen ? (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 flex justify-end lg:hidden"
        >
          <div
            className="fixed inset-0 bg-[var(--stone-900)]/55 backdrop-blur-xs"
            aria-hidden="true"
            onClick={closeDrawer}
          />
          <div className="relative z-10 flex h-dvh w-full max-w-xs flex-col justify-between overflow-y-auto overscroll-contain border-l border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 shadow-2xl">
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                <BrandLogo tone="light" size="sm" />
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeDrawer}
                  aria-label="Close navigation menu"
                  className="btn-press inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex min-h-11 items-center justify-between rounded-xl px-4 py-2.5 text-base font-medium transition-colors duration-150 ${
                        isActive
                          ? 'bg-[var(--stone-900)] text-white'
                          : 'text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                  </NavLink>
                ))}
              </nav>
            </div>

            <div className="flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-5">
              <Link
                to="/launch-package"
                onClick={() => setMenuOpen(false)}
                className="btn-press inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[var(--accent-solid)] px-4 py-3 text-sm font-semibold text-white"
              >
                <span className="tabular-nums">Launch Website at ₹1,999</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <WhatsAppButton
                size="md"
                variant="solid"
                className="w-full"
                message={BRAND.defaultWhatsappMessage}
              >
                WhatsApp {BRAND.phoneDisplay}
              </WhatsAppButton>
              <a
                href={BRAND.phoneHref}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span className="tabular-nums">{BRAND.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      ) : null}

      <main ref={mainRef} id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>

      <footer
        ref={footerRef}
        className="surface-dark border-t border-[var(--border-dark)] bg-[var(--bg-dark)] text-[var(--text-on-dark)]"
      >
        <div className="mx-auto max-w-7xl px-4 pt-14 pb-20 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
            <div className="flex flex-col gap-5 lg:col-span-5">
              <Link to="/" className="w-fit rounded-lg">
                <BrandLogo tone="dark" size="md" />
              </Link>
              <p className="max-w-md text-sm leading-relaxed text-[var(--text-on-dark-muted)]">
                Creoxy builds business websites, web applications, mobile apps, and AI workflows.
                Direct engineering, transparent pricing, and reliable post-launch support.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <WhatsAppButton
                  size="sm"
                  variant="dark"
                  message={BRAND.defaultWhatsappMessage}
                >
                  WhatsApp Enquiry
                </WhatsAppButton>
                <a
                  href={BRAND.phoneHref}
                  className="btn-press inline-flex min-h-10 items-center gap-2 rounded-xl border border-[var(--border-dark)] bg-[var(--bg-dark-elevated)] px-3.5 py-2 text-sm font-medium text-[var(--text-on-dark)] hover:border-[var(--stone-500)]"
                >
                  <Phone className="h-4 w-4 text-[var(--accent-text-on-dark)]" aria-hidden="true" />
                  <span className="tabular-nums">{BRAND.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-3">
              <h3 className="font-mono text-xs font-semibold tracking-[0.08em] text-[var(--accent-text-on-dark)] uppercase">
                Navigation
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="inline-flex min-h-8 items-center text-[var(--text-on-dark-muted)] transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4">
              <h3 className="font-mono text-xs font-semibold tracking-[0.08em] text-[var(--accent-text-on-dark)] uppercase">
                Launch Offer
              </h3>
              <div className="mt-4 rounded-2xl border border-[var(--border-dark)] bg-[var(--bg-dark-elevated)] p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-base font-semibold text-white">
                    Business Website Launch Package
                  </span>
                  <span className="font-mono-num text-lg font-bold text-[var(--accent-text-on-dark)]">
                    ₹1,999
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-on-dark-muted)]">
                  Includes responsive site, 1-year domain, hosting, SSL, maintenance, and WhatsApp
                  setup. Custom features charged separately; renewals apply at current rates.
                </p>
                <Link
                  to="/launch-package"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-text-on-dark)] hover:underline"
                >
                  <span>Inspect full package details</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-[var(--border-dark)] pt-8 text-xs text-[var(--text-on-dark-muted)] sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Creoxy. All rights reserved.</p>
            <p className="tabular-nums">
              Direct WhatsApp &amp; Phone: {BRAND.phoneDisplay}
            </p>
          </div>
        </div>
      </footer>

      {/* Persistent floating WhatsApp shortcut positioned cleanly inside safe areas */}
      <a
        href={buildWhatsAppUrl(BRAND.defaultWhatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Creoxy on WhatsApp"
        className="btn-press fixed right-4 bottom-4 z-30 inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--wa-solid)] px-4 py-3 text-sm font-semibold text-white shadow-lg ring-1 ring-black/10 hover:bg-[var(--wa-solid-hover)] sm:right-6 sm:bottom-6"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" strokeWidth={2} />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </div>
  )
}
