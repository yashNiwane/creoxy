import { Link } from 'react-router-dom'
import { Check, ArrowRight, Globe, LayoutGrid, Smartphone, Bot, Wrench } from 'lucide-react'
import { PageMeta } from '../components/PageMeta'
import { PageHero } from '../components/PageHero'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { MagicCard } from '../components/ui/magic-card'
import { BorderBeam } from '../components/ui/border-beam'
import { BlurFade } from '../components/ui/blur-fade'
import { SERVICES } from '../data/creoxy'
import { useLanguage } from '../i18n/LanguageContext'

const SERVICE_ICONS = {
  'website-development': Globe,
  'web-applications': LayoutGrid,
  'mobile-applications': Smartphone,
  'ai-automation': Bot,
  'custom-digital-solutions': Wrench,
} as const

const CONTACT_PLAN_MAP: Record<string, string> = {
  'website-development': 'website',
  'web-applications': 'web-apps',
  'mobile-applications': 'mobile-apps',
  'ai-automation': 'ai-automation',
  'custom-digital-solutions': 'custom',
}

export function ServicesPage() {
  const { t } = useLanguage()

  return (
    <>
      <PageMeta
        title="Services | Creoxy Web, Mobile & AI Agency"
        description="Website development, web applications, mobile apps, AI automation, and custom digital engineering by Creoxy with clear scope and direct support."
        canonicalPath="/services"
      />

      <PageHero
        eyebrow={t.servicesPage.eyebrow}
        title={t.servicesPage.title}
        description={t.servicesPage.desc}
      >
        <div className="flex flex-wrap gap-2">
          {SERVICES.map((service) => (
            <a
              key={service.id}
              href={`#${service.id}`}
              className="btn-press inline-flex min-h-10 items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-800 shadow-2xs hover:border-orange-300 hover:bg-orange-50/70 hover:text-zinc-950"
            >
              <span className="font-mono-num text-xs font-bold text-orange-700">
                {service.code}
              </span>
              <span>{service.title}</span>
            </a>
          ))}
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col gap-8">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS] ?? Globe
            const planParam = CONTACT_PLAN_MAP[service.id] ?? 'custom'
            const reverseDesktop = index % 2 === 1

            return (
              <BlurFade key={service.id} delay={0.04 * index} inView>
                <article id={service.id} className="scroll-mt-24">
                  <MagicCard
                    gradientColor="#ffedd5"
                    gradientOpacity={0.38}
                    gradientFrom="#fe6902"
                    gradientTo="#fbbf24"
                    className="overflow-hidden rounded-3xl border border-zinc-200/90 bg-white shadow-[var(--shadow-card)]"
                  >
                    <div className="grid min-w-0 lg:grid-cols-12">
                      <div
                        className={`relative aspect-[16/9] overflow-hidden bg-zinc-100 lg:col-span-6 lg:aspect-auto lg:min-h-[360px] ${
                          reverseDesktop ? 'lg:order-2' : ''
                        }`}
                      >
                        <img
                          src={service.visual}
                          alt={`${service.title} — ${service.summary}`}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                        <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-orange-200/90 bg-white/95 text-orange-700 shadow-sm backdrop-blur-sm">
                            <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                          </span>
                          <span className="font-mono-num rounded-full border border-zinc-200/80 bg-white/95 px-3 py-1 text-xs font-bold text-zinc-900 shadow-sm backdrop-blur-sm">
                            {service.code}
                          </span>
                        </div>
                      </div>

                      <div
                        className={`flex min-w-0 flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-6 ${
                          reverseDesktop ? 'lg:order-1' : ''
                        }`}
                      >
                        <div>
                          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.06em] text-orange-800 uppercase">
                            <span className="h-1.5 w-1.5 rounded-full bg-orange-500" aria-hidden="true" />
                            <span>
                              {t.servicesPage.bestFor}: {service.bestFor}
                            </span>
                          </p>

                          <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-[-0.025em] text-zinc-950 sm:text-3xl">
                            {service.title}
                          </h2>
                          <p className="mt-2 text-base font-semibold text-zinc-800">
                            {service.summary}
                          </p>
                          <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base">
                            {service.detail}
                          </p>
                          <p className="mt-3 inline-flex rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-800">
                            Outcome: {service.outcome}
                          </p>

                          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                            {service.deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-center gap-2.5 rounded-xl border border-zinc-200/80 bg-zinc-50 px-3.5 py-2.5 text-sm font-medium text-zinc-800"
                              >
                                <Check
                                  className="h-4 w-4 shrink-0 text-orange-600"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 border-t border-zinc-100 pt-5">
                          <WhatsAppButton
                            size="md"
                            variant="solid"
                            message={service.whatsappPrompt}
                          >
                            {t.servicesPage.enquireWhatsapp}
                          </WhatsAppButton>
                          <Link
                            to={`/contact?plan=${planParam}`}
                            className="btn-press inline-flex min-h-11 items-center gap-2 rounded-full border border-zinc-200 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 shadow-2xs hover:border-zinc-300 hover:bg-zinc-50"
                          >
                            <span>
                              {t.servicesPage.sendBriefFor} {service.title}
                            </span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </MagicCard>
                </article>
              </BlurFade>
            )
          })}
        </div>

        {/* Starter package banner */}
        <div className="relative mt-12 flex flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl border border-orange-200/90 bg-gradient-to-br from-orange-50 via-white to-amber-50/70 p-7 shadow-[var(--shadow-elevated)] sm:p-10 lg:flex-row lg:items-center">
          <BorderBeam
            size={180}
            duration={11}
            borderWidth={1.75}
            colorFrom="#FE6902"
            colorTo="#F59E0B"
          />
          <div className="relative max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.1em] text-orange-800 uppercase">
              <span className="h-2 w-2 rounded-full bg-orange-500" aria-hidden="true" />
              <span>{t.servicesPage.starterEyebrow}</span>
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.025em] text-zinc-950 sm:text-3xl">
              {t.servicesPage.starterTitle}
            </h2>
            <p className="mt-2 text-sm text-zinc-600 sm:text-base">
              {t.servicesPage.starterDesc}
            </p>
          </div>
          <Link
            to="/launch-package"
            className="btn-press relative inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-base font-semibold text-white hover:bg-zinc-800"
          >
            <span>{t.servicesPage.starterBtn}</span>
            <ArrowRight className="h-4 w-4 text-orange-400" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  )
}
