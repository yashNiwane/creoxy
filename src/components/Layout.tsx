import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, Phone, ArrowUpRight, X } from 'lucide-react'
import { BrandLogo } from './BrandLogo'
import { WhatsAppButton } from './WhatsAppButton'
import { TechIcon } from './TechIcon'
import { BRAND, buildWhatsAppUrl } from '../data/creoxy'
import { useLanguage } from '../i18n/LanguageContext'
import { LANGUAGE_OPTIONS } from '../i18n/translations'

interface LayoutProps {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  const { lang, setLang, t } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const [overHero, setOverHero] = useState(true)

  const navItems = [
    { label: t.nav.home, to: '/' },
    { label: t.nav.services, to: '/services' },
    { label: t.nav.launchPackage, to: '/launch-package' },
    { label: t.nav.portfolio, to: '/portfolio' },
    { label: t.nav.about, to: '/about' },
    { label: t.nav.contact, to: '/contact' },
  ]
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const headerRef = useRef<HTMLElement>(null)
  const mainRef = useRef<HTMLElement>(null)
  const footerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!isHome) {
      setOverHero(false)
      return
    }
    const checkScroll = () => {
      const heroThreshold = Math.max(320, window.innerHeight - 100)
      setOverHero(window.scrollY < heroThreshold)
    }
    checkScroll()
    window.addEventListener('scroll', checkScroll, { passive: true })
    window.addEventListener('resize', checkScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', checkScroll)
      window.removeEventListener('resize', checkScroll)
    }
  }, [isHome])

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
        className={`${
          isHome ? 'fixed inset-x-0 top-0' : 'sticky top-0'
        } z-40 transition-colors duration-200 ${
          overHero
            ? 'border-b border-transparent bg-transparent'
            : 'border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/95 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-[var(--header-height)] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className={`rounded-xl px-2.5 py-1 transition-colors ${
              overHero ? 'bg-[#121212]/90 text-white shadow-md ring-1 ring-white/15 backdrop-blur-sm' : ''
            }`}
            aria-label="Creoxy Home"
          >
            <BrandLogo tone={overHero ? 'dark' : 'light'} size="md" />
          </Link>

          <nav
            aria-label="Primary navigation"
            className={`hidden items-center gap-1 lg:flex ${
              overHero
                ? 'rounded-full bg-[#121212]/90 p-1 shadow-[0_10px_24px_-8px_rgba(0,0,0,0.45)] ring-1 ring-white/15 backdrop-blur-sm'
                : ''
            }`}
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  overHero
                    ? `rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 ${
                        isActive
                          ? 'bg-white text-[#111111]'
                          : 'text-[#e8e8e8] hover:bg-white/10 hover:text-white'
                      }`
                    : `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${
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

          <div className="hidden items-center gap-2.5 lg:flex">
            <div
              role="group"
              aria-label="Language"
              className={`inline-flex items-center rounded-full p-0.5 ${
                overHero
                  ? 'bg-[#121212]/90 shadow-md backdrop-blur-sm'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)]'
              }`}
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  aria-pressed={lang === opt.code}
                  onClick={() => setLang(opt.code)}
                  className={`min-h-8 rounded-full px-2.5 font-mono text-xs font-semibold transition-colors ${
                    lang === opt.code
                      ? overHero
                        ? 'bg-white text-[#111111]'
                        : 'bg-[var(--stone-900)] text-white'
                      : overHero
                        ? 'text-[#e8e8e8] hover:text-white'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {opt.nativeLabel}
                </button>
              ))}
            </div>

            <WhatsAppButton
              size="sm"
              variant={overHero ? 'dark' : 'outline'}
              className="rounded-full"
              message={BRAND.defaultWhatsappMessage}
            >
              {t.nav.whatsapp}
            </WhatsAppButton>
            <Link
              to="/launch-package"
              className={`btn-press inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-white ${
                overHero
                  ? 'bg-[#14110F] hover:bg-[#2a0c03]'
                  : 'bg-[var(--accent-solid)] hover:bg-[var(--accent-solid-hover)]'
              }`}
            >
              <span className="tabular-nums">{t.nav.launchCta}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            className={`btn-press inline-flex h-11 w-11 items-center justify-center rounded-xl lg:hidden ${
              overHero
                ? 'bg-[#121212]/90 text-white shadow-md'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
            }`}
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
                {navItems.map((item) => (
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

              <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2">
                {LANGUAGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    aria-pressed={lang === opt.code}
                    onClick={() => setLang(opt.code)}
                    className={`min-h-9 flex-1 rounded-lg px-2 text-xs font-semibold transition-colors ${
                      lang === opt.code
                        ? 'bg-[var(--stone-900)] text-white'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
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
                {t.footer.desc}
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
                {t.footer.navigation}
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5 text-sm">
                {navItems.map((item) => (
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
                {t.footer.launchOffer}
              </h3>
              <div className="mt-4 rounded-2xl border border-[var(--border-dark)] bg-[var(--bg-dark-elevated)] p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-base font-semibold text-white">
                    {t.footer.launchName}
                  </span>
                  <span className="font-mono-num text-lg font-bold text-[var(--accent-text-on-dark)]">
                    ₹1,999
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-on-dark-muted)]">
                  {t.footer.launchNote}
                </p>
                <Link
                  to="/launch-package"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-text-on-dark)] hover:underline"
                >
                  <span>{t.footer.inspectPackage}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-[var(--border-dark)] pt-8 text-xs text-[var(--text-on-dark-muted)] sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Creoxy. {t.footer.rights}</p>
            <p className="tabular-nums">
              {t.footer.directLine} {BRAND.phoneDisplay}
            </p>
          </div>
        </div>
      </footer>

      {/* Persistent floating WhatsApp shortcut (hidden on mobile over Home hero where hero already displays WhatsApp) */}
      <a
        href={buildWhatsAppUrl(BRAND.defaultWhatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Creoxy on WhatsApp"
        className={`btn-press fixed right-4 bottom-4 z-30 min-h-12 items-center gap-2 rounded-full bg-[var(--wa-solid)] px-4 py-3 text-sm font-semibold text-white shadow-lg ring-1 ring-black/10 hover:bg-[var(--wa-solid-hover)] sm:right-6 sm:bottom-6 ${
          overHero ? 'hidden sm:inline-flex' : 'inline-flex'
        }`}
      >
        <TechIcon name="whatsapp" className="h-5 w-5 shrink-0" />
        <span className="hidden sm:inline">{t.nav.whatsappUs}</span>
      </a>
    </div>
  )
}
