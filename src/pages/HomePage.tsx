import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  LayoutGrid,
  Smartphone,
  Bot,
  Wrench,
} from 'lucide-react'
import { PageMeta } from '../components/PageMeta'
import { SectionHeading } from '../components/SectionHeading'
import { PendulumHero } from '../components/PendulumHero'
import { LaunchSpecCard } from '../components/LaunchSpecCard'
import { BlueprintShowcase } from '../components/BlueprintShowcase'
import { ProcessStepsGrid } from '../components/ProcessStepsGrid'
import { SplitCtaBanner } from '../components/SplitCtaBanner'
import { TechIcon, TECH_STACK_ITEMS } from '../components/TechIcon'
import { BRAND, LAUNCH_PACKAGE_VISUAL, SERVICES } from '../data/creoxy'
import { useLanguage } from '../i18n/LanguageContext'

const SERVICE_ICONS = {
  'website-development': Globe,
  'web-applications': LayoutGrid,
  'mobile-applications': Smartphone,
  'ai-automation': Bot,
  'custom-digital-solutions': Wrench,
} as const

export function HomePage() {
  const { t } = useLanguage()

  return (
    <>
      <PageMeta
        title="Creoxy | Websites, Web Apps, Mobile Apps & AI Automation"
        description="Creoxy builds fast business websites, web applications, mobile apps, and AI workflows. Start with the ₹1,999 Business Website Launch Package or request a custom build."
      />

      {/* Interactive Pendulum Hero */}
      <PendulumHero />

      {/* Core Services Section */}
      <section className="border-t-2 border-[var(--cord-accent)] bg-[var(--bg-canvas)]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow={t.home.servicesEyebrow}
              title={t.home.servicesTitle}
              description={t.home.servicesDesc}
            />
            <Link
              to="/services"
              className="btn-press inline-flex min-h-11 w-fit shrink-0 items-center gap-2 rounded-full border border-[var(--border-ink-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] shadow-xs hover:bg-[var(--bg-subtle)]"
            >
              <span>{t.home.compareServices}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS] ?? Globe
              return (
                <article
                  key={service.id}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[var(--border-ink)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)] transition-colors hover:border-[var(--border-ink-strong)]"
                >
                  <div className="relative aspect-[16/9] overflow-hidden border-b border-[var(--border-ink)] bg-[var(--bg-dark)]">
                    <img
                      src={service.visual}
                      alt=""
                      className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
                    />
                    <span className="charm-badge absolute bottom-3 left-4 inline-flex h-10 w-10 items-center justify-center text-[var(--cord-accent)]">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <span className="font-mono-num absolute top-3 right-4 rounded-full border border-white/15 bg-[var(--bg-dark)]/85 px-2.5 py-0.5 text-xs font-semibold text-[var(--text-on-dark)] backdrop-blur-sm">
                      {service.code}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                    <div>
                      <h3 className="font-display text-xl font-extrabold tracking-[-0.02em] text-[var(--text-primary)]">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                        {service.summary}
                      </p>
                    </div>

                    <Link
                      to={`/services#${service.id}`}
                      className="inline-flex min-h-9 w-fit items-center gap-1.5 text-sm font-semibold text-[var(--accent-text)] hover:underline"
                    >
                      <span>Explore</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              )
            })}

            {/* Dedicated ₹1,999 launch card occupying the 6th slot cleanly */}
            <article className="studio-dark surface-dark group relative flex flex-col overflow-hidden rounded-3xl border border-[var(--border-dark)] text-[var(--text-on-dark)] shadow-[var(--shadow-elevated)]">
              <div className="relative aspect-[16/9] overflow-hidden border-b border-[var(--border-dark)] bg-[var(--bg-dark)]">
                <img
                  src={LAUNCH_PACKAGE_VISUAL}
                  alt=""
                  className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 left-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[var(--bg-dark)]/85 px-3 py-1 font-mono text-xs font-semibold text-[var(--accent-text-on-dark)] backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--cord-accent)]" aria-hidden="true" />
                  <span>Starter · ₹1,999</span>
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-extrabold tracking-[-0.02em] text-white">
                      Launch Package
                    </h3>
                    <span className="font-mono-num text-xl font-bold text-[var(--cord-accent)]">
                      ₹1,999
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[var(--text-on-dark-muted)]">
                    Site, 1-year domain, hosting, SSL &amp; WhatsApp.
                  </p>
                </div>

                <Link
                  to="/launch-package"
                  className="btn-press inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--accent-solid)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-solid-hover)]"
                >
                  <span>Inspect ₹1,999 Package</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>

          {/* Technology & Integration Carbon Studio Bar */}
          <div className="studio-dark surface-dark mt-10 rounded-3xl border border-[var(--border-dark)] p-5 shadow-[var(--shadow-card)] sm:p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <p className="inline-flex shrink-0 items-center gap-2 font-mono text-xs font-semibold tracking-[0.08em] text-[var(--accent-text-on-dark)] uppercase">
                <span className="h-2 w-2 rounded-full bg-[var(--cord-accent)]" aria-hidden="true" />
                <span>{t.home.techTitle}</span>
              </p>
              <ul className="flex flex-wrap items-center gap-2">
                {TECH_STACK_ITEMS.map((item) => (
                  <li
                    key={item.label}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-dark)] bg-[var(--bg-dark-elevated)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-on-dark)]"
                  >
                    <TechIcon name={item.icon} className="h-3.5 w-3.5 text-[var(--cord-accent)]" />
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Differentiators / How Creoxy Works */}
      <section className="border-y border-[var(--border-ink)] bg-[var(--bg-subtle)]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
          <SectionHeading
            eyebrow={t.home.processEyebrow}
            title={t.home.processTitle}
            description={t.home.processDesc}
          />

          <ProcessStepsGrid />
        </div>
      </section>

      {/* Business Website Launch Package Highlight Band */}
      <section className="studio-dark surface-dark relative overflow-hidden border-b-2 border-[var(--cord-accent)] bg-[var(--bg-dark)] text-[var(--text-on-dark)]">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 540"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        >
          <line
            x1="1220"
            y1="-40"
            x2="960"
            y2="580"
            stroke="var(--cord-accent)"
            strokeWidth="2"
          />
          <circle cx="1090" cy="270" r="4" fill="var(--cord-accent)" />
        </svg>

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
          <div className="mb-10">
            <SectionHeading
              tone="dark"
              eyebrow={t.home.launchEyebrow}
              title={t.home.launchTitle}
              description={t.home.launchDesc}
            />
          </div>

          <LaunchSpecCard mode="compact" tone="dark" />
        </div>
      </section>

      {/* Portfolio Highlights (Shipped Products & Blueprints) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={t.home.workEyebrow}
            title={t.home.workTitle}
            description={t.home.workDesc}
          />
          <Link
            to="/portfolio"
            className="btn-press inline-flex min-h-11 w-fit shrink-0 items-center gap-2 rounded-full border border-[var(--border-ink-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] shadow-xs hover:bg-[var(--bg-subtle)]"
          >
            <span>{t.home.openPortfolio}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10">
          <BlueprintShowcase limit={2} showFilters={false} />
        </div>
      </section>

      {/* Closing CTA Band (Hero-inspired Split Architectural Card) */}
      <section className="border-t border-[var(--border-ink)] bg-[var(--bg-subtle)]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SplitCtaBanner
            eyebrow={t.home.closingEyebrow}
            title={t.home.closingTitle}
            description={
              <>
                {t.home.closingDesc}
                <span className="mt-2 block font-mono-num text-sm font-bold text-[var(--accent-text)]">
                  Direct WhatsApp &amp; Phone: {BRAND.phoneDisplay}
                </span>
              </>
            }
            whatsappLabel={`WhatsApp ${BRAND.phoneDisplay}`}
            whatsappMessage={BRAND.defaultWhatsappMessage}
            secondaryTo="/contact"
            secondaryLabel={t.home.openForm}
          />
        </div>
      </section>
    </>
  )
}
