import { Link } from 'react-router-dom'
import { ArrowRight, Check, QrCode } from 'lucide-react'
import markWebp from '../assets/creoxy-mark.webp'
import markPng from '../assets/creoxy-mark.png'
import { PageMeta } from '../components/PageMeta'
import { PageHero } from '../components/PageHero'
import { SectionHeading } from '../components/SectionHeading'
import { ProcessStepsGrid } from '../components/ProcessStepsGrid'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { TechIcon } from '../components/TechIcon'
import { OrbitingCircles } from '../components/ui/orbiting-circles'
import { MagicCard } from '../components/ui/magic-card'
import { ShineBorder } from '../components/ui/shine-border'
import { BlurFade } from '../components/ui/blur-fade'
import { ABOUT_STUDIO_VISUAL, BRAND } from '../data/creoxy'
import { useLanguage } from '../i18n/LanguageContext'

const PRINCIPLES = [
  {
    title: 'Clear Scope',
    description: 'Deliverables, timelines, and pricing confirmed in writing before code begins.',
  },
  {
    title: 'Clean Code',
    description: 'Fast, maintainable modern components instead of bloated page builders.',
  },
  {
    title: 'Conversion First',
    description: 'Direct WhatsApp chat, simple enquiry forms, and Google Maps built in cleanly.',
  },
  {
    title: 'Built to Scale',
    description: 'Launch at ₹1,999 and expand smoothly into custom web apps, mobile apps, or AI.',
  },
]

