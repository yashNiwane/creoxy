import { Link } from 'react-router-dom'
import { ArrowRight, Info } from 'lucide-react'
import { PageMeta } from '../components/PageMeta'
import { SectionHeading } from '../components/SectionHeading'
import { BlueprintShowcase } from '../components/BlueprintShowcase'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { BRAND } from '../data/creoxy'

export function PortfolioPage() {
  return (
    <>
      <PageMeta
        title="Portfolio & Build Blueprints | Creoxy"
        description="Explore interactive web, mobile, and AI automation prototypes built by Creoxy. Switch between desktop and mobile views to inspect real layout structure."
      />

      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Portfolio & Blueprints"
            title="Interactive architectures we build."
            description="Filter by track and switch any preview card between Desktop and Mobile to inspect how Creoxy structures content, controls, and lead flows."
          />

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3.5 text-sm text-[var(--text-secondary)]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
            <p>
              Each card below is an interactive prototype blueprint built inside this site to
              demonstrate real layout quality and flows across websites, web apps, mobile tools,
              and AI automation.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <BlueprintShowcase showFilters />

        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-7 sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              Have a specific layout or workflow in mind?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Send your reference notes or business details on WhatsApp and we will confirm the
              right build track.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <WhatsAppButton
              size="lg"
              variant="solid"
              message={BRAND.defaultWhatsappMessage}
            >
              Discuss on WhatsApp
            </WhatsAppButton>
            <Link
              to="/contact"
              className="btn-press inline-flex min-h-12 items-center gap-2 rounded-xl bg-[var(--stone-900)] px-6 py-3 text-base font-semibold text-white hover:bg-[var(--stone-800)]"
            >
              <span>Send Brief</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
