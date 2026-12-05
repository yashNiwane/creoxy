interface SectionHeadingProps {
  eyebrow: string
  title: string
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
      ? 'text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] sm:text-5xl'
      : 'text-3xl leading-[1.15] font-bold tracking-[-0.02em] sm:text-4xl'

  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignClass}`}>
      <p
        className={`font-mono text-xs font-semibold tracking-[0.08em] uppercase ${
          isDark ? 'text-[var(--accent-text-on-dark)]' : 'text-[var(--accent-text)]'
        }`}
      >
        {eyebrow}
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
