import { Phone, MessageCircle, Check, ArrowUpRight } from 'lucide-react'
import { PageMeta } from '../components/PageMeta'
import { PageHero } from '../components/PageHero'
import { EnquiryForm } from '../components/EnquiryForm'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { BRAND, buildWhatsAppUrl } from '../data/creoxy'
import { useLanguage } from '../i18n/LanguageContext'

const QUICK_TOPICS = [
  {
    label: 'Book ₹1,999 Launch Package',
    message: 'Hello Creoxy, I want to book the ₹1,999 Business Website Launch Package.',
  },
  {
    label: 'Custom Web Application',
    message: 'Hello Creoxy, I want to discuss building a custom Web Application.',
  },
  {
    label: 'Mobile App Enquiry',
    message: 'Hello Creoxy, I would like to discuss a Mobile Application project.',
  },
  {
    label: 'AI Automation Setup',
    message: 'Hello Creoxy, I want to explore AI Automation for my business.',
  },
]

const ONBOARDING_PREP = [
  'Business name & goal',
  'Pages or features needed',
  '₹1,999 Launch or custom',
]

export function ContactPage() {
  const { t } = useLanguage()

  return (
    <>
      <PageMeta
        title="Contact Creoxy | WhatsApp +91 9356965876"
        description="Contact Creoxy on WhatsApp (+91 9356965876) or submit your project brief to start a website, web app, mobile app, or AI automation build."
      />

      <PageHero
        eyebrow={t.contactPage.eyebrow}
        title={t.contactPage.title}
        description={t.contactPage.desc}
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid min-w-0 gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <EnquiryForm />
          </div>

          <aside className="flex min-w-0 flex-col gap-6 lg:col-span-5">
            {/* Direct WhatsApp & Phone Card */}
            <div className="studio-dark surface-dark relative overflow-hidden rounded-3xl border border-[var(--border-dark)] p-6 text-[var(--text-on-dark)] shadow-[var(--shadow-elevated)] sm:p-7">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-[var(--cord-accent)]"
              />
              <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.1em] text-[var(--accent-text-on-dark)] uppercase">
                <span className="h-2 w-2 rounded-full bg-[var(--cord-accent)]" aria-hidden="true" />
                <span>{t.contactPage.directEyebrow}</span>
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
                {t.contactPage.directTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-on-dark-muted)]">
                {t.contactPage.directDesc}
              </p>

              <div className="mt-5 flex flex-col gap-3">
                <WhatsAppButton
                  size="lg"
                  variant="dark"
                  className="w-full"
                  message={BRAND.defaultWhatsappMessage}
                >
                  WhatsApp {BRAND.phoneDisplay}
                </WhatsAppButton>

                <a
                  href={BRAND.phoneHref}
                  className="btn-press inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[var(--border-dark)] bg-[var(--bg-dark-elevated)] px-5 py-3 text-base font-semibold text-white hover:border-[var(--border-dark-strong)]"
                >
                  <Phone className="h-4 w-4 text-[var(--accent-text-on-dark)]" aria-hidden="true" />
                  <span className="tabular-nums">{t.contactPage.callPrefix} {BRAND.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* One-tap WhatsApp Topic Shortcuts */}
            <div className="rounded-3xl border border-[var(--border-ink)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)]">
              <h3 className="font-display text-lg font-extrabold text-[var(--text-primary)]">
                {t.contactPage.quickTitle}
              </h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {t.contactPage.quickDesc}
              </p>
              <div className="mt-4 flex flex-col gap-2.5">
                {QUICK_TOPICS.map((topic) => (
                  <a
                    key={topic.label}
                    href={buildWhatsAppUrl(topic.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press flex min-h-11 items-center justify-between gap-3 rounded-full border border-[var(--border-ink)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--wa-solid)] hover:bg-[var(--wa-soft)]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <MessageCircle
                        className="h-4 w-4 shrink-0 text-[var(--wa-text)]"
                        aria-hidden="true"
                      />
                      <span>{topic.label}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {/* Helpful preparation info */}
            <div className="rounded-3xl border border-[var(--border-ink)] bg-[var(--bg-subtle)] p-6">
              <h3 className="font-display text-base font-extrabold text-[var(--text-primary)]">
                {t.contactPage.prepTitle}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {ONBOARDING_PREP.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-ink)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)]"
                  >
                    <Check
                      className="h-3.5 w-3.5 shrink-0 text-[var(--cord-accent)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
