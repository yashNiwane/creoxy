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
    const checkScroll = () => {
      const heroThreshold = isHome ? Math.max(320, window.innerHeight - 100) : 180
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
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
          overHero
            ? 'border-b border-transparent bg-transparent'
            : 'border-b border-[var(--border-ink)] bg-[var(--bg-canvas)]/90 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-[var(--header-height)] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="surface-dark rounded-2xl border border-white/15 bg-[var(--bg-dark)]/92 px-3 py-1.5 text-[var(--text-on-dark)] shadow-[var(--shadow-dock)] backdrop-blur-md transition-colors hover:bg-[var(--bg-dark)]"
            aria-label="Creoxy Home"
          >
            <BrandLogo tone="dark" size="md" />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="surface-dark hidden items-center gap-1 rounded-full border border-white/15 bg-[var(--bg-dark)]/92 p-1 shadow-[var(--shadow-dock)] backdrop-blur-md lg:flex"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-[var(--stone-50)] font-semibold text-[var(--stone-900)]'
                      : 'text-[#e8e8e8] hover:bg-white/10 hover:text-white'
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
              className="surface-dark inline-flex items-center rounded-full border border-white/15 bg-[var(--bg-dark)]/92 p-1 shadow-[var(--shadow-dock)] backdrop-blur-md"
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  aria-pressed={lang === opt.code}
                  onClick={() => setLang(opt.code)}
                  className={`min-h-8 rounded-full px-2.5 font-mono text-xs font-semibold transition-colors ${
                    lang === opt.code
                      ? 'bg-[var(--stone-50)] text-[var(--stone-900)]'
                      : 'text-[#e8e8e8] hover:text-white'
                  }`}
                >
                  {opt.nativeLabel}
                </button>
              ))}
            </div>

            <WhatsAppButton
              size="sm"
              variant="dark"
              className="rounded-full shadow-[var(--shadow-dock)]"
              message={BRAND.defaultWhatsappMessage}
            >
              {t.nav.whatsapp}
            </WhatsAppButton>
            <Link
              to="/launch-package"
              className={`btn-press inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-white shadow-[var(--shadow-dock)] transition-colors ${
                overHero
                  ? 'surface-dark border border-white/15 bg-[var(--bg-dark)]/95 hover:bg-[var(--bg-dark-elevated)]'
                  : 'bg-[var(--accent-solid)] hover:bg-[var(--accent-solid-hover)]'
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--cord-accent)]" aria-hidden="true" />
              <span className="tabular-nums">{t.nav.launchCta}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            className="surface-dark btn-press inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-[var(--bg-dark)]/92 text-white shadow-[var(--shadow-dock)] backdrop-blur-md lg:hidden"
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
            className="fixed inset-0 bg-[var(--stone-900)]/65 backdrop-blur-xs"
            aria-hidden="true"
            onClick={closeDrawer}
          />
          <div className="studio-dark surface-dark relative z-10 flex h-dvh w-full max-w-xs flex-col justify-between overflow-y-auto overscroll-contain border-l border-[var(--border-dark)] bg-[var(--bg-dark)] p-6 text-[var(--text-on-dark)] shadow-2xl">
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between border-b border-[var(--border-dark)] pb-4">
                <BrandLogo tone="dark" size="sm" />
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeDrawer}
                  aria-label="Close navigation menu"
                  className="btn-press inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border-dark)] bg-[var(--bg-dark-elevated)] text-white hover:border-[var(--border-dark-strong)]"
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
                      `flex min-h-11 items-center justify-between rounded-full px-4 py-2.5 text-base font-medium transition-colors duration-150 ${
                        isActive
                          ? 'bg-[var(--stone-50)] font-semibold text-[var(--stone-900)]'
                          : 'text-[var(--text-on-dark)] hover:bg-white/10'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                  </NavLink>
                ))}
              </nav>

              <div className="flex items-center justify-between gap-1.5 rounded-full border border-[var(--border-dark)] bg-[var(--bg-dark-elevated)] p-1.5">
                {LANGUAGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    aria-pressed={lang === opt.code}
                    onClick={() => setLang(opt.code)}
                    className={`min-h-9 flex-1 rounded-full px-2 text-xs font-semibold transition-colors ${
                      lang === opt.code
                        ? 'bg-[var(--stone-50)] text-[var(--stone-900)]'
                        : 'text-[var(--text-on-dark-muted)] hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-[var(--border-dark)] pt-5">
              <Link
                to="/launch-package"
                onClick={() => setMenuOpen(false)}
                className="btn-press inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--accent-solid)] px-4 py-3 text-sm font-semibold text-white hover:bg-[var(--accent-solid-hover)]"
              >
                <span className="tabular-nums">Launch Website at ₹1,999</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <WhatsAppButton
                size="md"
                variant="dark"
                className="w-full"
                message={BRAND.defaultWhatsappMessage}
              >
                WhatsApp {BRAND.phoneDisplay}
              </WhatsAppButton>
              <a
                href={BRAND.phoneHref}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[var(--border-dark)] bg-[var(--bg-dark-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--text-on-dark)] hover:border-[var(--border-dark-strong)]"
              >
                <Phone className="h-4 w-4 text-[var(--accent-text-on-dark)]" aria-hidden="true" />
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
        className="studio-dark surface-dark border-t-2 border-[var(--cord-accent)] bg-[var(--bg-dark)] text-[var(--text-on-dark)]"
      >
        <div className="mx-auto max-w-7xl px-4 pt-14 pb-20 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
            <div className="flex flex-col gap-5 lg:col-span-5">
              <Link to="/" className="w-fit rounded-xl">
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
                  className="btn-press inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--border-dark)] bg-[var(--bg-dark-elevated)] px-4 py-2 text-sm font-medium text-[var(--text-on-dark)] hover:border-[var(--border-dark-strong)]"
                >
                  <Phone className="h-4 w-4 text-[var(--accent-text-on-dark)]" aria-hidden="true" />
                  <span className="tabular-nums">{BRAND.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-3">
              <h3 className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.1em] text-[var(--accent-text-on-dark)] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--cord-accent)]" aria-hidden="true" />
                <span>{t.footer.navigation}</span>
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
              <h3 className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.1em] text-[var(--accent-text-on-dark)] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--cord-accent)]" aria-hidden="true" />
                <span>{t.footer.launchOffer}</span>
              </h3>
              <div className="mt-4 rounded-3xl border border-[var(--border-dark)] bg-[var(--bg-dark-elevated)] p-6">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-base font-bold text-white">
                    {t.footer.launchName}
                  </span>
                  <span className="font-mono-num text-xl font-bold text-[var(--accent-text-on-dark)]">
                    ₹1,999
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-on-dark-muted)]">
                  {t.footer.launchNote}
                </p>
                <Link
                  to="/launch-package"
                  className="btn-press mt-5 inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[var(--stone-50)] px-4 py-2 text-xs font-bold text-[var(--stone-900)] hover:bg-[var(--stone-100)]"
                >
                  <span>{t.footer.inspectPackage}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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
        className={`btn-press fixed right-4 bottom-4 z-30 min-h-12 items-center gap-2 rounded-full border border-white/15 bg-[var(--wa-solid)] px-4 py-3 text-sm font-semibold text-white shadow-[var(--shadow-dock)] hover:bg-[var(--wa-solid-hover)] sm:right-6 sm:bottom-6 ${
          isHome && overHero ? 'hidden sm:inline-flex' : 'inline-flex'
        }`}
      >
        <TechIcon name="whatsapp" className="h-5 w-5 shrink-0" />
        <span className="hidden sm:inline">{t.nav.whatsappUs}</span>
      </a>
    </div>
  )
}
