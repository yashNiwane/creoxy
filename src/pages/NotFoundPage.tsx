import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { PageMeta } from '../components/PageMeta'

export function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Page Not Found | Creoxy"
        description="The requested page could not be found on Creoxy."
      />
      <section className="mx-auto flex max-w-3xl flex-col items-start gap-5 px-4 py-24 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold tracking-[0.08em] text-[var(--accent-text)] uppercase">
          404 Error
        </p>
        <h1 className="font-display text-4xl font-extrabold tracking-[-0.025em] text-[var(--text-primary)]">
          This page does not exist.
        </h1>
        <p className="text-base leading-relaxed text-[var(--text-secondary)]">
          Use the links below to return to the homepage, inspect the ₹1,999 Business Website Launch
          Package, or message us directly.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            to="/"
            className="btn-press inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--stone-900)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--stone-800)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/launch-package"
            className="btn-press inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
          >
            <span>Launch Package (₹1,999)</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  )
}
