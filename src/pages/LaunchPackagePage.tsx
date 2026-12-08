import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { PageMeta } from '../components/PageMeta'
import { PageHero } from '../components/PageHero'
import { SectionHeading } from '../components/SectionHeading'
import { LaunchSpecCard } from '../components/LaunchSpecCard'
import { LAUNCH_FAQS, LAUNCH_PACKAGE_VISUAL } from '../data/creoxy'
import { useLanguage } from '../i18n/LanguageContext'

export function LaunchPackagePage() {
  const { t } = useLanguage()
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <>
      <PageMeta
        title="Business Website Launch Package (₹1,999) | Creoxy"
        description="Complete ₹1,999 Business Website Launch Package with responsive pages, 1-year domain, hosting, SSL, maintenance, WhatsApp integration, Google Maps, and basic SEO."
      />

      <PageHero
        eyebrow={t.launchPage.eyebrow}
        title={
          <>
            {t.launchPage.titlePrefix}{' '}
            <span className="font-mono-num text-[var(--cord-accent)]">₹1,999</span>.
          </>
        }
        description={t.launchPage.desc}
        aside={
          <div className="overflow-hidden rounded-3xl border border-[var(--border-dark)] bg-[var(--bg-dark-elevated)] shadow-[var(--shadow-elevated)]">
            <div className="aspect-[16/9] overflow-hidden border-b border-[var(--border-dark)] bg-[var(--bg-dark)]">
              <img
                src={LAUNCH_PACKAGE_VISUAL}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex items-center justify-between gap-4 px-5 py-4">
              <div>
                <p className="font-mono text-xs font-semibold text-[var(--accent-text-on-dark)] uppercase">
                  {t.launchPage.checklistLabel}
                </p>
                <p className="font-mono-num mt-0.5 text-2xl font-bold text-white">
                  {t.launchPage.checklistCount}
                </p>
              </div>
              <span className="rounded-full border border-[var(--border-dark)] bg-[var(--bg-dark)] px-3 py-1 font-mono text-xs text-[var(--text-on-dark-muted)]">
                1-Yr Care
              </span>
            </div>
          </div>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        <LaunchSpecCard mode="full" tone="light" />
      </section>

      {/* FAQs */}
      <section className="border-t border-[var(--border-ink)] bg-[var(--bg-subtle)]">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
          <SectionHeading
            eyebrow={t.launchPage.faqEyebrow}
            title={t.launchPage.faqTitle}
          />

          <div className="mt-8 flex flex-col gap-3">
            {LAUNCH_FAQS.map((faq, index) => {
              const isOpen = openFaq === index
              return (
                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-2xl border transition-colors ${
                    isOpen
                      ? 'border-[var(--stone-900)]/25 bg-[var(--bg-surface)] shadow-[var(--shadow-card)]'
                      : 'border-[var(--border-ink)] bg-[var(--bg-surface)]'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    id={`faq-btn-${index}`}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start font-display text-base font-extrabold text-[var(--text-primary)] hover:bg-[var(--bg-canvas)] sm:px-6 sm:text-lg"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[var(--accent-text)] transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen ? (
                    <div
                      id={`faq-panel-${index}`}
                      role="region"
                      aria-labelledby={`faq-btn-${index}`}
                      className="border-t border-[var(--border-ink)] px-5 py-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:px-6 sm:text-base"
                    >
                      {faq.answer}
                    </div>
                  ) : null}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
