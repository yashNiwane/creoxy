import { useState, type KeyboardEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Globe, Sparkles, Bot, Smartphone } from 'lucide-react'
import { DotPattern } from './ui/dot-pattern'
import { AnimatedShinyText } from './ui/animated-shiny-text'
import { AuroraText } from './ui/aurora-text'
import { WordRotate } from './ui/word-rotate'
import { BlurFade } from './ui/blur-fade'
import { ShimmerButton } from './ui/shimmer-button'
import { InteractiveHoverButton } from './ui/interactive-hover-button'
import { Safari } from './ui/safari'
import { BorderBeam } from './ui/border-beam'
import { NumberTicker } from './ui/number-ticker'
import { Highlighter } from './ui/highlighter'
import { WhatsAppButton } from './WhatsAppButton'
import {
  BRAND,
  HERO_STUDIO_VISUAL,
  LAUNCH_PACKAGE_VISUAL,
} from '../data/creoxy'
import agentVDashboard from '../assets/projects/agent-v-dashboard.webp'
import oneMoreDealPlayStore from '../assets/projects/onemoredeal-playstore.webp'

interface ShowcaseTab {
  id: string
  label: string
  url: string
  image: string
  alt: string
  badge: string
  caption: string
  ctaTo: string
  ctaLabel: string
  Icon: typeof Globe
}

const SHOWCASE_TABS: ShowcaseTab[] = [
  {
    id: 'studio',
    label: 'Studio & Sites',
    url: 'creoxy.io/studio',
    image: HERO_STUDIO_VISUAL,
    alt: 'Bright minimal modern studio desk with laptop, external monitor, and natural daylight',
    badge: 'Light, fast & SEO-ready',
    caption: 'Custom responsive websites engineered for mobile speed and direct WhatsApp enquiries.',
    ctaTo: '/services#website-development',
    ctaLabel: 'Website Development',
    Icon: Globe,
  },
  {
    id: 'launch',
    label: 'Launch · ₹1,999',
    url: 'creoxy.io/launch-package',
    image: LAUNCH_PACKAGE_VISUAL,
    alt: 'Local business owner smiling at a modern counter helping a customer with a tablet',
    badge: '1-Year domain + hosting',
    caption: 'Complete 4-page starter site with SSL, WhatsApp, Google Maps, and maintenance included.',
    ctaTo: '/launch-package',
    ctaLabel: 'Inspect ₹1,999 Package',
    Icon: Sparkles,
  },
  {
    id: 'agent-v',
    label: 'Agent V (AI)',
    url: 'agentv.creoxy.io',
    image: agentVDashboard,
    alt: 'Agent V Voice AI Studio production dashboard displaying active voice workflow and ~480ms latency',
    badge: '~480ms voice latency',
    caption: 'Shipped real-time Voice AI studio with WebRTC, SIP telephony, and live CRM tool calls.',
    ctaTo: '/portfolio',
    ctaLabel: 'View Agent V',
    Icon: Bot,
  },
  {
    id: 'onemoredeal',
    label: 'One More Deal',
    url: 'play.google.com/store/apps',
    image: oneMoreDealPlayStore,
    alt: 'One More Deal Flutter real estate app live listing on Google Play Store with 100+ downloads',
    badge: 'iOS & Android live',
    caption: 'Production Flutter marketplace connecting verified brokers, builders, and property buyers.',
    ctaTo: '/portfolio',
    ctaLabel: 'View Mobile Case',
    Icon: Smartphone,
  },
]

const ROTATING_WORDS = ['websites', 'web apps', 'mobile apps', 'AI workflows']

