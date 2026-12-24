import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Check,
  ChevronDown,
  Eye,
  Printer,
  QrCode,
  ShieldCheck,
  Upload,
} from 'lucide-react'
import { PageMeta } from '../components/PageMeta'
import { PageHero } from '../components/PageHero'
import { SectionHeading } from '../components/SectionHeading'
import { SplitCtaBanner } from '../components/SplitCtaBanner'
import { Tap2XeroxFlowBeam } from '../components/Tap2XeroxFlowBeam'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { MagicCard } from '../components/ui/magic-card'
import { ShineBorder } from '../components/ui/shine-border'
import { Ripple } from '../components/ui/ripple'
import { BlurFade } from '../components/ui/blur-fade'
import {
  BRAND,
  TAP2XEROX_COUNTER_VISUAL,
  TAP2XEROX_FAQS,
  TAP2XEROX_STEPS,
} from '../data/creoxy'

const STEP_ICONS = {
  '01': QrCode,
  '02': Upload,
  '03': Eye,
  '04': Printer,
} as const

const CUSTOMER_BENEFITS = [
  'Open directly in your phone browser — zero app install or account signup needed.',
  'No need to save a shop’s phone number or share your WhatsApp profile with strangers.',
  'Preview pages and confirm print settings before the operator prints your order.',
  'Faster drop-off at busy college, office, and neighborhood xerox counters.',
]

const SHOP_BENEFITS = [
  'Dedicated shop link (tap2xerox.creoxy.io/<shop_id>/) with an easy-to-scan counter QR code.',
  'Less clutter from mixed WhatsApp threads, forwarded photos, and expired links.',
  'Free core web utility designed to run on the shop computer and browser you already use.',
  'Helps walk-in customers double-check copies and preferences before printing begins.',
]

const PRINT_TIPS = [
  {
    title: 'Prefer PDF for sharp text',
    detail:
      'Export documents, resumes, and forms as PDF whenever possible so fonts, margins, and page breaks match what you see on screen.',
  },
  {
    title: 'Check page count & orientation',
    detail:
      'Use the preview step to verify portrait vs. landscape pages and avoid accidentally printing blank trailing sheets.',
  },
  {
    title: 'Confirm color vs. B&W',
    detail:
      'Double-check whether you need full color or grayscale before sending your job—this saves money and prevents counter reprints.',
  },
  {
    title: 'Be careful with sensitive IDs',
    detail:
      'Only upload pages you need copied right now, and ask the shop operator to clear confidential documents after printing.',
  },
]

