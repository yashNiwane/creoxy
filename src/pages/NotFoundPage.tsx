import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { PageMeta } from '../components/PageMeta'
import { PageHero } from '../components/PageHero'

export function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Page Not Found | Creoxy"
        description="The requested page could not be found on Creoxy."
      />
      <PageHero
        eyebrow="404 Error"
        title="This page does not exist."
        description="Use the links below to return to the homepage, inspect the ₹1,999 Business Website Launch Package, or message us directly."
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/"
            className="btn-press inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-[var(--stone-50)] px-5 py-2.5 text-sm font-bold text-[var(--stone-900)] hover:bg-[var(--stone-100)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/launch-package"
            className="btn-press inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--accent-solid)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-solid-hover)]"
          >
            <span>Launch Package (₹1,999)</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </PageHero>
    </>
  )
}
