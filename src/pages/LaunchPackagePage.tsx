import { ChevronDown } from 'lucide-react'
import { PageMeta } from '../components/PageMeta'
import { PageHero } from '../components/PageHero'
import { SectionHeading } from '../components/SectionHeading'
import { LaunchSpecCard } from '../components/LaunchSpecCard'
import { AuroraText } from '../components/ui/aurora-text'
import { BorderBeam } from '../components/ui/border-beam'
import { LAUNCH_FAQS, LAUNCH_PACKAGE_VISUAL } from '../data/creoxy'
import { useLanguage } from '../i18n/LanguageContext'

export function LaunchPackagePage() {
  const { t } = useLanguage()

  return (
    <>
      <PageMeta
        title="Business Website Launch Package (₹1,999) | Creoxy"
        description="Complete ₹1,999 Business Website Launch Package with responsive pages, 1-year domain, hosting, SSL, maintenance, WhatsApp integration, Google Maps, and basic SEO."
        canonicalPath="/launch-package"
      />

      <PageHero
        eyebrow={t.launchPage.eyebrow}
        title={
          <>
            {t.launchPage.titlePrefix}{' '}
            <AuroraText colors={['#FE6902', '#EA580C', '#F59E0B']} className="font-mono-num">
              ₹1,999
            </AuroraText>
            .
          </>
        }
        description={t.launchPage.desc}
        aside={
          <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-[var(--shadow-elevated)]">
            <BorderBeam
              size={150}
              duration={10}
              borderWidth={1.5}
              colorFrom="#FE6902"
              colorTo="#F59E0B"
            />
            <div className="aspect-[16/9] overflow-hidden border-b border-zinc-100 bg-zinc-50">
              <img
                src={LAUNCH_PACKAGE_VISUAL}
                alt="Smiling local business owner helping a customer at a bright modern counter"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex items-center justify-between gap-4 px-5 py-4">
              <div>
                <p className="font-mono text-[11px] font-semibold text-orange-800 uppercase">
                  {t.launchPage.checklistLabel}
                </p>
                <p className="font-mono-num mt-0.5 text-2xl font-extrabold text-zinc-950">
                  {t.launchPage.checklistCount}
                </p>
              </div>
              <span className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1 font-mono text-xs font-semibold text-orange-800">
                1-Yr Care
              </span>
            </div>
          </div>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <LaunchSpecCard mode="full" tone="light" />
      </section>

      {/* FAQs */}
      <section className="border-t border-zinc-200/80 bg-zinc-50/70">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <SectionHeading
            eyebrow={t.launchPage.faqEyebrow}
            title={t.launchPage.faqTitle}
          />

          <div className="mt-8 flex flex-col gap-3">
            {LAUNCH_FAQS.map((faq, index) => (
              <details
                key={faq.question}
                open={index === 0}
                className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-[0_1px_2px_rgba(9,9,11,0.03)] open:border-orange-200"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-display text-base font-bold text-zinc-950 hover:bg-zinc-50 sm:px-6 sm:text-lg [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-orange-600 transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="border-t border-zinc-100 px-5 py-4 text-sm leading-relaxed text-zinc-600 sm:px-6 sm:text-base">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
