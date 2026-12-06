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
import { WhatsAppButton } from '../components/WhatsAppButton'
import { PendulumHero } from '../components/PendulumHero'
import { LaunchSpecCard } from '../components/LaunchSpecCard'
import { BlueprintShowcase } from '../components/BlueprintShowcase'
import { TechIcon, TECH_STACK_ITEMS } from '../components/TechIcon'
import { BRAND, SERVICES, WORK_PROCESS } from '../data/creoxy'

const SERVICE_ICONS = {
  'website-development': Globe,
  'web-applications': LayoutGrid,
  'mobile-applications': Smartphone,
  'ai-automation': Bot,
  'custom-digital-solutions': Wrench,
} as const

export function HomePage() {
  return (
    <>
      <PageMeta
        title="Creoxy | Websites, Web Apps, Mobile Apps & AI Automation"
        description="Creoxy builds fast business websites, web applications, mobile apps, and AI workflows. Start with the ₹1,999 Business Website Launch Package or request a custom build."
      />

      {/* Interactive Pendulum Hero */}
      <PendulumHero />

      {/* Core Services Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Services"
            title="Five focused capabilities under one roof."
            description="Whether you need a fast starter website, a custom operational dashboard, a mobile app, or automated AI workflows, we scope and ship every layer cleanly."
          />
          <Link
            to="/services"
            className="btn-press inline-flex min-h-11 w-fit shrink-0 items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
          >
            <span>Compare all services</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS] ?? Globe
            return (
              <article
                key={service.id}
                className="flex flex-col justify-between gap-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)]"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono-num text-xs font-semibold text-[var(--text-muted)]">
                      {service.code}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {service.summary}
                    </p>
                  </div>

                  <p className="rounded-xl bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs leading-relaxed font-medium text-[var(--text-primary)]">
                    {service.outcome}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                  <Link
                    to={`/services#${service.id}`}
                    className="inline-flex min-h-9 items-center gap-1 text-sm font-semibold text-[var(--accent-text)] hover:underline"
                  >
                    <span>See {service.title}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            )
          })}

          {/* Dedicated ₹1,999 launch card occupying the 6th slot cleanly */}
          <article className="surface-dark flex flex-col justify-between gap-5 rounded-2xl border border-[var(--border-dark)] bg-[var(--bg-dark)] p-6 text-[var(--text-on-dark)]">
            <div className="flex flex-col gap-3">
              <span className="w-fit rounded-full border border-[var(--border-dark)] bg-[var(--bg-dark-elevated)] px-3 py-1 font-mono text-xs font-semibold text-[var(--accent-text-on-dark)]">
                Starter Offer · ₹1,999
              </span>
              <h3 className="font-display text-xl font-bold text-white">
                Business Website Launch Package
              </h3>
              <p className="text-sm leading-relaxed text-[var(--text-on-dark-muted)]">
                Responsive site, 1-year domain, hosting, SSL, maintenance, WhatsApp, Google Maps,
                and core business pages ready to launch.
              </p>
            </div>
            <Link
              to="/launch-package"
              className="btn-press inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[var(--accent-solid)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-solid-hover)]"
            >
              <span>Inspect ₹1,999 Package</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </article>
        </div>

        {/* Technology & Integration Vector Strip */}
        <div className="mt-10 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="font-mono text-xs font-semibold tracking-[0.06em] text-[var(--text-muted)] uppercase">
              Technologies &amp; Integrations
            </p>
            <ul className="flex flex-wrap items-center gap-2.5">
              {TECH_STACK_ITEMS.map((item) => (
                <li
                  key={item.label}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                >
                  <TechIcon name={item.icon} className="h-3.5 w-3.5 text-[var(--accent-text)]" />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Differentiators / How Creoxy Works */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
          <SectionHeading
            eyebrow="How We Work"
            title="Direct engineering without agency bloat."
            description="Every build follows four straightforward standards so your site or app stays fast, predictable, and easy to manage."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WORK_PROCESS.map((item) => (
              <div
                key={item.step}
                className="flex flex-col gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
              >
                <span className="font-mono-num text-sm font-bold text-[var(--accent-text)]">
                  {item.step}
                </span>
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Website Launch Package Highlight Band */}
      <section className="surface-dark bg-[var(--bg-dark)] text-[var(--text-on-dark)]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
          <div className="mb-10">
            <SectionHeading
              tone="dark"
              eyebrow="Launch Offer"
              title="Launch your business website for ₹1,999."
              description="Built for small and growing businesses that want a clean, credible site online without confusing technical bills. Every deliverable below is included for year one."
            />
          </div>

          <LaunchSpecCard mode="compact" tone="dark" />
        </div>
      </section>

      {/* Portfolio Highlights (Shipped Products & Blueprints) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Selected Work"
            title="Real shipped products in production."
            description="Explore live platforms and mobile apps built across voice AI, telephony, and cross-platform property marketplaces."
          />
          <Link
            to="/portfolio"
            className="btn-press inline-flex min-h-11 w-fit shrink-0 items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
          >
            <span>Open full portfolio</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10">
          <BlueprintShowcase limit={2} showFilters={false} />
        </div>
      </section>

      {/* Closing CTA Band */}
      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 shadow-[var(--shadow-card)] sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold tracking-[0.08em] text-[var(--accent-text)] uppercase">
                Start Today
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                Ready to launch a site or build a custom product?
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-[var(--text-secondary)]">
                Message us directly on WhatsApp at{' '}
                <strong className="tabular-nums text-[var(--text-primary)]">
                  {BRAND.phoneDisplay}
                </strong>{' '}
                or fill out the short project brief form.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <WhatsAppButton
                size="lg"
                variant="solid"
                message={BRAND.defaultWhatsappMessage}
              >
                WhatsApp {BRAND.phoneDisplay}
              </WhatsAppButton>
              <Link
                to="/contact"
                className="btn-press inline-flex min-h-12 items-center gap-2 rounded-xl bg-[var(--stone-900)] px-6 py-3 text-base font-semibold text-white hover:bg-[var(--stone-800)]"
              >
                <span>Open Enquiry Form</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
