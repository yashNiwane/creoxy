import { Phone, MessageCircle, Check, ArrowUpRight } from 'lucide-react'
import { PageMeta } from '../components/PageMeta'
import { SectionHeading } from '../components/SectionHeading'
import { EnquiryForm } from '../components/EnquiryForm'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { BRAND, buildWhatsAppUrl } from '../data/creoxy'
import businessChatSvg from '../assets/vectors/business-chat.svg'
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
  'Your business name and a short summary of what you sell or offer',
  'Preferred pages, features, or reference links you like',
  'Whether you are starting with the ₹1,999 Launch Package or a custom build',
]

export function ContactPage() {
  const { t } = useLanguage()

  return (
    <>
      <PageMeta
        title="Contact Creoxy | WhatsApp +91 9356965876"
        description="Contact Creoxy on WhatsApp (+91 9356965876) or submit your project brief to start a website, web app, mobile app, or AI automation build."
      />

      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow={t.contactPage.eyebrow}
            title={t.contactPage.title}
            description={t.contactPage.desc}
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid min-w-0 gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <EnquiryForm />
          </div>

          <aside className="flex min-w-0 flex-col gap-6 lg:col-span-5">
            {/* Direct WhatsApp & Phone Card */}
            <div className="surface-dark rounded-3xl border border-[var(--border-dark)] bg-[var(--bg-dark)] p-6 text-[var(--text-on-dark)] sm:p-7">
              <p className="font-mono text-xs font-semibold tracking-[0.08em] text-[var(--accent-text-on-dark)] uppercase">
                Direct Contact
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-white">
                WhatsApp &amp; Phone Enquiries
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-on-dark-muted)]">
                Message anytime with your business name and project type. Direct phone calls and
                WhatsApp enquiries go to the same number.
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
                  className="btn-press inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[var(--border-dark)] bg-[var(--bg-dark-elevated)] px-5 py-3 text-base font-semibold text-white hover:border-[var(--stone-500)]"
                >
                  <Phone className="h-4 w-4 text-[var(--accent-text-on-dark)]" aria-hidden="true" />
                  <span className="tabular-nums">Call {BRAND.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* One-tap WhatsApp Topic Shortcuts */}
            <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)]">
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Quick WhatsApp Shortcuts
              </h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Pick a topic to open WhatsApp with a pre-filled starter message.
              </p>
              <div className="mt-4 flex flex-col gap-2.5">
                {QUICK_TOPICS.map((topic) => (
                  <a
                    key={topic.label}
                    href={buildWhatsAppUrl(topic.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press flex min-h-11 items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--wa-solid)] hover:bg-[var(--wa-soft)]"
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
            <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-6">
              <div className="mb-4 flex items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                <img
                  src={businessChatSvg}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-32 w-full max-w-[220px] object-contain"
                />
              </div>
              <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                What helps us scope faster
              </h3>
              <ul className="mt-3 flex flex-col gap-2.5">
                {ONBOARDING_PREP.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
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
          </aside>
        </div>
      </section>
    </>
  )
}
