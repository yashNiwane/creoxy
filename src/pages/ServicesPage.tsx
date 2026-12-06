import { Link } from 'react-router-dom'
import { Check, ArrowRight, Globe, LayoutGrid, Smartphone, Bot, Wrench } from 'lucide-react'
import { PageMeta } from '../components/PageMeta'
import { SectionHeading } from '../components/SectionHeading'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { SERVICES } from '../data/creoxy'
import { useLanguage } from '../i18n/LanguageContext'
import buildingWebsitesSvg from '../assets/vectors/building-websites.svg'
import devProductivitySvg from '../assets/vectors/dev-productivity.svg'
import mobileDevSvg from '../assets/vectors/mobile-development.svg'
import chatBotSvg from '../assets/vectors/chat-bot.svg'
import designComponentsSvg from '../assets/vectors/design-components.svg'

const SERVICE_ICONS = {
  'website-development': Globe,
  'web-applications': LayoutGrid,
  'mobile-applications': Smartphone,
  'ai-automation': Bot,
  'custom-digital-solutions': Wrench,
} as const

const SERVICE_VECTORS: Record<string, string> = {
  'website-development': buildingWebsitesSvg,
  'web-applications': devProductivitySvg,
  'mobile-applications': mobileDevSvg,
  'ai-automation': chatBotSvg,
  'custom-digital-solutions': designComponentsSvg,
}

const CONTACT_PLAN_MAP: Record<string, string> = {
  'website-development': 'website',
  'web-applications': 'web-apps',
  'mobile-applications': 'mobile-apps',
  'ai-automation': 'ai-automation',
  'custom-digital-solutions': 'custom',
}

export function ServicesPage() {
  const { t } = useLanguage()

  return (
    <>
      <PageMeta
        title="Services | Creoxy Web, Mobile & AI Agency"
        description="Website development, web applications, mobile apps, AI automation, and custom digital engineering by Creoxy."
      />

      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow={t.servicesPage.eyebrow}
            title={t.servicesPage.title}
            description={t.servicesPage.desc}
          />

          <div className="mt-8 flex flex-wrap gap-2">
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]"
              >
                <span className="font-mono-num text-xs text-[var(--accent-text)]">
                  {service.code}
                </span>
                <span>{service.title}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col gap-8">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS] ?? Globe
            const vectorIllustration = SERVICE_VECTORS[service.id]
            const planParam = CONTACT_PLAN_MAP[service.id] ?? 'custom'

            return (
              <article
                key={service.id}
                id={service.id}
                className="grid min-w-0 gap-8 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8 lg:grid-cols-12"
              >
                <div className="flex min-w-0 flex-col justify-between gap-5 lg:col-span-5">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono-num text-xs font-semibold text-[var(--accent-text)]">
                        SERVICE {service.code}
                      </span>
                    </div>

                    <h2 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                      {service.summary}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                    <p className="font-mono text-xs font-semibold tracking-[0.06em] text-[var(--text-muted)] uppercase">
                      Best suited for
                    </p>
                    <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                      {service.bestFor}
                    </p>
                  </div>

                  {vectorIllustration ? (
                    <div className="flex items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5">
                      <img
                        src={vectorIllustration}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="h-40 w-full max-w-[260px] object-contain"
                      />
                    </div>
                  ) : null}
                </div>

                <div className="flex min-w-0 flex-col justify-between gap-6 border-t border-[var(--border-subtle)] pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                  <div>
                    <h3 className="font-mono text-xs font-semibold tracking-[0.06em] text-[var(--accent-text)] uppercase">
                      What you get
                    </h3>
                    <p className="mt-2 text-base font-semibold text-[var(--text-primary)]">
                      {service.outcome}
                    </p>

                    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 text-sm text-[var(--text-primary)]"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <WhatsAppButton
                      size="md"
                      variant="solid"
                      message={service.whatsappPrompt}
                    >
                      Enquire on WhatsApp
                    </WhatsAppButton>
                    <Link
                      to={`/contact?plan=${planParam}`}
                      className="btn-press inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                    >
                      <span>Send brief for {service.title}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        {/* Starter package banner */}
        <div className="surface-dark mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[var(--border-dark)] bg-[var(--bg-dark)] p-7 text-[var(--text-on-dark)] sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.08em] text-[var(--accent-text-on-dark)] uppercase">
              Starter Business Offer
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Need a standard business website live fast? Start at ₹1,999.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-on-dark-muted)] sm:text-base">
              Includes responsive business pages, 1-year domain, hosting, SSL, maintenance, Maps,
              and WhatsApp integration. Custom features are quoted separately.
            </p>
          </div>
          <Link
            to="/launch-package"
            className="btn-press inline-flex min-h-12 shrink-0 items-center gap-2 rounded-xl bg-[var(--accent-solid)] px-6 py-3 text-base font-semibold text-white hover:bg-[var(--accent-solid-hover)]"
          >
            <span>See ₹1,999 Package</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  )
}
