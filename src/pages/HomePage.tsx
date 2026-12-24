import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  ChevronDown,
  Eye,
  Globe,
  LayoutGrid,
  Printer,
  QrCode,
  Rocket,
  Smartphone,
  Upload,
  Wrench,
} from 'lucide-react'
import { PageMeta } from '../components/PageMeta'
import { SectionHeading } from '../components/SectionHeading'
import { MagicHero } from '../components/MagicHero'
import { EcosystemBeam } from '../components/EcosystemBeam'
import { LaunchSpecCard } from '../components/LaunchSpecCard'
import { BlueprintShowcase } from '../components/BlueprintShowcase'
import { ProcessStepsGrid } from '../components/ProcessStepsGrid'
import { SplitCtaBanner } from '../components/SplitCtaBanner'
import { TechIcon, TECH_STACK_ITEMS } from '../components/TechIcon'
import { BentoCard, BentoGrid } from '../components/ui/bento-grid'
import { Marquee } from '../components/ui/marquee'
import { AnimatedGridPattern } from '../components/ui/animated-grid-pattern'
import { MagicCard } from '../components/ui/magic-card'
import { ShineBorder } from '../components/ui/shine-border'
import { Ripple } from '../components/ui/ripple'
import { BlurFade } from '../components/ui/blur-fade'
import {
  BRAND,
  HOME_FAQS,
  LAUNCH_PACKAGE_VISUAL,
  SERVICES,
  TAP2XEROX_COUNTER_VISUAL,
  TAP2XEROX_STEPS,
} from '../data/creoxy'
import { useLanguage } from '../i18n/LanguageContext'

const TAP2XEROX_ICONS = {
  '01': QrCode,
  '02': Upload,
  '03': Eye,
  '04': Printer,
} as const

const SERVICE_ICONS = {
  'website-development': Globe,
  'web-applications': LayoutGrid,
  'mobile-applications': Smartphone,
  'ai-automation': Bot,
  'custom-digital-solutions': Wrench,
} as const

