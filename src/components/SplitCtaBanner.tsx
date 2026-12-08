import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { WhatsAppButton } from './WhatsAppButton'

interface SplitCtaBannerProps {
  eyebrow?: string
  title: string
  description: ReactNode
  whatsappLabel: string
  whatsappMessage?: string
  secondaryTo: string
  secondaryLabel: string
}

export function SplitCtaBanner({
  eyebrow,
  title,
  description,
  whatsappLabel,
  whatsappMessage,
  secondaryTo,
  secondaryLabel,
}: SplitCtaBannerProps) {
  return (
    <div className="grid overflow-hidden rounded-3xl border border-[var(--border-ink)] bg-[var(--bg-surface)] shadow-[var(--shadow-elevated)] lg:grid-cols-12">
      <div className="flex flex-col justify-center gap-3 bg-[var(--bg-canvas)] p-7 sm:p-10 lg:col-span-7">
        {eyebrow ? (
          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.1em] text-[var(--accent-text)] uppercase">
            <span
              className="inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--cord-accent)]"
              aria-hidden="true"
            />
            <span className="h-px w-5 shrink-0 bg-[var(--cord-accent)]/70" aria-hidden="true" />
            <span>{eyebrow}</span>
          </p>
        ) : null}
        <h2 className="font-display text-3xl leading-[1.12] font-extrabold tracking-[-0.025em] text-[var(--text-primary)] sm:text-4xl">
          {title}
        </h2>
        <p className="max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
          {description}
        </p>
      </div>

      <div className="studio-dark surface-dark flex flex-col justify-center gap-3 border-t-4 border-[var(--cord-accent)] p-7 sm:p-10 lg:col-span-5 lg:border-t-0 lg:border-l-4">
        <WhatsAppButton
          size="lg"
          variant="dark"
          className="w-full"
          message={whatsappMessage}
        >
          {whatsappLabel}
        </WhatsAppButton>
        <Link
          to={secondaryTo}
          className="btn-press inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-[var(--stone-50)] px-6 py-3 text-base font-bold text-[var(--stone-900)] hover:bg-[var(--stone-100)]"
        >
          <span>{secondaryLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}
