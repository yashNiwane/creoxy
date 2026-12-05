import { useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import { Check, ArrowUpRight, Globe, Layers, Bot } from 'lucide-react'
import markWebp from '../assets/creoxy-mark.webp'
import markPng from '../assets/creoxy-mark.png'
import { WhatsAppButton } from './WhatsAppButton'

interface TrackOption {
  id: string
  tabLabel: string
  eyebrow: string
  heading: string
  summary: string
  points: string[]
  priceTag: string
  whatsappPrompt: string
  detailLink: string
  detailLabel: string
  Icon: typeof Globe
}

const HERO_TRACKS: TrackOption[] = [
  {
    id: 'launch',
    tabLabel: 'Launch · ₹1,999',
    eyebrow: 'Starter Business Website',
    heading: 'Go live with domain, hosting, SSL, and maintenance.',
    summary:
      'Built for businesses that need a credible, mobile-first online presence with WhatsApp and Maps lead capture.',
    points: [
      'Home, About, Services, and Contact pages + listings',
      '1-year domain, hosting, SSL, maintenance & basic support',
      'WhatsApp integration, Google Maps, enquiry form & basic SEO',
    ],
    priceTag: '₹1,999',
    whatsappPrompt: 'Hello Creoxy, I want to book the ₹1,999 Business Website Launch Package.',
    detailLink: '/launch-package',
    detailLabel: 'Full package scope',
    Icon: Globe,
  },
  {
    id: 'apps',
    tabLabel: 'Web & Mobile',
    eyebrow: 'Custom Product Engineering',
    heading: 'Browser portals and Android/iOS apps for daily operations.',
    summary:
      'Custom booking systems, client dashboards, inventory workspaces, and mobile apps scoped transparently.',
    points: [
      'Booking, billing, and customer portal interfaces',
      'Cross-platform Android and iOS application builds',
      'Payment gateways, CRM sync, and structured databases',
    ],
    priceTag: 'Custom scope',
    whatsappPrompt: 'Hello Creoxy, I want to scope a custom Web or Mobile Application.',
    detailLink: '/services#web-applications',
    detailLabel: 'Explore app services',
    Icon: Layers,
  },
  {
    id: 'ai',
    tabLabel: 'AI Automation',
    eyebrow: 'Practical Workflows',
    heading: 'Automated lead intake and grounded support assistants.',
    summary:
      'Reduce repetitive replies on WhatsApp and web forms while routing qualified customer briefs to your team.',
    points: [
      'Catalog and FAQ assistants grounded in your business docs',
      'Automated WhatsApp enquiry collection and brief formatting',
      'Clear human escalation paths with no invented answers',
    ],
    priceTag: 'Custom scope',
    whatsappPrompt: 'Hello Creoxy, I want to explore AI Automation for my business.',
    detailLink: '/services#ai-automation',
    detailLabel: 'See AI workflows',
    Icon: Bot,
  },
]

export function HeroStudioPanel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = HERO_TRACKS[activeIndex]
  const Icon = active.Icon

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      setActiveIndex((index + 1) % HERO_TRACKS.length)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      setActiveIndex((index - 1 + HERO_TRACKS.length) % HERO_TRACKS.length)
    }
  }

  return (
    <div className="surface-dark relative overflow-hidden rounded-3xl border border-[var(--border-dark)] bg-[var(--bg-dark)] p-5 text-[var(--text-on-dark)] shadow-[var(--shadow-elevated)] sm:p-7">
      <div className="bg-architect-grid-dark pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative flex flex-col gap-5">
        {/* Top brand strip with actual Layered Orange Ribbon C Logo */}
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border-dark)] pb-4">
          <div className="flex items-center gap-3">
            <picture className="shrink-0">
              <source srcSet={markWebp} type="image/webp" />
              <img
                src={markPng}
                alt="Creoxy folded orange ribbon C emblem"
                width={44}
                height={44}
                className="h-11 w-11 object-contain"
              />
            </picture>
            <div>
              <p className="font-display text-sm font-bold text-white">Creoxy Build Selector</p>
              <p className="font-mono text-xs text-[var(--text-on-dark-muted)]">
                Choose a track to inspect deliverables
              </p>
            </div>
          </div>

          <span className="hidden rounded-full border border-[var(--border-dark)] bg-[var(--bg-dark-elevated)] px-3 py-1 font-mono text-xs text-[var(--accent-text-on-dark)] sm:inline-flex">
            +91 9356965876
          </span>
        </div>

        {/* Interactive track switcher */}
        <div
          role="tablist"
          aria-label="Creoxy service tracks"
          className="grid grid-cols-1 gap-1.5 rounded-2xl border border-[var(--border-dark)] bg-[var(--bg-dark-elevated)] p-1.5 min-[380px]:grid-cols-3"
        >
          {HERO_TRACKS.map((track, index) => {
            const selected = index === activeIndex
            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                id={`hero-tab-${track.id}`}
                aria-selected={selected}
                aria-controls={`hero-panel-${track.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`min-h-10 rounded-xl px-2.5 py-2 text-center font-mono text-xs font-semibold transition-colors ${
                  selected
                    ? 'bg-[var(--accent-solid)] text-white'
                    : 'text-[var(--text-on-dark-muted)] hover:bg-white/5 hover:text-white'
                }`}
              >
                {track.tabLabel}
              </button>
            )
          })}
        </div>

        {/* Active track panel */}
        <div
          role="tabpanel"
          id={`hero-panel-${active.id}`}
          aria-labelledby={`hero-tab-${active.id}`}
          className="flex flex-col gap-5 rounded-2xl border border-[var(--border-dark)] bg-[var(--bg-dark-elevated)]/85 p-5"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-solid)]/15 text-[var(--accent-text-on-dark)]">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-mono text-xs font-semibold tracking-[0.06em] text-[var(--accent-text-on-dark)] uppercase">
                {active.eyebrow}
              </span>
            </div>
            <span className="font-mono-num rounded-lg border border-[var(--border-dark)] bg-[var(--bg-dark)] px-2.5 py-1 text-xs font-bold text-white">
              {active.priceTag}
            </span>
          </div>

          <div>
            <h2 className="font-display text-xl leading-snug font-bold text-white sm:text-2xl">
              {active.heading}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-on-dark-muted)]">
              {active.summary}
            </p>
          </div>

          <ul className="flex flex-col gap-2.5 border-t border-[var(--border-dark)] pt-4">
            {active.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-[var(--text-on-dark)]">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text-on-dark)]"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-dark)] pt-4">
            <WhatsAppButton size="sm" variant="dark" message={active.whatsappPrompt}>
              Enquire on WhatsApp
            </WhatsAppButton>

            <Link
              to={active.detailLink}
              className="inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-[var(--accent-text-on-dark)] hover:underline"
            >
              <span>{active.detailLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