export function HomePage() {
  const { t } = useLanguage()
  const firstRow = TECH_STACK_ITEMS.slice(0, 6)
  const secondRow = TECH_STACK_ITEMS.slice(6)

  return (
    <>
      <PageMeta
        title="Creoxy | Websites, Web Apps, Mobile Apps & AI Automation"
        description="Creoxy builds fast business websites, web applications, mobile apps, AI workflows, and free web utilities like Tap2Xerox. Start with the ₹1,999 Business Website Launch Package or request a custom build."
        canonicalPath="/"
      />

      {/* Light Magic UI Hero with Safari & BorderBeam Showcase */}
      <MagicHero />

      {/* Infinite Tech Stack & Integrations Marquee */}
      <section
        aria-label="Technologies and integrations"
        className="border-b border-zinc-200/80 bg-zinc-50/70 py-10 sm:py-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-5 text-center font-mono text-[11px] font-semibold tracking-[0.12em] text-zinc-500 uppercase">
            {t.home.techTitle}
          </p>

          <div className="relative flex flex-col gap-3 overflow-hidden">
            <Marquee pauseOnHover className="[--duration:28s] [--gap:0.75rem]">
              {firstRow.map((item) => (
                <div
                  key={item.label}
                  className="inline-flex items-center gap-2.5 rounded-full border border-zinc-200/90 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-800 shadow-[0_1px_2px_rgba(9,9,11,0.04)] transition-colors hover:border-orange-300"
                >
                  <TechIcon name={item.icon} className="h-4 w-4 text-orange-600" />
                  <span>{item.label}</span>
                </div>
              ))}
            </Marquee>

            <Marquee reverse pauseOnHover className="[--duration:32s] [--gap:0.75rem]">
              {secondRow.map((item) => (
                <div
                  key={item.label}
                  className="inline-flex items-center gap-2.5 rounded-full border border-zinc-200/90 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-800 shadow-[0_1px_2px_rgba(9,9,11,0.04)] transition-colors hover:border-orange-300"
                >
                  <TechIcon name={item.icon} className="h-4 w-4 text-orange-600" />
                  <span>{item.label}</span>
                </div>
              ))}
            </Marquee>

            {/* Soft light edge fades */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-zinc-50 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-zinc-50 to-transparent"
            />
          </div>
        </div>
      </section>

      {/* Core Services Bento Grid (Real Photography) */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow={t.home.servicesEyebrow}
              title={t.home.servicesTitle}
              description={t.home.servicesDesc}
            />
            <Link
              to="/services"
              className="btn-press inline-flex min-h-11 w-fit shrink-0 items-center gap-2 rounded-full border border-zinc-200 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 shadow-2xs hover:border-zinc-300 hover:bg-zinc-50"
            >
              <span>{t.home.compareServices}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <BentoGrid className="mt-10">
            {SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS] ?? Globe
              return (
                <BlurFade key={service.id} delay={0.04 * idx} inView className="flex">
                  <BentoCard
                    name={service.title}
                    description={service.summary + ' ' + service.outcome}
                    href={`/services#${service.id}`}
                    cta="Explore service"
                    Icon={Icon}
                    meta={service.code}
                    className="w-full"
                    background={
                      <div className="relative aspect-[16/9] w-full overflow-hidden">
                        <img
                          src={service.visual}
                          alt={`${service.title} — ${service.summary}`}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white/35 to-transparent"
                        />
                      </div>
                    }
                  />
                </BlurFade>
              )
            })}

            {/* Highlighted 6th Bento Card: ₹1,999 Launch Package */}
            <BlurFade delay={0.22} inView className="flex">
              <div className="relative flex w-full">
                <BentoCard
                  name="Launch Package"
                  description="Responsive 4-page website, 1-year domain, hosting, SSL, Google Maps, WhatsApp & maintenance."
                  href="/launch-package"
                  cta="Inspect ₹1,999 package"
                  Icon={Rocket}
                  badge="₹1,999"
                  className="w-full border-orange-200/90 bg-gradient-to-b from-orange-50/40 to-white"
                  background={
                    <div className="relative aspect-[16/9] w-full overflow-hidden">
                      <img
                        src={LAUNCH_PACKAGE_VISUAL}
                        alt="Local business owner helping a customer at a sunlit modern shop counter"
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-orange-200/90 bg-white/95 px-3 py-1 font-mono text-[11px] font-bold text-orange-800 shadow-xs backdrop-blur-sm">
                        <ArrowUpRight className="h-3.5 w-3.5 text-orange-600" aria-hidden="true" />
                        <span>Starter Offer</span>
                      </span>
                    </div>
                  }
                />
                <ShineBorder
                  shineColor={['#FE6902', '#F59E0B', '#FB7185']}
                  borderWidth={1.5}
                  duration={11}
                  className="rounded-3xl"
                />
              </div>
            </BlurFade>
          </BentoGrid>
        </div>
      </section>

      {/* Connected Ecosystem (Magic UI AnimatedBeam) */}
      <section className="border-y border-zinc-200/80 bg-zinc-50/70">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <BlurFade className="lg:col-span-5" inView>
              <SectionHeading
                eyebrow="Connected Architecture"
                title="One studio connecting your site, apps, and leads."
                description="Everything we build plugs straight into the channels Indian businesses actually use every day — WhatsApp enquiries, Google Maps discovery, payment gateways, and clean CRM routing."
              />
              <div className="mt-6 flex flex-wrap gap-2">
                {['Mobile-first', 'WhatsApp native', 'Zero bloat', 'SSL & SEO'].map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-700 shadow-2xs"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </BlurFade>

            <BlurFade delay={0.12} className="lg:col-span-7" inView>
              <EcosystemBeam />
            </BlurFade>
          </div>
        </div>
      </section>

      {/* How Creoxy Works (MagicCard 4-step grid) */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <SectionHeading
            eyebrow={t.home.processEyebrow}
            title={t.home.processTitle}
            description={t.home.processDesc}
          />
          <ProcessStepsGrid />
        </div>
      </section>

      {/* Light ₹1,999 Launch Package Band with AnimatedGridPattern & BorderBeam */}
      <section className="relative overflow-hidden border-y border-zinc-200/80 bg-zinc-50/80">
        <AnimatedGridPattern
          numSquares={28}
          maxOpacity={0.07}
          duration={3.5}
          className="text-orange-500 [mask-image:radial-gradient(850px_circle_at_center,white,transparent)]"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mb-10">
            <SectionHeading
              eyebrow={t.home.launchEyebrow}
              title={t.home.launchTitle}
              description={t.home.launchDesc}
            />
          </div>

          <BlurFade inView>
            <LaunchSpecCard mode="compact" tone="light" />
          </BlurFade>
        </div>
      </section>

      {/* Selected Work / Shipped Products inside Safari Browser Frames */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow={t.home.workEyebrow}
              title={t.home.workTitle}
              description={t.home.workDesc}
            />
            <Link
              to="/portfolio"
              className="btn-press inline-flex min-h-11 w-fit shrink-0 items-center gap-2 rounded-full border border-zinc-200 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 shadow-2xs hover:border-zinc-300 hover:bg-zinc-50"
            >
              <span>{t.home.openPortfolio}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10">
            <BlueprintShowcase limit={2} showFilters={false} />
          </div>
        </div>
      </section>

      {/* Free In-House Product Spotlight: Tap2Xerox */}
      <section className="border-t border-zinc-200/80 bg-zinc-50/70">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="relative grid gap-8 overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8 lg:grid-cols-12 lg:items-center lg:p-10">
            <ShineBorder
              shineColor={['#FE6902', '#F59E0B', '#16A34A']}
              borderWidth={1.5}
              duration={14}
            />

            <div className="relative z-10 flex flex-col gap-5 lg:col-span-6">
              <SectionHeading
                eyebrow="Free Utility by Creoxy"
                title="Tap2Xerox — QR-to-print for local shops."
                description="Remove WhatsApp clutter at photocopy and print counters. Customers scan a shop QR code, upload documents right from their browser, preview options, and collect copies without installing an app."
              />
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/tap2xerox"
                  className="btn-press inline-flex min-h-11 items-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800"
                >
                  <span>Read Tap2Xerox guide</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3.5 py-2 font-mono text-xs text-zinc-600">
                  tap2xerox.creoxy.io
                </span>
              </div>
            </div>

            <div className="relative z-10 lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50">
                <img
                  src={TAP2XEROX_COUNTER_VISUAL}
                  alt="Customer scanning with a smartphone at a bright minimalist service counter"
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="pointer-events-none absolute right-4 bottom-4 flex h-16 w-16 items-center justify-center">
                  <Ripple mainCircleSize={38} mainCircleOpacity={0.28} numCircles={3} className="text-orange-500" />
                  <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-orange-200 bg-white text-orange-600 shadow-lg">
                    <QrCode className="h-6 w-6" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TAP2XEROX_STEPS.map((item, idx) => {
              const Icon = TAP2XEROX_ICONS[item.step as keyof typeof TAP2XEROX_ICONS] ?? QrCode
              return (
                <BlurFade key={item.step} delay={0.05 * idx} inView>
                  <MagicCard
                    gradientColor="#ffedd5"
                    gradientOpacity={0.5}
                    gradientFrom="#fe6902"
                    gradientTo="#fbbf24"
                    className="h-full rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-[var(--shadow-card)]"
                  >
                    <div className="flex h-full flex-col gap-3">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-orange-200/80 bg-orange-50 text-orange-700">
                          <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                        </span>
                        <span className="font-mono-num text-xs font-bold text-orange-700">
                          {item.step}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-extrabold text-zinc-950">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-zinc-600">{item.detail}</p>
                    </div>
                  </MagicCard>
                </BlurFade>
              )
            })}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions (native details/summary for SSR crawlability) */}
      <section className="border-t border-zinc-200/80 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <SectionHeading
            align="center"
            eyebrow="FAQ"
            title="Common questions about Creoxy & Tap2Xerox."
            description="Straight answers about our services, the ₹1,999 starter package, custom software scoping, Tap2Xerox, and privacy."
          />

          <div className="mt-10 flex flex-col gap-3">
            {HOME_FAQS.map((faq, index) => (
              <details
                key={faq.question}
                open={index === 0}
                className="group overflow-hidden rounded-2xl border border-zinc-200/90 bg-white shadow-[0_1px_2px_rgba(9,9,11,0.03)] transition-colors open:border-orange-200 open:bg-orange-50/20"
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

      {/* Closing CTA Banner */}
      <section className="border-t border-zinc-200/80 bg-zinc-50/70">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SplitCtaBanner
            eyebrow={t.home.closingEyebrow}
            title={t.home.closingTitle}
            description={
              <>
                {t.home.closingDesc}
                <span className="mt-2 block font-mono-num text-sm font-bold text-orange-700">
                  Direct WhatsApp &amp; Phone: {BRAND.phoneDisplay}
                </span>
              </>
            }
            whatsappLabel={`WhatsApp ${BRAND.phoneDisplay}`}
            whatsappMessage={BRAND.defaultWhatsappMessage}
            secondaryTo="/contact"
            secondaryLabel={t.home.openForm}
          />
        </div>
      </section>
    </>
  )
}
