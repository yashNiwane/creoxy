import type { ReactNode } from 'react'
import { SectionHeading } from './SectionHeading'
import { DotPattern } from './ui/dot-pattern'
import { BlurFade } from './ui/blur-fade'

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
    <section className="relative overflow-hidden border-b border-zinc-200/80 bg-white pt-[calc(var(--header-height)+3rem)] pb-14 sm:pt-[calc(var(--header-height)+4rem)] sm:pb-20">
      <DotPattern
        width={22}
        height={22}
        cr={1}
        className="text-zinc-300/75 [mask-image:radial-gradient(ellipse_75%_80%_at_50%_20%,black_25%,transparent_100%)]"
      />

      {/* Soft warm ember light aura matching Creoxy's logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[340px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-orange-200/40 via-amber-100/35 to-rose-100/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {aside ? (
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <BlurFade delay={0.04} className="min-w-0 lg:col-span-7">
              <SectionHeading
                as="h1"
                eyebrow={eyebrow}
                title={title}
                description={description}
              />
              {children ? <div className="mt-7">{children}</div> : null}
            </BlurFade>
            <BlurFade delay={0.14} className="min-w-0 lg:col-span-5">
              {aside}
            </BlurFade>
          </div>
        ) : (
          <BlurFade delay={0.04} className="min-w-0">
            <SectionHeading
              as="h1"
              eyebrow={eyebrow}
              title={title}
              description={description}
            />
            {children ? <div className="mt-8">{children}</div> : null}
          </BlurFade>
        )}
      </div>
    </section>
  )
}