export function AboutPage() {
  const { t } = useLanguage()

  return (
    <>
      <PageMeta
        title="About Creoxy | Web, Mobile, AI & Tap2Xerox"
        description="Learn about Creoxy, our engineering services, and our free in-house products including Tap2Xerox for local print shops."
        canonicalPath="/about"
      />

      <PageHero
        eyebrow={t.aboutPage.eyebrow}
        title={t.aboutPage.title}
        description={t.aboutPage.body}
        aside={
          <div className="relative flex h-[340px] w-full flex-col items-center justify-center overflow-hidden rounded-3xl border border-zinc-200/90 bg-white shadow-[var(--shadow-elevated)] sm:h-[370px]">
            {/* Center Creoxy Ribbon C emblem */}
            <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-3xl border border-orange-200 bg-white p-3.5 shadow-[0_12px_32px_-10px_rgba(234,88,12,0.28)] ring-4 ring-orange-50">
              <picture className="h-full w-full">
                <source srcSet={markWebp} type="image/webp" />
                <img
                  src={markPng}
                  alt="Creoxy folded ribbon emblem"
                  width={80}
                  height={80}
                  className="h-full w-full object-contain"
                />
              </picture>
            </div>

            <OrbitingCircles iconSize={38} radius={86} duration={22}>
              <span className="flex h-full w-full items-center justify-center rounded-full border border-zinc-200 bg-white shadow-sm">
                <TechIcon name="react" className="h-4.5 w-4.5 text-sky-600" />
              </span>
              <span className="flex h-full w-full items-center justify-center rounded-full border border-zinc-200 bg-white shadow-sm">
                <TechIcon name="flutter" className="h-4 w-4 text-sky-500" />
              </span>
              <span className="flex h-full w-full items-center justify-center rounded-full border border-zinc-200 bg-white shadow-sm">
                <TechIcon name="whatsapp" className="h-4.5 w-4.5 text-emerald-600" />
              </span>
            </OrbitingCircles>

            <OrbitingCircles iconSize={42} radius={138} duration={30} reverse>
              <span className="flex h-full w-full items-center justify-center rounded-full border border-zinc-200 bg-white shadow-sm">
                <TechIcon name="python" className="h-4.5 w-4.5 text-zinc-800" />
              </span>
              <span className="flex h-full w-full items-center justify-center rounded-full border border-zinc-200 bg-white shadow-sm">
                <TechIcon name="typescript" className="h-4.5 w-4.5 text-blue-600" />
              </span>
              <span className="flex h-full w-full items-center justify-center rounded-full border border-zinc-200 bg-white shadow-sm">
                <TechIcon name="postgresql" className="h-4.5 w-4.5 text-indigo-700" />
              </span>
              <span className="flex h-full w-full items-center justify-center rounded-full border border-zinc-200 bg-white shadow-sm">
                <TechIcon name="tailwindcss" className="h-4.5 w-4.5 text-cyan-600" />
              </span>
            </OrbitingCircles>

            <p className="pointer-events-none absolute bottom-4 font-mono text-[11px] font-semibold tracking-[0.08em] text-zinc-500 uppercase">
              Websites · Web Apps · Mobile · AI
            </p>
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/services"
            className="btn-press inline-flex min-h-11 items-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800"
          >
            <span>{t.aboutPage.exploreServices}</span>
            <ArrowRight className="h-4 w-4 text-orange-400" aria-hidden="true" />
          </Link>
          <WhatsAppButton
            size="md"
            variant="solid"
            message={BRAND.defaultWhatsappMessage}
          >
            {t.aboutPage.talkToCreoxy}
          </WhatsAppButton>
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-5 overflow-hidden rounded-3xl border border-zinc-200/90 bg-white shadow-[var(--shadow-card)] lg:col-span-7">
            <div className="aspect-[16/9] overflow-hidden border-b border-zinc-100 bg-zinc-50">
              <img
                src={ABOUT_STUDIO_VISUAL}
                alt="Minimal sunlit workspace with laptop and large windows"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-4 px-6 pb-7 sm:px-8">
              <p className="font-mono text-[11px] font-semibold tracking-[0.08em] text-orange-800 uppercase">
                Who We Are
              </p>
              <h2 className="font-display text-2xl font-extrabold tracking-[-0.025em] text-zinc-950 sm:text-3xl">
                An engineering studio focused on practical digital software.
              </h2>
              <p className="text-sm leading-relaxed text-zinc-600 sm:text-base">
                Creoxy builds software across two connected tracks: tailored client projects and
                practical in-house web utilities. On the services side, we help local businesses,
                clinics, startups, and growing teams ship fast websites (including our ₹1,999
                Business Website Launch Package), custom web portals, Android and iOS mobile apps,
                and AI automation systems—working directly with the builders instead of account
                managers.
              </p>
              <p className="text-sm leading-relaxed text-zinc-600 sm:text-base">
                On the product side, we design lightweight browser tools that remove everyday friction
                for Indian businesses and customers. Every project is supported in English, Hindi, and
                Marathi, with transparent documentation, privacy practices, and direct contact lines.
              </p>
              <div className="mt-1 flex flex-wrap gap-3">
                <Link
                  to="/portfolio"
                  className="btn-press inline-flex min-h-10 items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm font-semibold text-zinc-900 hover:bg-zinc-100"
                >
                  <span>View shipped work</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/privacy"
                  className="inline-flex min-h-10 items-center rounded-full px-3 py-2 text-sm font-semibold text-orange-700 hover:underline"
                >
                  Privacy Policy
                </Link>
                <Link
                  to="/terms"
                  className="inline-flex min-h-10 items-center rounded-full px-3 py-2 text-sm font-semibold text-orange-700 hover:underline"
                >
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>

          <article className="relative flex flex-col justify-between gap-6 overflow-hidden rounded-3xl border border-orange-200/90 bg-gradient-to-br from-orange-50/70 via-white to-amber-50/50 p-6 shadow-[var(--shadow-elevated)] sm:p-8 lg:col-span-5">
            <ShineBorder
              shineColor={['#FE6902', '#F59E0B', '#16A34A']}
              borderWidth={1.5}
              duration={12}
            />
            <div className="relative flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-orange-200 bg-white text-orange-700 shadow-2xs">
                  <QrCode className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[11px] font-semibold tracking-[0.08em] text-orange-800 uppercase">
                    In-House Product
                  </p>
                  <h3 className="font-display text-xl font-extrabold text-zinc-950">Tap2Xerox</h3>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-zinc-700">
                Tap2Xerox (
                <span className="font-mono text-xs font-semibold text-zinc-950">
                  tap2xerox.creoxy.io/&lt;shop_id&gt;/
                </span>
                ) is a free QR-to-print web utility built by Creoxy for neighborhood xerox and print
                shops. Walk-in customers scan a counter QR code, upload PDFs or images, preview
                print options, and collect copies—with zero app downloads or WhatsApp forwarding.
              </p>
              <p className="rounded-2xl border border-zinc-200/80 bg-white/80 p-4 text-xs leading-relaxed text-zinc-600">
                Kept free through lightweight web advertising (such as Google AdSense), while
                uploaded print files are never used for ad targeting.
              </p>
            </div>
            <Link
              to="/tap2xerox"
              className="btn-press relative inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800"
            >
              <span>Explore Tap2Xerox guide</span>
              <ArrowRight className="h-4 w-4 text-orange-400" aria-hidden="true" />
            </Link>
          </article>
        </div>

        <div className="mt-16">
          <SectionHeading
            eyebrow={t.aboutPage.standardsEyebrow}
            title={t.aboutPage.standardsTitle}
          />
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((item, idx) => (
            <BlurFade key={item.title} delay={0.05 * idx} inView>
              <MagicCard
                gradientColor="#ffedd5"
                gradientOpacity={0.5}
                gradientFrom="#fe6902"
                gradientTo="#fbbf24"
                className="h-full rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-[var(--shadow-card)]"
              >
                <div className="flex flex-col gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-orange-200 bg-orange-50 text-orange-700">
                    <Check className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-extrabold text-zinc-950">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-600">{item.description}</p>
                </div>
              </MagicCard>
            </BlurFade>
          ))}
        </div>
      </section>

      <section className="border-t border-zinc-200/80 bg-zinc-50/70">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <SectionHeading
            eyebrow={t.aboutPage.processEyebrow}
            title={t.aboutPage.processTitle}
          />
          <ProcessStepsGrid />
        </div>
      </section>
    </>
  )
}
