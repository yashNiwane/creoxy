import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import markWebp from '../assets/creoxy-mark.webp'
import markPng from '../assets/creoxy-mark.png'
import { PageMeta } from '../components/PageMeta'
import { PageHero } from '../components/PageHero'
import { SectionHeading } from '../components/SectionHeading'
import { ProcessStepsGrid } from '../components/ProcessStepsGrid'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { BRAND } from '../data/creoxy'
import { useLanguage } from '../i18n/LanguageContext'

const PRINCIPLES = [
  {
    title: 'Clear Scope',
    description: 'Deliverables and pricing locked before code.',
  },
  {
    title: 'Clean Code',
    description: 'Fast components over heavy page builders.',
  },
  {
    title: 'Conversion First',
    description: 'WhatsApp, forms, and Maps front and center.',
  },
  {
    title: 'Built to Scale',
    description: 'Launch at ₹1,999 and expand into apps or AI.',
  },
]

export function AboutPage() {
  const { t } = useLanguage()

  return (
    <>
      <PageMeta
        title="About Creoxy | Web, Mobile & AI Engineering Agency"
        description="Learn how Creoxy builds fast websites, web applications, mobile apps, and AI workflows with honest scoping and direct engineering support."
      />

      <PageHero
        eyebrow={t.aboutPage.eyebrow}
        title={t.aboutPage.title}
        description={t.aboutPage.body}
        aside={
          <div className="relative flex flex-col items-center justify-center gap-5 overflow-hidden rounded-3xl border border-[var(--border-dark)] bg-[var(--bg-dark-elevated)] px-8 pt-12 pb-9 text-center shadow-[var(--shadow-elevated)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-1/2 flex -translate-x-1/2 flex-col items-center"
            >
              <span className="h-12 w-0.5 bg-[var(--cord-accent)]" />
              <span className="-mt-1 h-2.5 w-2.5 rounded-full bg-[var(--cord-accent)]" />
            </div>

            <div className="charm-badge flex h-28 w-28 items-center justify-center p-5 sm:h-32 sm:w-32">
              <picture className="h-full w-full">
                <source srcSet={markWebp} type="image/webp" />
                <img
                  src={markPng}
                  alt="Creoxy folded ribbon emblem"
                  width={128}
                  height={128}
                  className="h-full w-full object-contain"
                />
              </picture>
            </div>

            <div className="relative flex flex-col gap-1.5">
              <p className="font-display text-2xl font-extrabold text-white">Creoxy</p>
              <p className="font-mono text-xs tracking-[0.08em] text-[var(--accent-text-on-dark)] uppercase">
                Websites · Web Apps · Mobile · AI
              </p>
            </div>
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/services"
            className="btn-press inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-[var(--stone-50)] px-5 py-2.5 text-sm font-bold text-[var(--stone-900)] hover:bg-[var(--stone-100)]"
          >
            <span>{t.aboutPage.exploreServices}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <WhatsAppButton
            size="md"
            variant="dark"
            message={BRAND.defaultWhatsappMessage}
          >
            {t.aboutPage.talkToCreoxy}
          </WhatsAppButton>
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        <SectionHeading
          eyebrow={t.aboutPage.standardsEyebrow}
          title={t.aboutPage.standardsTitle}
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-3 rounded-3xl border border-[var(--border-ink)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)]"
            >
              <span className="charm-badge inline-flex h-10 w-10 shrink-0 items-center justify-center text-[var(--cord-accent)]">
                <Check className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="font-display text-lg font-extrabold text-[var(--text-primary)]">
                {item.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-[var(--border-ink)] bg-[var(--bg-subtle)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <SectionHeading
            eyebrow={t.aboutPage.processEyebrow}
            title={t.aboutPage.processTitle}
          />

          <ProcessStepsGrid />
        </div>
      </section>
    </>
  )
}
