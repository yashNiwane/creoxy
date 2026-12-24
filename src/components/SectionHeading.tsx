import type { ReactNode } from 'react'
import { AnimatedShinyText } from './ui/animated-shiny-text'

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
  align = 'left',
  id,
  as = 'h2',
}: SectionHeadingProps) {
  const alignClass =
    align === 'center' ? 'mx-auto text-center items-center' : 'text-start items-start'
  const Tag = as
  const headingSizeClass =
    as === 'h1'
      ? 'text-4xl leading-[1.06] font-extrabold tracking-[-0.035em] sm:text-5xl lg:text-[3.5rem]'
      : 'text-3xl leading-[1.12] font-extrabold tracking-[-0.03em] sm:text-4xl'

  return (
    <div className={`flex max-w-2xl flex-col gap-3.5 ${alignClass}`}>
      <div className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-orange-50/80 px-3.5 py-1 shadow-2xs backdrop-blur-xs">
        <span
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500"
          aria-hidden="true"
        />
        <AnimatedShinyText
          shimmerWidth={90}
          className="mx-0 font-mono text-[11px] font-semibold tracking-[0.08em] text-orange-800 uppercase via-orange-500"
        >
          {eyebrow}
        </AnimatedShinyText>
      </div>

      <Tag id={id} className={`font-display text-zinc-950 ${headingSizeClass}`}>
        {title}
      </Tag>

      {description ? (
        <p className="max-w-[65ch] text-base leading-[1.65] text-zinc-600 sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  )
}