export function MagicHero() {
  const navigate = useNavigate()
  const [activeIndex, setActiveIndex] = useState(0)
  const active = SHOWCASE_TABS[activeIndex]

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      setActiveIndex((index + 1) % SHOWCASE_TABS.length)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      setActiveIndex((index - 1 + SHOWCASE_TABS.length) % SHOWCASE_TABS.length)
    }
  }

  return (
    <section
      aria-label="Creoxy hero"
      className="relative overflow-hidden border-b border-zinc-200/80 bg-white pt-[calc(var(--header-height)+2rem)] pb-14 sm:pt-[calc(var(--header-height)+3rem)] sm:pb-20"
    >
      {/* Signature Magic UI Light DotPattern background */}
      <DotPattern
        width={22}
        height={22}
        cr={1.1}
        className="text-zinc-300/80 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_30%,black_30%,transparent_100%)]"
      />

      {/* Soft sunlit ember & amber ambient light wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-[420px] w-[860px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-orange-200/45 via-amber-100/45 to-rose-100/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Magic UI editorial hero header */}
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
          <BlurFade delay={0.02}>
            <Link
              to="/launch-package"
              className="group inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/90 px-4 py-1.5 text-xs font-medium text-zinc-700 shadow-[0_2px_12px_-4px_rgba(234,88,12,0.2)] backdrop-blur-sm transition-all hover:border-orange-300 hover:bg-orange-50/70 sm:text-sm"
            >
              <span className="inline-flex h-2 w-2 rounded-full bg-orange-500" aria-hidden="true" />
              <AnimatedShinyText
                shimmerWidth={120}
                className="mx-0 text-zinc-700 via-orange-600"
              >
                ✨ Business Website Launch Package — ₹1,999
              </AnimatedShinyText>
              <ArrowRight
                className="h-3.5 w-3.5 text-orange-600 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </BlurFade>

          <BlurFade delay={0.08}>
            <h1 className="mt-5 font-display text-4xl leading-[1.07] font-extrabold tracking-[-0.04em] text-zinc-950 sm:text-5xl lg:text-[4.15rem]">
              We build fast{' '}
              <AuroraText
                colors={['#FE6902', '#EA580C', '#F59E0B', '#E11D48']}
                speed={1.1}
                className="font-extrabold"
              >
                <WordRotate
                  inline
                  words={ROTATING_WORDS}
                  duration={2600}
                  className="font-extrabold"
                />
              </AuroraText>
              <br className="hidden md:block" />{' '}
              that turn visitors into leads.
            </h1>
          </BlurFade>

          <BlurFade delay={0.14}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg lg:text-xl">
              Direct engineering studio building conversion-first sites, custom web &amp; mobile
              apps, and practical AI workflows. Launch your business online at{' '}
              <Highlighter action="underline" color="#FB923C" strokeWidth={2.2} isView={false}>
                <span className="font-semibold text-zinc-950 tabular-nums">₹1,999</span>
              </Highlighter>{' '}
              with 1-year domain, hosting, SSL, and maintenance.
            </p>
          </BlurFade>

          {/* Action bar */}
          <BlurFade delay={0.2}>
            <div className="mt-8 flex w-full max-w-lg flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center">
              <ShimmerButton
                type="button"
                background="#09090B"
                shimmerColor="#FB923C"
                shimmerSize="0.08em"
                className="min-h-12 px-7 py-3 text-sm font-semibold shadow-[0_8px_24px_-8px_rgba(9,9,11,0.45)] sm:text-base"
                onClick={() => navigate('/launch-package')}
              >
                <span className="inline-flex items-center gap-2">
                  <span>Start Launch Package · ₹1,999</span>
                  <ArrowRight className="h-4 w-4 text-orange-400" aria-hidden="true" />
                </span>
              </ShimmerButton>

              <WhatsAppButton
                size="lg"
                variant="solid"
                message={BRAND.defaultWhatsappMessage}
              >
                WhatsApp {BRAND.phoneDisplay}
              </WhatsAppButton>

              <InteractiveHoverButton
                type="button"
                className="min-h-12 px-6 py-3 text-sm sm:text-base"
                onClick={() => navigate('/services')}
              >
                Explore Services
              </InteractiveHoverButton>
            </div>
          </BlurFade>

          {/* Real verified studio highlights */}
          <BlurFade delay={0.26}>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5 text-sm text-zinc-600">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-orange-600" aria-hidden="true" />
                <span>
                  <strong className="font-mono font-bold text-zinc-950 tabular-nums">
                    ₹1,999
                  </strong>{' '}
                  Year-1 Launch
                </span>
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-orange-600" aria-hidden="true" />
                <span>
                  <strong className="font-mono font-bold text-zinc-950 tabular-nums">
                    <NumberTicker value={13} startValue={10} className="text-zinc-950" />
                  </strong>{' '}
                  Essentials Included
                </span>
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-orange-600" aria-hidden="true" />
                <span>
                  <strong className="font-mono font-bold text-zinc-950 tabular-nums">
                    ~<NumberTicker value={480} startValue={420} className="text-zinc-950" />ms
                  </strong>{' '}
                  Agent V Latency
                </span>
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-orange-600" aria-hidden="true" />
                <span>English · Hindi · Marathi</span>
              </span>
            </div>
          </BlurFade>
        </div>

        {/* Interactive Magic UI Safari Showcase with Real Photos & Live Product Screenshots */}
        <BlurFade delay={0.3} className="mx-auto mt-10 max-w-5xl sm:mt-12">
          <div className="mb-4 flex flex-wrap items-center justify-center gap-1.5">
            <div
              role="tablist"
              aria-label="Preview Creoxy work"
              className="inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-full border border-zinc-200/90 bg-zinc-50/90 p-1 shadow-2xs backdrop-blur-sm"
            >
              {SHOWCASE_TABS.map((tab, index) => {
                const TabIcon = tab.Icon
                const selected = index === activeIndex
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`showcase-tab-${tab.id}`}
                    aria-selected={selected}
                    aria-controls={`showcase-panel-${tab.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveIndex(index)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                      selected
                        ? 'bg-white text-zinc-950 shadow-[0_1px_4px_rgba(9,9,11,0.08),0_0_0_1px_rgba(9,9,11,0.06)]'
                        : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    <TabIcon
                      className={`h-3.5 w-3.5 ${selected ? 'text-orange-600' : 'text-zinc-400'}`}
                      aria-hidden="true"
                    />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div
            role="tabpanel"
            id={`showcase-panel-${active.id}`}
            aria-labelledby={`showcase-tab-${active.id}`}
            className="relative overflow-hidden rounded-[22px] border border-zinc-200/90 bg-white p-2 shadow-[0_24px_70px_-20px_rgba(9,9,11,0.16)] sm:p-3"
          >
            <Safari
              url={active.url}
              imageSrc={active.image}
              imageAlt={active.alt}
              className="rounded-xl"
            />
            <BorderBeam
              size={180}
              duration={10}
              borderWidth={1.75}
              colorFrom="#FE6902"
              colorTo="#F59E0B"
            />
          </div>

          <div className="mt-4 flex flex-col items-center justify-between gap-2 px-2 text-center sm:flex-row sm:text-left">
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:justify-start">
              <span className="rounded-full border border-orange-200 bg-orange-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-orange-800">
                {active.badge}
              </span>
              <p className="text-xs text-zinc-600 sm:text-sm">{active.caption}</p>
            </div>
            <Link
              to={active.ctaTo}
              className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-orange-700 hover:text-orange-800 hover:underline sm:text-sm"
            >
              <span>{active.ctaLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </BlurFade>
      </div>
    </section>
  )
}
