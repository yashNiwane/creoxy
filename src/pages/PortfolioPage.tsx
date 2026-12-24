import { Info } from 'lucide-react'
import { PageMeta } from '../components/PageMeta'
import { PageHero } from '../components/PageHero'
import { BlueprintShowcase } from '../components/BlueprintShowcase'
import { SplitCtaBanner } from '../components/SplitCtaBanner'
import { BRAND } from '../data/creoxy'
import { useLanguage } from '../i18n/LanguageContext'

export function PortfolioPage() {
  const { t } = useLanguage()

  return (
    <>
      <PageMeta
        title="Portfolio & Shipped Products | Creoxy"
        description="Explore shipped Voice AI, web, and mobile products built by Creoxy, including Agent V and One More Deal."
        canonicalPath="/portfolio"
      />

      <PageHero
        eyebrow={t.portfolioPage.eyebrow}
        title={t.portfolioPage.title}
        description={t.portfolioPage.desc}
      >
        <div className="flex max-w-2xl items-start gap-3 rounded-2xl border border-orange-200/80 bg-orange-50/70 px-4 py-3.5 text-sm text-zinc-700">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" aria-hidden="true" />
          <p>{t.portfolioPage.infoNote}</p>
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <BlueprintShowcase showFilters />

        <div className="mt-14">
          <SplitCtaBanner
            eyebrow={t.portfolioPage.eyebrow}
            title={t.portfolioPage.ctaTitle}
            description={t.portfolioPage.ctaDesc}
            whatsappLabel={t.portfolioPage.discussWhatsapp}
            whatsappMessage={BRAND.defaultWhatsappMessage}
            secondaryTo="/contact"
            secondaryLabel={t.portfolioPage.sendBrief}
          />
        </div>
      </section>
    </>
  )
}
