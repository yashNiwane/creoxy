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
        title="Portfolio & Build Blueprints | Creoxy"
        description="Explore interactive web, mobile, and AI automation prototypes built by Creoxy. Switch between desktop and mobile views to inspect real layout structure."
      />

      <PageHero
        eyebrow={t.portfolioPage.eyebrow}
        title={t.portfolioPage.title}
        description={t.portfolioPage.desc}
      >
        <div className="flex max-w-2xl items-start gap-3 rounded-2xl border border-[var(--border-dark)] bg-[var(--bg-dark-elevated)] px-4 py-3.5 text-sm text-[var(--text-on-dark-muted)]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--cord-accent)]" aria-hidden="true" />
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
