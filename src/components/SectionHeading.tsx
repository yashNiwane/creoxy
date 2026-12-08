import type { ReactNode } from 'react'

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  description?: string
  tone?: 'light' | 'dark'
  align?: 'left' | 'center'
  id?: string
  as?: 'h1' | 'h2'
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = 'light',
  align = 'left',
  id,
  as = 'h2',
}: SectionHeadingProps) {
  const isDark = tone === 'dark'
  const alignClass = align === 'center' ? 'mx-auto text-center items-center' : 'text-start items-start'
  const Tag = as
  const headingSizeClass =
    as === 'h1'
      ? 'text-4xl leading-[1.06] font-extrabold tracking-[-0.03em] sm:text-5xl lg:text-[3.35rem]'
      : 'text-3xl leading-[1.12] font-extrabold tracking-[-0.025em] sm:text-4xl'

  return (
    <div className={`flex max-w-2xl flex-col gap-3.5 ${alignClass}`}>
      <p
        className={`inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.1em] uppercase ${
          isDark ? 'text-[var(--accent-text-on-dark)]' : 'text-[var(--accent-text)]'
        }`}
      >
        <span
          className="inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--cord-accent)]"
          aria-hidden="true"
        />
        <span className="h-px w-5 shrink-0 bg-[var(--cord-accent)]/70" aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <Tag
        id={id}
        className={`font-display ${headingSizeClass} ${
          isDark ? 'text-[var(--text-on-dark)]' : 'text-[var(--text-primary)]'
        }`}
      >
        {title}
      </Tag>
      {description ? (
        <p
          className={`max-w-[65ch] text-base leading-[1.6] sm:text-lg ${
            isDark ? 'text-[var(--text-on-dark-muted)]' : 'text-[var(--text-secondary)]'
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
