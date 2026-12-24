import { Link } from 'react-router-dom'
import { FileText, Mail, Phone } from 'lucide-react'
import { PageMeta } from '../components/PageMeta'
import { PageHero } from '../components/PageHero'
import { BRAND, POLICY_LAST_UPDATED } from '../data/creoxy'

export function TermsPage() {
  return (
    <>
      <PageMeta
        title="Terms of Service | Creoxy & Tap2Xerox"
        description="Terms of Service governing Creoxy web and software services, the ₹1,999 Launch Package, and the free ad-supported Tap2Xerox print-shop utility."
        canonicalPath="/terms"
      />

      <PageHero
        eyebrow="Legal & Terms"
        title="Terms of Service"
        description="The rules and expectations that apply when you browse creoxy.io, commission software or website work from Creoxy, or use our free Tap2Xerox print-shop web app."
      >
        <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-600">
          <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 font-mono text-xs text-zinc-800 shadow-2xs">
            <FileText className="h-4 w-4 text-orange-600" aria-hidden="true" />
            <span>Last updated: {POLICY_LAST_UPDATED}</span>
          </span>
          <Link
            to="/privacy"
            className="inline-flex min-h-9 items-center rounded-full border border-zinc-200 bg-white px-4 py-1.5 text-xs font-semibold text-zinc-800 hover:border-orange-300 hover:text-orange-700"
          >
            Read Privacy Policy
          </Link>
        </div>
      </PageHero>

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col gap-10 text-base leading-relaxed text-[var(--text-secondary)]">
          <article className="rounded-3xl border border-[var(--border-ink)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8">
            <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-[var(--text-primary)]">
              1. Acceptance of Terms
            </h2>
            <p className="mt-3">
              These Terms of Service govern your access to and use of{' '}
              <a
                href={BRAND.siteUrl}
                className="font-medium text-[var(--accent-text)] underline underline-offset-2"
              >
                creoxy.io
              </a>{' '}
              (<span className="font-mono text-sm">www.creoxy.io</span>), all Creoxy digital
              services, and our free browser-based utility{' '}
              <a
                href={BRAND.tap2xeroxUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--accent-text)] underline underline-offset-2"
              >
                Tap2Xerox
              </a>{' '}
              (<span className="font-mono text-sm">https://tap2xerox.creoxy.io/&lt;shop_id&gt;/</span>).
              By accessing or using any of these sites or tools, you agree to these Terms and our{' '}
              <Link
                to="/privacy"
                className="font-medium text-[var(--accent-text)] underline underline-offset-2"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </article>

          <article className="rounded-3xl border border-[var(--border-ink)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8">
            <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-[var(--text-primary)]">
              2. Creoxy Engineering Services &amp; Launch Package
            </h2>
            <p className="mt-3">
              Creoxy provides website development, custom web applications, mobile application
              development, AI automation workflows, and related software integration services.
              Deliverables, timelines, and pricing for every project are agreed upon in writing
              (including WhatsApp or email confirmation) before build work starts.
            </p>
            <ul className="mt-4 list-disc space-y-2.5 pl-6">
              <li>
                <strong className="font-semibold text-[var(--text-primary)]">
                  ₹1,999 Business Website Launch Package:
                </strong>{' '}
                Covers a responsive 4-page starter website (Home, About, Services, Contact),
                service/product listings, enquiry form, WhatsApp integration, Google Maps embed,
                social links, basic SEO setup, SSL, deployment, and 1 year of domain, hosting, and
                basic maintenance as listed on our{' '}
                <Link
                  to="/launch-package"
                  className="font-medium text-[var(--accent-text)] underline underline-offset-2"
                >
                  Launch Package page
                </Link>
                .
              </li>
              <li>
                <strong className="font-semibold text-[var(--text-primary)]">
                  Custom add-ons &amp; renewals:
                </strong>{' '}
                Features beyond the starter scope—such as payment gateways, logins, custom
                dashboards, extra pages, or AI chat assistants—are quoted separately. From year
                two onward, domain and hosting renewals apply at standard prevailing rates.
              </li>
              <li>
                <strong className="font-semibold text-[var(--text-primary)]">
                  Client responsibilities:
                </strong>{' '}
                Clients are responsible for supplying accurate business details, text, images,
                logos, and permissions for any content published on their websites or apps, and for
                ensuring their business complies with applicable laws.
              </li>
            </ul>
          </article>

          <article className="rounded-3xl border border-[var(--border-ink)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8">
            <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-[var(--text-primary)]">
              3. Tap2Xerox Free Print-Shop Web App
            </h2>
            <p className="mt-3">
              Tap2Xerox (<span className="font-mono text-sm">tap2xerox.creoxy.io/&lt;shop_id&gt;/</span>)
              is a free browser-based utility built by Creoxy that helps walk-in customers upload
              and preview documents for participating local print shops via QR codes. Read our full{' '}
              <Link
                to="/tap2xerox"
                className="font-medium text-[var(--accent-text)] underline underline-offset-2"
              >
                Tap2Xerox Guide
              </Link>{' '}
              for workflow details.
            </p>
            <ul className="mt-4 list-disc space-y-2.5 pl-6">
              <li>
                <strong className="font-semibold text-[var(--text-primary)]">
                  Free &amp; ad-supported utility:
                </strong>{' '}
                Core access to Tap2Xerox is free for participating print shops and customers. To
                support server, bandwidth, and maintenance costs, Tap2Xerox may display
                third-party advertisements such as Google AdSense.
              </li>
              <li>
                <strong className="font-semibold text-[var(--text-primary)]">
                  Independent print shops:
                </strong>{' '}
                Participating photocopy and print shops are independent businesses. Creoxy is not a
                party to offline printing transactions and is not responsible for per-page pricing,
                paper quality, ink quality, delays, lost copies, or refunds handled at the shop
                counter.
              </li>
              <li>
                <strong className="font-semibold text-[var(--text-primary)]">
                  Acceptable upload rules:
                </strong>{' '}
                You confirm that you own or have permission to upload and print every file you
                submit through Tap2Xerox. You must not upload unlawful, defamatory, infringing,
                obscene, malicious (malware/viruses), or unauthorized confidential content.
              </li>
              <li>
                <strong className="font-semibold text-[var(--text-primary)]">
                  Availability:
                </strong>{' '}
                Because Tap2Xerox is provided free of charge, we aim to keep it reliable and fast
                but cannot guarantee uninterrupted availability, and we reserve the right to update,
                limit, or discontinue features or shop pages if abused.
              </li>
            </ul>
          </article>

          <article className="rounded-3xl border border-[var(--border-ink)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8">
            <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-[var(--text-primary)]">
              4. Prohibited Use
            </h2>
            <p className="mt-3">When using Creoxy sites or Tap2Xerox, you agree not to:</p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                Attempt to disrupt, probe, scrape aggressively, reverse engineer, or overload our
                servers, QR endpoints, or hosting infrastructure.
              </li>
              <li>
                Bypass security controls, abuse free storage/upload limits, or access another shop’s
                or customer’s print data without authorization.
              </li>
              <li>
                Use our services to distribute spam, phishing content, malware, or unlawful
                material, or click fraudulently on displayed advertisements.
              </li>
            </ul>
          </article>

          <article className="rounded-3xl border border-[var(--border-ink)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8">
            <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-[var(--text-primary)]">
              5. Intellectual Property &amp; Third-Party Services
            </h2>
            <p className="mt-3">
              The Creoxy name, logo, website layout, original copy, Tap2Xerox brand, and underlying
              proprietary software belong to Creoxy unless explicitly assigned otherwise in a
              client contract. For paid client projects, ownership of custom content supplied by the
              client remains with the client, and agreed deliverables are transferred or licensed
              as defined in the project scope upon full payment.
            </p>
            <p className="mt-3">
              Our sites and client builds may rely on third-party tools including hosting
              providers, domain registrars, WhatsApp, Google Maps, Google Tag Manager, and Google
              AdSense. Your use of those third-party services is subject to their own terms and
              policies.
            </p>
          </article>

          <article className="rounded-3xl border border-[var(--border-ink)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8">
            <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-[var(--text-primary)]">
              6. Disclaimers &amp; Limitation of Liability
            </h2>
            <p className="mt-3">
              Free websites, informational content, and the Tap2Xerox web app are provided on an
              &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of any
              kind, express or implied, including fitness for a particular purpose or uninterrupted
              operation.
            </p>
            <p className="mt-3">
              To the maximum extent permitted by applicable law, Creoxy will not be liable for any
              indirect, incidental, consequential, or business-interruption damages—or for disputes
              between print shops and their customers—arising out of the use or inability to use
              our free tools or website content.
            </p>
          </article>

          <article className="rounded-3xl border border-[var(--border-ink)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8">
            <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-[var(--text-primary)]">
              7. Changes to Terms &amp; Governing Law
            </h2>
            <p className="mt-3">
              We may revise these Terms of Service from time to time as Creoxy expands its client
              offerings or products. Updated terms take effect when posted on this page with a new
              revision date.
            </p>
            <p className="mt-3">
              These Terms are governed by the laws of India, without regard to conflict-of-law
              principles. Any good-faith dispute should first be raised directly with us so we can
              work to resolve it quickly.
            </p>
          </article>

          <article className="rounded-3xl border border-orange-200/90 bg-gradient-to-br from-orange-50/70 via-white to-amber-50/50 p-6 text-zinc-900 shadow-[var(--shadow-elevated)] sm:p-8">
            <h2 className="font-display text-2xl font-extrabold text-zinc-950">
              8. Questions About These Terms
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
              If you need clarification about a service package, custom software scope, or
              Tap2Xerox usage, reach out to Creoxy anytime:
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={BRAND.emailHref}
                className="btn-press inline-flex min-h-11 items-center gap-2 rounded-full border border-zinc-200 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 shadow-2xs hover:border-orange-300"
              >
                <Mail className="h-4 w-4 text-orange-600" aria-hidden="true" />
                <span>{BRAND.email}</span>
              </a>
              <a
                href={BRAND.phoneHref}
                className="btn-press inline-flex min-h-11 items-center gap-2 rounded-full border border-zinc-200 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 shadow-2xs hover:border-orange-300"
              >
                <Phone className="h-4 w-4 text-orange-600" aria-hidden="true" />
                <span className="tabular-nums">{BRAND.phoneDisplay}</span>
              </a>
              <Link
                to="/contact"
                className="btn-press inline-flex min-h-11 items-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800"
              >
                <span>Open Contact Page</span>
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  )
}
