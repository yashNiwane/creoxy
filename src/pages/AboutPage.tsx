import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import markWebp from '../assets/creoxy-mark.webp'
import markPng from '../assets/creoxy-mark.png'
import { PageMeta } from '../components/PageMeta'
import { SectionHeading } from '../components/SectionHeading'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { BRAND, WORK_PROCESS } from '../data/creoxy'

const PRINCIPLES = [
  {
    title: 'Plain language and transparent scope',
    description:
      'Every deliverable, page, integration, and renewal term is written down clearly before work begins. You know what is covered and what costs extra.',
  },
  {
    title: 'Quality code over fragile templates',
    description:
      'We avoid bloated page builders that slow down mobile networks. Clean components, compressed assets, and semantic markup stay easy to update.',
  },
  {
    title: 'Conversion-focused structure',
    description:
      'A business site exists to explain what you sell and connect customers to you. Clear buttons, working enquiry forms, and direct WhatsApp links sit front and center.',
  },
  {
    title: 'Built to grow with your business',
    description:
      'Start with the ₹1,999 Business Website Launch Package when you need to get online fast, and expand into custom portals, mobile apps, or AI workflows whenever ready.',
  },
]

export function AboutPage() {
  return (
    <>
      <PageMeta
        title="About Creoxy | Web, Mobile & AI Engineering Agency"
        description="Learn how Creoxy builds fast websites, web applications, mobile apps, and AI workflows with honest scoping and direct engineering support."
      />

      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="min-w-0 lg:col-span-7">
            <SectionHeading
              as="h1"
              eyebrow="About Creoxy"
              title="Practical digital engineering for businesses ready to ship."
              description="Creoxy is a web development and digital solutions agency focused on clear communication, fast interfaces, and software that serves real daily operations."
            />

            <p className="mt-5 max-w-2xl text-base leading-[1.65] text-[var(--text-secondary)]">
              Small businesses often face a gap: cheap templates look generic and break on mobile,
              while large agencies charge enterprise rates for simple launches. Creoxy bridges that
              gap with an accessible ₹1,999 starter launch package alongside dedicated engineering
              for custom web apps, mobile apps, and AI automation.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/services"
                className="btn-press inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--stone-900)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--stone-800)]"
              >
                <span>Explore Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <WhatsAppButton
                size="md"
                variant="solid"
                message={BRAND.defaultWhatsappMessage}
              >
                Talk to Creoxy
              </WhatsAppButton>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="surface-dark relative flex flex-col items-center justify-center gap-6 overflow-hidden rounded-3xl border border-[var(--border-dark)] bg-[var(--bg-dark)] p-10 text-center text-[var(--text-on-dark)]">
              <div
                className="bg-architect-grid-dark pointer-events-none absolute inset-0"
                aria-hidden="true"
              />
              <picture className="relative">
                <source srcSet={markWebp} type="image/webp" />
                <img
                  src={markPng}
                  alt="Creoxy folded ribbon emblem"
                  width={136}
                  height={136}
                  className="h-32 w-32 object-contain sm:h-36 sm:w-36"
                />
              </picture>
              <div className="relative flex flex-col gap-1.5">
                <p className="font-display text-2xl font-bold text-white">Creoxy</p>
                <p className="font-mono text-xs tracking-[0.06em] text-[var(--accent-text-on-dark)] uppercase">
                  Websites · Web Apps · Mobile · AI
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="Our Standards"
          title="What guides every build."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {PRINCIPLES.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)]"
            >
              <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent-text)]">
                <Check className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <SectionHeading
            eyebrow="Process"
            title="From first message to live deployment."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WORK_PROCESS.map((item) => (
              <div
                key={item.step}
                className="flex flex-col gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
              >
                <span className="font-mono-num text-sm font-bold text-[var(--accent-text)]">
                  {item.step}
                </span>
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
