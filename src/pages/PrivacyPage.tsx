import { Link } from 'react-router-dom'
import { ExternalLink, Mail, Phone, ShieldCheck } from 'lucide-react'
import { PageMeta } from '../components/PageMeta'
import { PageHero } from '../components/PageHero'
import { BRAND, POLICY_LAST_UPDATED } from '../data/creoxy'

export function PrivacyPage() {
  return (
    <>
      <PageMeta
        title="Privacy Policy | Creoxy & Tap2Xerox"
        description="Privacy Policy for Creoxy (creoxy.io) and Tap2Xerox (tap2xerox.creoxy.io), covering Google AdSense, third-party cookies, personalized ad opt-outs, Google Tag Manager, and print file handling."
        canonicalPath="/privacy"
      />

      <PageHero
        eyebrow="Legal & Privacy"
        title="Privacy Policy"
        description="How Creoxy collects, uses, and protects information across creoxy.io and our web products, including Tap2Xerox (tap2xerox.creoxy.io)."
      >
        <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-600">
          <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 font-mono text-xs text-zinc-800 shadow-2xs">
            <ShieldCheck className="h-4 w-4 text-orange-600" aria-hidden="true" />
            <span>Last updated: {POLICY_LAST_UPDATED}</span>
          </span>
          <Link
            to="/terms"
            className="inline-flex min-h-9 items-center rounded-full border border-zinc-200 bg-white px-4 py-1.5 text-xs font-semibold text-zinc-800 hover:border-orange-300 hover:text-orange-700"
          >
            Read Terms of Service
          </Link>
        </div>
      </PageHero>

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col gap-10 text-base leading-relaxed text-[var(--text-secondary)]">
          <article className="rounded-3xl border border-[var(--border-ink)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8">
            <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-[var(--text-primary)]">
              1. Scope of This Policy
            </h2>
            <p className="mt-3">
              This Privacy Policy applies to the websites, applications, and digital utilities
              operated by <strong className="font-semibold text-[var(--text-primary)]">Creoxy</strong>,
              including our primary site at{' '}
              <a
                href={BRAND.siteUrl}
                className="font-medium text-[var(--accent-text)] underline underline-offset-2"
              >
                creoxy.io
              </a>{' '}
              (<span className="font-mono text-sm">www.creoxy.io</span>) and our browser-based
              print-shop web app at{' '}
              <a
                href={BRAND.tap2xeroxUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--accent-text)] underline underline-offset-2"
              >
                tap2xerox.creoxy.io
              </a>{' '}
              (<span className="font-mono text-sm">https://tap2xerox.creoxy.io/&lt;shop_id&gt;/</span>).
            </p>
            <p className="mt-3">
              By using these websites or services, you acknowledge the data practices described in
              this policy. If you do not agree with these terms, please discontinue use of the site
              or reach out to us with questions before sharing information.
            </p>
          </article>

          <article className="rounded-3xl border border-[var(--border-ink)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8">
            <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-[var(--text-primary)]">
              2. Information We Collect
            </h2>

            <h3 className="mt-5 font-display text-lg font-bold text-[var(--text-primary)]">
              a) Enquiries on creoxy.io
            </h3>
            <p className="mt-2">
              When you fill out the project enquiry form on our{' '}
              <Link
                to="/contact"
                className="font-medium text-[var(--accent-text)] underline underline-offset-2"
              >
                Contact page
              </Link>
              , you may enter your name, business name, phone or WhatsApp number, optional email
              address, selected service, and project notes. That form formats your project brief
              directly inside your browser so you can copy it or open WhatsApp to send it to us—it
              does not silently store your submission in a separate marketing database.
            </p>
            <p className="mt-2">
              If you contact us directly via WhatsApp, phone, or email, we use the contact details
              and message content you share solely to respond to your enquiry, prepare quotes, or
              deliver requested engineering and support services.
            </p>

            <h3 className="mt-5 font-display text-lg font-bold text-[var(--text-primary)]">
              b) Document Uploads on Tap2Xerox
            </h3>
            <p className="mt-2">
              When a customer visits a participating shop’s Tap2Xerox page (
              <span className="font-mono text-sm">tap2xerox.creoxy.io/&lt;shop_id&gt;/</span>) and
              uploads a file for printing, we process the uploaded document (such as a PDF or
              image) and basic job settings (number of copies, color vs. black-and-white, page
              selection, or orientation) strictly to preview and fulfill that print request for
              the selected print shop.
            </p>

            <h3 className="mt-5 font-display text-lg font-bold text-[var(--text-primary)]">
              c) Automatically Collected Technical Data
            </h3>
            <p className="mt-2">
              Like most websites, our hosting infrastructure (Vercel) and integrated third-party
              measurement or advertising tags may automatically receive standard request data such
              as your IP address, browser type, device category, operating system, referring URL,
              requested page path, approximate region, and timestamps.
            </p>
          </article>

          <article className="rounded-3xl border border-[var(--border-ink)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8">
            <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-[var(--text-primary)]">
              3. Google AdSense, Third-Party Cookies &amp; Personalized Ads
            </h2>
            <p className="mt-3">
              To keep free web utilities such as Tap2Xerox accessible at no cost to print shops and
              walk-in customers, Creoxy uses or plans to use{' '}
              <strong className="font-semibold text-[var(--text-primary)]">Google AdSense</strong>{' '}
              to serve advertisements across eligible pages under the <span className="font-mono text-sm">creoxy.io</span> domain.
            </p>
            <ul className="mt-4 list-disc space-y-2.5 pl-6">
              <li>
                <strong className="font-semibold text-[var(--text-primary)]">
                  Third-party vendor cookies:
                </strong>{' '}
                Third-party vendors, including Google, use cookies to serve ads based on a user’s
                prior visits to this website or other websites on the Internet.
              </li>
              <li>
                <strong className="font-semibold text-[var(--text-primary)]">
                  Advertising cookies &amp; personalization:
                </strong>{' '}
                Google’s use of advertising cookies enables Google and its partners to serve
                personalized ads to users based on their visits to Creoxy sites and/or other sites
                across the web.
              </li>
              <li>
                <strong className="font-semibold text-[var(--text-primary)]">
                  Separation from print documents:
                </strong>{' '}
                The contents of documents uploaded on Tap2Xerox are never read for ad targeting,
                sold to advertisers, or shared with ad networks.
              </li>
            </ul>

            <div className="mt-5 rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-5 text-sm text-[var(--text-primary)]">
              <p className="font-display text-base font-extrabold">
                How to opt out of personalized advertising
              </p>
              <p className="mt-2 leading-relaxed text-[var(--text-secondary)]">
                You may opt out of personalized advertising at any time using the links below.
                Opting out disables ad personalization, though you may still see non-personalized
                or contextual advertisements.
              </p>
              <ul className="mt-3 space-y-2">
                <li>
                  <a
                    href="https://adssettings.google.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-text)] underline underline-offset-2"
                  >
                    <span>Google Ad Settings (My Ad Center)</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.aboutads.info/choices/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-text)] underline underline-offset-2"
                  >
                    <span>Digital Advertising Alliance Opt-Out (aboutads.info)</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youronlinechoices.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-text)] underline underline-offset-2"
                  >
                    <span>Your Online Choices (EEA / UK opt-out)</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://policies.google.com/technologies/partner-sites"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-text)] underline underline-offset-2"
                  >
                    <span>How Google uses information from sites or apps that use its services</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </article>

          <article className="rounded-3xl border border-[var(--border-ink)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8">
            <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-[var(--text-primary)]">
              4. Analytics &amp; Google Tag Manager
            </h2>
            <p className="mt-3">
              <span className="font-mono text-sm">creoxy.io</span> loads{' '}
              <strong className="font-semibold text-[var(--text-primary)]">
                Google Tag Manager (GTM-MSGMT2NP)
              </strong>{' '}
              to manage analytics, performance monitoring, and conversion measurement tags. Tags
              configured through Google Tag Manager (such as Google Analytics) may set first-party
              or third-party cookies to measure aggregated traffic trends, page views, device types,
              and how visitors interact with our pages.
            </p>
            <p className="mt-3">
              We also store your chosen interface language (English, Hindi, or Marathi) in your
              browser’s <span className="font-mono text-sm">localStorage</span> under the key{' '}
              <span className="font-mono text-sm">creoxy-lang</span> so your preference persists
              between visits. You can clear cookies and local storage at any time through your
              browser’s privacy settings.
            </p>
          </article>

          <article className="rounded-3xl border border-[var(--border-ink)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8">
            <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-[var(--text-primary)]">
              5. How Tap2Xerox Handles Uploaded Print Files
            </h2>
            <p className="mt-3">
              Tap2Xerox is designed as a lightweight transfer and preview bridge between a walk-in
              customer and a participating local print shop:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                Uploaded documents are made available to the specific shop identified in the QR URL
                (<span className="font-mono text-sm">tap2xerox.creoxy.io/&lt;shop_id&gt;/</span>) so
                the shop operator can print your order.
              </li>
              <li>
                Files are used solely to fulfill your print request and are not sold, published, or
                used for advertising personalization.
              </li>
              <li>
                Files are not intended to be retained permanently after print completion. However,
                participating print shops are independent local businesses; for highly sensitive or
                confidential documents (such as government IDs, financial records, or legal
                contracts), please avoid uploading unnecessary copies and confirm deletion with the
                counter operator after your prints are finished.
              </li>
            </ul>
          </article>

          <article className="rounded-3xl border border-[var(--border-ink)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8">
            <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-[var(--text-primary)]">
              6. Data Sharing, Retention &amp; Security
            </h2>
            <p className="mt-3">
              Creoxy does <strong className="font-semibold text-[var(--text-primary)]">not</strong>{' '}
              sell your personal information. Information may be processed by trusted service
              providers strictly as needed to operate our sites and communicate with you—such as
              Vercel (web hosting and delivery), Google (Tag Manager, analytics, and advertising
              services), and WhatsApp (only when you choose to start a chat with us). We may also
              disclose limited data if required to comply with applicable law or protect the
              security and integrity of our services.
            </p>
            <p className="mt-3">
              We use HTTPS/SSL encryption across our websites and apply practical engineering
              safeguards to limit unauthorized access. Still, no internet transmission or storage
              system can be guaranteed 100% secure, so please share only the information necessary
              for your enquiry or print order.
            </p>
          </article>

          <article className="rounded-3xl border border-[var(--border-ink)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8">
            <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-[var(--text-primary)]">
              7. Your Rights, Children’s Privacy &amp; External Links
            </h2>
            <p className="mt-3">
              You may request access to, correction of, or deletion of personal contact details you
              have shared directly with Creoxy by contacting us using the details below. You can
              also disable cookies in your browser settings or manage ad preferences through the
              Google and industry opt-out links in Section 3.
            </p>
            <p className="mt-3">
              Our services are intended for general audiences and businesses and are not knowingly
              directed to children under the age of 13. If you believe a child has submitted
              personal data to us, please contact us so we can remove it promptly.
            </p>
            <p className="mt-3">
              Pages on our sites may link to third-party services (such as WhatsApp, Google Maps,
              Apple App Store, Google Play Store, or project write-ups). Those external platforms
              operate under their own privacy policies and terms.
            </p>
          </article>

          <article className="rounded-3xl border border-orange-200/90 bg-gradient-to-br from-orange-50/70 via-white to-amber-50/50 p-6 text-zinc-900 shadow-[var(--shadow-elevated)] sm:p-8">
            <h2 className="font-display text-2xl font-extrabold text-zinc-950">
              8. Updates &amp; Contact Us
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
              We may update this Privacy Policy periodically as our products, analytics setup, or
              advertising integrations evolve. Any updates will be published on this page with an
              updated revision date.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
              If you have questions about this Privacy Policy, cookies, Tap2Xerox document
              handling, or a data deletion request, contact Creoxy directly:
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
