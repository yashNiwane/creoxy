import { Link } from 'react-router-dom'
import { Mail, Globe, MapPin, Phone, MessageCircle, Check, ArrowUpRight } from 'lucide-react'
import { PageMeta } from '../components/PageMeta'
import { PageHero } from '../components/PageHero'
import { EnquiryForm } from '../components/EnquiryForm'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { ShineBorder } from '../components/ui/shine-border'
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
        title="Contact Creoxy | Email, WhatsApp & Business Info"
        description="Contact Creoxy via email (contact@creoxy.io), WhatsApp (+91 9356965876), or project brief for websites, apps, AI automation, or Tap2Xerox support."
        canonicalPath="/contact"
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
            <div className="relative overflow-hidden rounded-3xl border border-orange-200/90 bg-gradient-to-br from-orange-50/80 via-white to-amber-50/50 p-6 shadow-[var(--shadow-elevated)] sm:p-7">
              <ShineBorder
                shineColor={['#FE6902', '#F59E0B', '#16A34A']}
                borderWidth={1.5}
                duration={13}
              />
              <div className="relative">
                <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.08em] text-orange-800 uppercase">
                  <span className="h-2 w-2 rounded-full bg-orange-500" aria-hidden="true" />
                  <span>{t.contactPage.directEyebrow}</span>
                </p>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-zinc-950">
                  {t.contactPage.directTitle}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  {t.contactPage.directDesc}
                </p>

                <div className="mt-5 flex flex-col gap-3">
                  <WhatsAppButton
                    size="lg"
                    variant="solid"
                    className="w-full"
                    message={BRAND.defaultWhatsappMessage}
                  >
                    WhatsApp {BRAND.phoneDisplay}
                  </WhatsAppButton>

                  <a
                    href={BRAND.phoneHref}
                    className="btn-press inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-5 py-3 text-base font-semibold text-zinc-950 shadow-2xs hover:border-zinc-300 hover:bg-zinc-50"
                  >
                    <Phone className="h-4 w-4 text-orange-700" aria-hidden="true" />
                    <span className="tabular-nums">
                      {t.contactPage.callPrefix} {BRAND.phoneDisplay}
                    </span>
                  </a>

                  <a
                    href={BRAND.emailHref}
                    className="btn-press inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-5 py-3 text-base font-semibold text-zinc-950 shadow-2xs hover:border-zinc-300 hover:bg-zinc-50"
                  >
                    <Mail className="h-4 w-4 text-orange-700" aria-hidden="true" />
                    <span>{BRAND.email}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Business & Product Information */}
            <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-[var(--shadow-card)]">
              <h3 className="font-display text-lg font-extrabold text-zinc-950">
                Business &amp; Support Details
              </h3>
              <dl className="mt-4 flex flex-col gap-3 text-sm text-zinc-600">
                <div className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-zinc-950">Email</dt>
                    <dd>
                      <a
                        href={BRAND.emailHref}
                        className="text-orange-700 underline underline-offset-2"
                      >
                        {BRAND.email}
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-zinc-950">Operating Region</dt>
                    <dd>{BRAND.location} (remote delivery &amp; support)</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-zinc-950">Languages &amp; Products</dt>
                    <dd>
                      {BRAND.languages}. Studio site:{' '}
                      <span className="font-mono text-xs text-zinc-900">creoxy.io</span>. Free
                      print-shop app:{' '}
                      <Link
                        to="/tap2xerox"
                        className="font-medium text-orange-700 underline underline-offset-2"
                      >
                        Tap2Xerox
                      </Link>
                      .
                    </dd>
                  </div>
                </div>
              </dl>
              <p className="mt-4 border-t border-zinc-100 pt-3 text-xs leading-relaxed text-zinc-500">
                Enquiries, Tap2Xerox shop onboarding, privacy requests, and policy questions are
                answered directly by the Creoxy team—typically within one business day. See our{' '}
                <Link to="/privacy" className="text-orange-700 underline underline-offset-2">
                  Privacy Policy
                </Link>{' '}
                and{' '}
                <Link to="/terms" className="text-orange-700 underline underline-offset-2">
                  Terms of Service
                </Link>
                .
              </p>
            </div>

            {/* One-tap WhatsApp Topic Shortcuts */}
            <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-[var(--shadow-card)]">
              <h3 className="font-display text-lg font-extrabold text-zinc-950">
                {t.contactPage.quickTitle}
              </h3>
              <p className="mt-1 text-sm text-zinc-600">{t.contactPage.quickDesc}</p>
              <div className="mt-4 flex flex-col gap-2.5">
                {QUICK_TOPICS.map((topic) => (
                  <a
                    key={topic.label}
                    href={buildWhatsAppUrl(topic.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press flex min-h-11 items-center justify-between gap-3 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm font-semibold text-zinc-900 hover:border-emerald-400 hover:bg-emerald-50"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <MessageCircle
                        className="h-4 w-4 shrink-0 text-emerald-700"
                        aria-hidden="true"
                      />
                      <span>{topic.label}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {/* Helpful preparation info */}
            <div className="rounded-3xl border border-zinc-200/80 bg-zinc-50 p-6">
              <h3 className="font-display text-base font-extrabold text-zinc-950">
                {t.contactPage.prepTitle}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {ONBOARDING_PREP.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-800 shadow-2xs"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0 text-orange-600" aria-hidden="true" />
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
