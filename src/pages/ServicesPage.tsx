import { Link } from 'react-router-dom'
import { Check, ArrowRight, Globe, LayoutGrid, Smartphone, Bot, Wrench } from 'lucide-react'
import { PageMeta } from '../components/PageMeta'
import { PageHero } from '../components/PageHero'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { SERVICES } from '../data/creoxy'
import { useLanguage } from '../i18n/LanguageContext'

const SERVICE_ICONS = {
  'website-development': Globe,
  'web-applications': LayoutGrid,
  'mobile-applications': Smartphone,
  'ai-automation': Bot,
  'custom-digital-solutions': Wrench,
} as const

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

      <PageHero
        eyebrow={t.servicesPage.eyebrow}
        title={t.servicesPage.title}
        description={t.servicesPage.desc}
      >
        <div className="flex flex-wrap gap-2">
          {SERVICES.map((service) => (
            <a
              key={service.id}
              href={`#${service.id}`}
              className="btn-press inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--border-dark)] bg-[var(--bg-dark-elevated)] px-4 py-2 text-sm font-medium text-[var(--text-on-dark)] hover:border-[var(--cord-accent)] hover:text-white"
            >
              <span className="font-mono-num text-xs font-bold text-[var(--cord-accent)]">
                {service.code}
              </span>
              <span>{service.title}</span>
            </a>
          ))}
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col gap-8">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS] ?? Globe
            const planParam = CONTACT_PLAN_MAP[service.id] ?? 'custom'

            return (
              <article
                key={service.id}
                id={service.id}
                className="grid min-w-0 overflow-hidden rounded-3xl border border-[var(--border-ink)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)] lg:grid-cols-12"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[var(--bg-dark)] lg:col-span-6 lg:aspect-auto lg:min-h-[320px]">
                  <img
                    src={service.visual}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2.5">
                    <span className="charm-badge inline-flex h-10 w-10 items-center justify-center text-[var(--cord-accent)]">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <span className="font-mono-num rounded-full border border-white/15 bg-[var(--bg-dark)]/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                      {service.code}
                    </span>
                  </div>
                </div>

                <div className="flex min-w-0 flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-6">
                  <div>
                    <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.06em] text-[var(--accent-text)] uppercase">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--cord-accent)]" aria-hidden="true" />
                      <span>{t.servicesPage.bestFor}: {service.bestFor}</span>
                    </p>

                    <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-[-0.025em] text-[var(--text-primary)] sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-2 text-base text-[var(--text-secondary)]">
                      {service.summary}
                    </p>

                    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 rounded-xl border border-[var(--border-ink)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)]"
                        >
                          <Check
                            className="h-4 w-4 shrink-0 text-[var(--cord-accent)]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border-ink)] pt-5">
                    <WhatsAppButton
                      size="md"
                      variant="solid"
                      message={service.whatsappPrompt}
                    >
                      {t.servicesPage.enquireWhatsapp}
                    </WhatsAppButton>
                    <Link
                      to={`/contact?plan=${planParam}`}
                      className="btn-press inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-ink-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                    >
                      <span>{t.servicesPage.sendBriefFor} {service.title}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        {/* Starter package banner */}
        <div className="studio-dark surface-dark relative mt-12 flex flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl border border-[var(--border-dark)] p-7 text-[var(--text-on-dark)] shadow-[var(--shadow-elevated)] sm:p-10 lg:flex-row lg:items-center">
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-[var(--cord-accent)] lg:inset-y-0 lg:right-auto lg:left-0 lg:h-auto lg:w-1.5"
          />
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.1em] text-[var(--accent-text-on-dark)] uppercase">
              <span className="h-2 w-2 rounded-full bg-[var(--cord-accent)]" aria-hidden="true" />
              <span>{t.servicesPage.starterEyebrow}</span>
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.02em] text-white sm:text-3xl">
              {t.servicesPage.starterTitle}
            </h2>
            <p className="mt-2 text-sm text-[var(--text-on-dark-muted)] sm:text-base">
              {t.servicesPage.starterDesc}
            </p>
          </div>
          <Link
            to="/launch-package"
            className="btn-press inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-[var(--accent-solid)] px-6 py-3 text-base font-semibold text-white hover:bg-[var(--accent-solid-hover)]"
          >
            <span>{t.servicesPage.starterBtn}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  )
}
