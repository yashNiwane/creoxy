import { type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

import { cn } from '../../lib/utils'

interface BentoGridProps extends ComponentPropsWithoutRef<'div'> {
  children: ReactNode
  className?: string
}

interface BentoCardProps extends ComponentPropsWithoutRef<'article'> {
  name: string
  className?: string
  background: ReactNode
  Icon: React.ElementType
  description: string
  href: string
  cta: string
  badge?: string
  meta?: string
}

const BentoGrid = ({ children, className, ...props }: BentoGridProps) => {
  return (
    <div
      className={cn(
        'grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

const BentoCard = ({
  name,
  className,
  background,
  Icon,
  description,
  href,
  cta,
  badge,
  meta,
  ...props
}: BentoCardProps) => (
  <article
    className={cn(
      'group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-200/80 bg-white',
      'shadow-[0_1px_2px_rgba(9,9,11,0.04),0_12px_32px_-12px_rgba(9,9,11,0.08)]',
      'transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-300/80 hover:shadow-[0_2px_6px_rgba(9,9,11,0.05),0_20px_44px_-14px_rgba(234,88,12,0.14)]',
      className,
    )}
    {...props}
  >
    <div className="relative overflow-hidden border-b border-zinc-100 bg-zinc-50">
      {background}
    </div>

    <div className="relative z-10 flex flex-1 flex-col justify-between gap-4 p-6">
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-orange-200/80 bg-orange-50 text-orange-700 shadow-2xs transition-transform duration-300 group-hover:scale-105">
            <Icon aria-hidden="true" className="h-5 w-5" />
          </span>
          <div className="flex items-center gap-2">
            {badge ? (
              <span className="rounded-full border border-orange-200 bg-orange-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-orange-800">
                {badge}
              </span>
            ) : null}
            {meta ? (
              <span className="font-mono text-xs font-semibold text-zinc-400 tabular-nums">
                {meta}
              </span>
            ) : null}
          </div>
        </div>

        <div>
          <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-zinc-950">
            {name}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
            {description}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between pt-1">
        <Link
          to={href}
          className="inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-orange-700 transition-colors hover:text-orange-800"
        >
          <span>{cta}</span>
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </div>
  </article>
)

export { BentoCard, BentoGrid }
