import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Mail, Menu, Phone, ArrowUpRight, X } from 'lucide-react'
import { BrandLogo } from './BrandLogo'
import { WhatsAppButton } from './WhatsAppButton'
import { TechIcon } from './TechIcon'
import { ScrollProgress } from './ui/scroll-progress'
import { DotPattern } from './ui/dot-pattern'
import { ShineBorder } from './ui/shine-border'
import { BRAND, buildWhatsAppUrl } from '../data/creoxy'
import { useLanguage } from '../i18n/LanguageContext'
import { LANGUAGE_OPTIONS } from '../i18n/translations'

interface LayoutProps {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  const { lang, setLang, t } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const navItems = [
    { label: t.nav.home, to: '/' },
    { label: t.nav.services, to: '/services' },
    { label: t.nav.launchPackage, to: '/launch-package' },
    { label: t.nav.portfolio, to: '/portfolio' },
    { label: t.nav.about, to: '/about' },
    { label: t.nav.contact, to: '/contact' },
  ]
  const { pathname } = useLocation()
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const headerRef = useRef<HTMLElement>(null)
  const mainRef = useRef<HTMLElement>(null)
  const footerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const checkScroll = () => {
      setScrolled(window.scrollY > 12)
    }
    checkScroll()
    window.addEventListener('scroll', checkScroll, { passive: true })
    return () => window.removeEventListener('scroll', checkScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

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
    <div className="flex min-h-dvh flex-col bg-white text-zinc-950">
      <ScrollProgress className="h-[2.5px] bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500" />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-zinc-950 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-200 ${
          scrolled
            ? 'border-b border-zinc-200/80 bg-white/85 shadow-[0_1px_12px_-4px_rgba(9,9,11,0.08)] backdrop-blur-xl'
            : 'border-b border-zinc-200/40 bg-white/70 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-[var(--header-height)] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="rounded-xl px-1 py-1 transition-opacity hover:opacity-85"
            aria-label="Creoxy Home"
          >
            <BrandLogo size="md" />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 rounded-full border border-zinc-200/80 bg-zinc-50/90 p-1 shadow-2xs backdrop-blur-md lg:flex"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-white font-semibold text-zinc-950 shadow-[0_1px_3px_rgba(9,9,11,0.08),0_0_0_1px_rgba(9,9,11,0.06)]'
                      : 'text-zinc-600 hover:bg-white/70 hover:text-zinc-950'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <div
              role="group"
              aria-label="Language"
              className="inline-flex items-center rounded-full border border-zinc-200/80 bg-zinc-50 p-0.5"
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  aria-pressed={lang === opt.code}
                  onClick={() => setLang(opt.code)}
                  className={`min-h-8 rounded-full px-2.5 font-mono text-[11px] font-semibold transition-all ${
                    lang === opt.code
                      ? 'bg-white text-zinc-950 shadow-2xs'
                      : 'text-zinc-500 hover:text-zinc-950'
                  }`}
                >
                  {opt.nativeLabel}
                </button>
              ))}
            </div>

            <WhatsAppButton
              size="sm"
              variant="outline"
              message={BRAND.defaultWhatsappMessage}
            >
              {t.nav.whatsapp}
            </WhatsAppButton>

            <Link
              to="/launch-package"
              className="btn-press inline-flex min-h-10 items-center gap-1.5 rounded-full bg-orange-700 px-4 py-2 text-sm font-semibold text-white shadow-[0_1px_2px_rgba(194,65,12,0.22),0_6px_16px_-6px_rgba(234,88,12,0.45)] hover:bg-orange-800"
            >
              <span className="tabular-nums">{t.nav.launchCta}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            className="btn-press inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200 bg-white text-zinc-900 shadow-2xs hover:bg-zinc-50 lg:hidden"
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
            className="fixed inset-0 bg-zinc-950/25 backdrop-blur-xs"
            aria-hidden="true"
            onClick={closeDrawer}
          />
          <div className="relative z-10 flex h-dvh w-full max-w-xs flex-col justify-between overflow-y-auto overscroll-contain border-l border-zinc-200 bg-white p-6 text-zinc-950 shadow-2xl">
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between border-b border-zinc-200/80 pb-4">
                <BrandLogo size="sm" />
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeDrawer}
                  aria-label="Close navigation menu"
                  className="btn-press inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-800 hover:bg-zinc-100"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex min-h-11 items-center justify-between rounded-xl px-4 py-2.5 text-base font-medium transition-colors duration-150 ${
                        isActive
                          ? 'bg-orange-50 font-semibold text-orange-800 ring-1 ring-orange-200/80'
                          : 'text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                  </NavLink>
                ))}
              </nav>

              <div className="flex items-center justify-between gap-1 rounded-full border border-zinc-200 bg-zinc-50 p-1">
                {LANGUAGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    aria-pressed={lang === opt.code}
                    onClick={() => setLang(opt.code)}
                    className={`min-h-9 flex-1 rounded-full px-2 text-xs font-semibold transition-all ${
                      lang === opt.code
                        ? 'bg-white text-zinc-950 shadow-2xs'
                        : 'text-zinc-500 hover:text-zinc-950'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-zinc-200/80 pt-5">
              <Link
                to="/launch-package"
                onClick={() => setMenuOpen(false)}
                className="btn-press inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-orange-700 px-4 py-3 text-sm font-semibold text-white hover:bg-orange-800"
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
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm font-medium text-zinc-900 hover:bg-zinc-100"
              >
                <Phone className="h-4 w-4 text-orange-700" aria-hidden="true" />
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
        className="relative overflow-hidden border-t border-zinc-200/80 bg-zinc-50/90 text-zinc-900"
      >
        <DotPattern
          width={24}
          height={24}
          cr={0.9}
          className="text-zinc-300/60 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_0%,black_20%,transparent_100%)]"
        />

        <div className="relative mx-auto max-w-7xl px-4 pt-14 pb-24 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
            <div className="flex flex-col gap-5 lg:col-span-4">
              <Link to="/" className="w-fit rounded-xl">
                <BrandLogo size="md" />
              </Link>
              <p className="max-w-md text-sm leading-relaxed text-zinc-600">
                {t.footer.desc}
              </p>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <WhatsAppButton
                  size="sm"
                  variant="solid"
                  message={BRAND.defaultWhatsappMessage}
                >
                  WhatsApp Enquiry
                </WhatsAppButton>
                <a
                  href={BRAND.phoneHref}
                  className="btn-press inline-flex min-h-10 items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-900 shadow-2xs hover:border-zinc-300 hover:bg-zinc-50"
                >
                  <Phone className="h-4 w-4 text-orange-700" aria-hidden="true" />
                  <span className="tabular-nums">{BRAND.phoneDisplay}</span>
                </a>
                <a
                  href={BRAND.emailHref}
                  className="btn-press inline-flex min-h-10 items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-900 shadow-2xs hover:border-zinc-300 hover:bg-zinc-50"
                >
                  <Mail className="h-4 w-4 text-orange-700" aria-hidden="true" />
                  <span>{BRAND.email}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-2">
              <h3 className="font-mono text-xs font-semibold tracking-[0.08em] text-zinc-950 uppercase">
                {t.footer.navigation}
              </h3>
              <ul className="mt-4 flex flex-col gap-2 text-sm">
                <li>
                  <Link to="/" className="inline-flex min-h-8 items-center text-zinc-600 transition-colors hover:text-orange-700">
                    {t.nav.home}
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="inline-flex min-h-8 items-center text-zinc-600 transition-colors hover:text-orange-700">
                    {t.nav.services}
                  </Link>
                </li>
                <li>
                  <Link to="/launch-package" className="inline-flex min-h-8 items-center text-zinc-600 transition-colors hover:text-orange-700">
                    {t.nav.launchPackage}
                  </Link>
                </li>
                <li>
                  <Link to="/portfolio" className="inline-flex min-h-8 items-center text-zinc-600 transition-colors hover:text-orange-700">
                    {t.nav.portfolio}
                  </Link>
                </li>
                <li>
                  <Link to="/tap2xerox" className="inline-flex min-h-8 items-center text-zinc-600 transition-colors hover:text-orange-700">
                    {t.footer.tap2xerox}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="font-mono text-xs font-semibold tracking-[0.08em] text-zinc-950 uppercase">
                {t.footer.companyLegal}
              </h3>
              <ul className="mt-4 flex flex-col gap-2 text-sm">
                <li>
                  <Link to="/about" className="inline-flex min-h-8 items-center text-zinc-600 transition-colors hover:text-orange-700">
                    {t.nav.about}
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="inline-flex min-h-8 items-center text-zinc-600 transition-colors hover:text-orange-700">
                    {t.nav.contact}
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="inline-flex min-h-8 items-center text-zinc-600 transition-colors hover:text-orange-700">
                    {t.footer.privacyPolicy}
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="inline-flex min-h-8 items-center text-zinc-600 transition-colors hover:text-orange-700">
                    {t.footer.termsOfService}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-4">
              <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-[var(--shadow-card)]">
                <ShineBorder
                  shineColor={['#FE6902', '#F59E0B', '#FB7185']}
                  borderWidth={1.25}
                  duration={12}
                />
                <p className="font-mono text-[11px] font-semibold tracking-[0.08em] text-orange-700 uppercase">
                  {t.footer.launchOffer}
                </p>
                <div className="mt-2 flex items-baseline justify-between gap-2">
                  <span className="font-display text-lg font-extrabold text-zinc-950">
                    {t.footer.launchName}
                  </span>
                  <span className="font-mono-num text-xl font-bold text-orange-700">
                    ₹1,999
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                  {t.footer.launchNote}
                </p>
                <Link
                  to="/launch-package"
                  className="btn-press mt-5 inline-flex min-h-10 items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800"
                >
                  <span>{t.footer.inspectPackage}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-zinc-200/80 pt-8 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:pr-36">
            <p>© {new Date().getFullYear()} Creoxy. {t.footer.rights}</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <Link to="/privacy" className="hover:text-zinc-950 hover:underline">
                {t.footer.privacyPolicy}
              </Link>
              <Link to="/terms" className="hover:text-zinc-950 hover:underline">
                {t.footer.termsOfService}
              </Link>
              <a href={BRAND.emailHref} className="hover:text-zinc-950 hover:underline">
                {BRAND.email}
              </a>
              <span className="tabular-nums">
                {t.footer.directLine} {BRAND.phoneDisplay}
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Persistent floating WhatsApp shortcut */}
      <a
        href={buildWhatsAppUrl(BRAND.defaultWhatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Creoxy on WhatsApp"
        className="btn-press fixed right-4 bottom-4 z-30 inline-flex min-h-12 items-center gap-2 rounded-full border border-emerald-800/15 bg-emerald-700 px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-6px_rgba(21,128,61,0.45)] hover:bg-emerald-800 sm:right-6 sm:bottom-6"
      >
        <TechIcon name="whatsapp" className="h-5 w-5 shrink-0" />
        <span className="hidden sm:inline">{t.nav.whatsappUs}</span>
      </a>
    </div>
  )
}