export function Tap2XeroxPage() {
  return (
    <>
      <PageMeta
        title="Tap2Xerox — Free QR-to-Print Web App Guide | Creoxy"
        description="Learn how Tap2Xerox (tap2xerox.creoxy.io) works: scan a print shop QR code, upload documents, preview print options, and collect copies without WhatsApp clutter or app installs."
        canonicalPath="/tap2xerox"
      />

      <PageHero
        eyebrow="Free Product by Creoxy"
        title="Tap2Xerox — scan, upload, preview & print."
        description="Tap2Xerox (tap2xerox.creoxy.io) is a free QR-to-print web utility built by Creoxy for local photocopy and print shops. Customers scan the counter QR code, upload files straight from their browser, preview print options, and collect copies—no app download or WhatsApp forwarding required."
        aside={
          <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-[var(--shadow-elevated)]">
            <ShineBorder
              shineColor={['#FE6902', '#F59E0B', '#16A34A']}
              borderWidth={1.5}
              duration={12}
            />
            <div className="relative aspect-[16/9] overflow-hidden border-b border-zinc-100 bg-zinc-50">
              <img
                src={TAP2XEROX_COUNTER_VISUAL}
                alt="Customer scanning with a smartphone at a bright minimalist counter"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute right-4 bottom-4 flex h-14 w-14 items-center justify-center">
                <Ripple mainCircleSize={34} mainCircleOpacity={0.28} numCircles={3} className="text-orange-500" />
                <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-2xl border border-orange-200 bg-white text-orange-600 shadow-md">
                  <QrCode className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between gap-3 px-5 py-4">
              <div>
                <p className="font-display text-base font-extrabold text-zinc-950">Tap2Xerox</p>
                <p className="font-mono text-xs text-orange-700">
                  tap2xerox.creoxy.io/&lt;shop_id&gt;/
                </p>
              </div>
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-800">
                Free Tool
              </span>
            </div>
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-3">
          <WhatsAppButton
            size="md"
            variant="solid"
            message={BRAND.tap2xeroxWhatsappMessage}
          >
            Request a Shop QR Page
          </WhatsAppButton>
          <Link
            to="/privacy"
            className="btn-press inline-flex min-h-11 items-center gap-2 rounded-full border border-zinc-200 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 shadow-2xs hover:bg-zinc-50"
          >
            <span>Privacy &amp; File Handling</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </PageHero>

      {/* 4-Step AnimatedBeam + Cards */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="How It Works"
          title="Four steps from phone screen to printed copy."
          description="Every participating shop gets a unique Tap2Xerox web address linked to a counter QR code so walk-in customers can send print files cleanly in seconds."
        />

        <div className="mt-10">
          <Tap2XeroxFlowBeam />
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TAP2XEROX_STEPS.map((item, idx) => {
            const Icon = STEP_ICONS[item.step as keyof typeof STEP_ICONS] ?? QrCode
            return (
              <BlurFade key={item.step} delay={0.05 * idx} inView>
                <MagicCard
                  gradientColor="#ffedd5"
                  gradientOpacity={0.5}
                  gradientFrom="#fe6902"
                  gradientTo="#fbbf24"
                  className="h-full rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-[var(--shadow-card)]"
                >
                  <div className="flex flex-col gap-3.5">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-orange-200 bg-orange-50 text-orange-700">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono-num text-xs font-bold text-orange-700">
                        STEP {item.step}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-extrabold text-zinc-950">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-600">{item.detail}</p>
                  </div>
                </MagicCard>
              </BlurFade>
            )
          })}
        </div>
      </section>

      {/* Benefits: Customers vs Print Shops */}
      <section className="border-y border-zinc-200/80 bg-zinc-50/70">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <SectionHeading
            eyebrow="Built for Both Sides of the Counter"
            title="Simpler for walk-in customers. Cleaner for print shops."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
              <p className="font-mono text-[11px] font-semibold tracking-[0.08em] text-orange-800 uppercase">
                For Customers
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold text-zinc-950">
                Send files without saving a shop number.
              </h3>
              <ul className="mt-5 flex flex-col gap-3">
                {CUSTOMER_BENEFITS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-600">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="relative overflow-hidden rounded-3xl border border-orange-200/90 bg-gradient-to-br from-orange-50/70 via-white to-amber-50/50 p-6 shadow-[var(--shadow-card)] sm:p-8">
              <p className="font-mono text-[11px] font-semibold tracking-[0.08em] text-orange-800 uppercase">
                For Print Shops
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold text-zinc-950">
                Replace messy WhatsApp queues with one QR page.
              </h3>
              <ul className="mt-5 flex flex-col gap-3">
                {SHOP_BENEFITS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Practical Print Prep Tips */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="Print Prep Guide"
          title="Quick tips for clean prints on the first try."
          description="Whether you are printing college assignments, office reports, resumes, or everyday forms, a quick pre-upload check prevents wasted paper and extra wait time."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRINT_TIPS.map((tip) => (
            <article
              key={tip.title}
              className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-[var(--shadow-card)]"
            >
              <h3 className="font-display text-lg font-extrabold text-zinc-950">{tip.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{tip.detail}</p>
            </article>
          ))}
        </div>

        {/* Free & Privacy transparency callout */}
        <div className="mt-10 flex flex-col gap-4 rounded-3xl border border-orange-200/80 bg-orange-50/70 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex max-w-2xl items-start gap-3.5">
            <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-orange-700" aria-hidden="true" />
            <div>
              <h3 className="font-display text-lg font-extrabold text-zinc-950">
                How Tap2Xerox stays free &amp; respects your privacy
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-zinc-700">
                Tap2Xerox is free for shops and customers. To sustain hosting and maintenance costs,
                Tap2Xerox may display standard web advertisements (such as Google AdSense). Uploaded
                documents are used only to preview and fulfill your print job—never sold or used for
                ad targeting.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2.5">
            <Link
              to="/privacy"
              className="btn-press inline-flex min-h-10 items-center rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-bold text-zinc-900 hover:bg-zinc-50"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="btn-press inline-flex min-h-10 items-center rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-bold text-zinc-900 hover:bg-zinc-50"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </section>

      {/* Tap2Xerox FAQs */}
      <section className="border-t border-zinc-200/80 bg-zinc-50/70">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <SectionHeading
            eyebrow="Tap2Xerox FAQ"
            title="Common questions about QR-to-print."
          />

          <div className="mt-8 flex flex-col gap-3">
            {TAP2XEROX_FAQS.map((faq, index) => (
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

          <div className="mt-14">
            <SplitCtaBanner
              eyebrow="Onboarding"
              title="Run a print or xerox shop?"
              description="Message Creoxy to ask about setting up a Tap2Xerox QR upload link for your counter."
              whatsappLabel="WhatsApp About Tap2Xerox"
              whatsappMessage={BRAND.tap2xeroxWhatsappMessage}
              secondaryTo="/contact"
              secondaryLabel="Contact Creoxy"
            />
          </div>
        </div>
      </section>
    </>
  )
}
