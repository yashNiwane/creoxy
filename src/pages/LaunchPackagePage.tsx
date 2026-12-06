import { useState } from 'react'
import { ChevronDown, CheckCircle2 } from 'lucide-react'
import { PageMeta } from '../components/PageMeta'
import { SectionHeading } from '../components/SectionHeading'
import { LaunchSpecCard } from '../components/LaunchSpecCard'
import { LAUNCH_FAQS, LAUNCH_PACKAGE } from '../data/creoxy'
import launchDaySvg from '../assets/vectors/launch-day.svg'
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

      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs font-semibold tracking-[0.08em] text-[var(--accent-text)] uppercase">
                {t.launchPage.eyebrow}
              </p>
              <h1 className="mt-3 font-display text-4xl leading-[1.1] font-extrabold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">
                {t.launchPage.titlePrefix}{' '}
                <span className="font-mono-num text-[var(--accent-text)]">₹1,999</span>.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-[1.6] text-[var(--text-secondary)] sm:text-lg">
                {t.launchPage.desc}
              </p>
            </div>

            <div className="flex flex-col gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] lg:col-span-4">
              <div className="flex items-center justify-center rounded-xl bg-[var(--bg-canvas)] p-4">
                <img
                  src={launchDaySvg}
                  alt=""
                  loading="eager"
                  decoding="async"
                  className="h-32 w-full max-w-[220px] object-contain"
                />
              </div>
              <div>
                <p className="font-mono text-xs font-semibold text-[var(--text-muted)] uppercase">
                  Complete checklist count
                </p>
                <p className="font-mono-num mt-1 text-3xl font-bold text-[var(--text-primary)]">
                  13 Included Items
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  Zero hidden setup steps. Scroll below to add optional custom features or send
                  your enquiry.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <LaunchSpecCard mode="full" tone="light" />
      </section>

      {/* Complete flat checklist summary for instant scanning */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <SectionHeading
            eyebrow="Full Checklist"
            title="Every item included in the ₹1,999 package."
            description="Review every deliverable line by line before booking."
          />

          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {LAUNCH_PACKAGE.allItems.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3.5 text-sm font-medium text-[var(--text-primary)]"
              >
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-[var(--accent-text)]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="mt-6 text-sm text-[var(--text-secondary)]">
            {LAUNCH_PACKAGE.disclaimer}
          </p>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="Questions & Answers"
          title="Clear terms before you start."
        />

        <div className="mt-8 flex flex-col gap-3">
          {LAUNCH_FAQS.map((faq, index) => {
            const isOpen = openFaq === index
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  id={`faq-btn-${index}`}
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start font-display text-base font-bold text-[var(--text-primary)] hover:bg-[var(--bg-canvas)] sm:px-6 sm:text-lg"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[var(--text-secondary)] transition-transform duration-150 ${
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
                    className="border-t border-[var(--border-subtle)] px-5 py-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:px-6 sm:text-base"
                  >
                    {faq.answer}
                  </div>
                ) : null}
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}
