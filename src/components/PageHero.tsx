import type { ReactNode } from 'react'
import { SectionHeading } from './SectionHeading'

interface PageHeroProps {
  eyebrow: string
  title: ReactNode
  description?: string
  children?: ReactNode
  aside?: ReactNode
}

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  aside,
}: PageHeroProps) {
  return (
    <section className="studio-dark surface-dark relative overflow-hidden border-b-2 border-[var(--cord-accent)] pt-[calc(var(--header-height)+2.5rem)] pb-14 sm:pt-[calc(var(--header-height)+3.5rem)] sm:pb-18">
      {/* Subtle diagonal ember-cord silhouette echoing PendulumHero */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
      >
        <line
          x1="1180"
          y1="-40"
          x2="1040"
          y2="460"
          stroke="var(--cord-accent)"
          strokeWidth="2"
        />
        <circle cx="1102" cy="240" r="4" fill="var(--cord-accent)" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {aside ? (
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-7">
              <SectionHeading
                as="h1"
                tone="dark"
                eyebrow={eyebrow}
                title={title}
                description={description}
              />
              {children ? <div className="mt-7">{children}</div> : null}
            </div>
            <div className="min-w-0 lg:col-span-5">{aside}</div>
          </div>
        ) : (
          <div className="min-w-0">
            <SectionHeading
              as="h1"
              tone="dark"
              eyebrow={eyebrow}
              title={title}
              description={description}
            />
            {children ? <div className="mt-8">{children}</div> : null}
          </div>
        )}
      </div>
    </section>
  )
}
