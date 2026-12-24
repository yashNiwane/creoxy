import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { WhatsAppButton } from './WhatsAppButton'
import { AnimatedGridPattern } from './ui/animated-grid-pattern'
import { BorderBeam } from './ui/border-beam'
import { InteractiveHoverButton } from './ui/interactive-hover-button'
import { AnimatedShinyText } from './ui/animated-shiny-text'
import { cn } from '../lib/utils'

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
  const navigate = useNavigate()

  return (
    <div className="relative overflow-hidden rounded-3xl border border-zinc-200/90 bg-white shadow-[var(--shadow-elevated)]">
      <AnimatedGridPattern
        numSquares={18}
        maxOpacity={0.07}
        duration={4}
        className={cn(
          'text-orange-500 [mask-image:radial-gradient(600px_circle_at_center,white,transparent)]',
        )}
      />
      <BorderBeam
        size={200}
        duration={12}
        borderWidth={1.75}
        colorFrom="#FE6902"
        colorTo="#F59E0B"
      />

      <div className="relative grid gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:items-center lg:p-12">
        <div className="flex flex-col items-start gap-3 lg:col-span-7">
          {eyebrow ? (
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" aria-hidden="true" />
              <AnimatedShinyText
                shimmerWidth={90}
                className="mx-0 font-mono text-[11px] font-semibold tracking-[0.08em] text-orange-800 uppercase via-orange-500"
              >
                {eyebrow}
              </AnimatedShinyText>
            </div>
          ) : null}

          <h2 className="font-display text-3xl leading-[1.1] font-extrabold tracking-[-0.03em] text-zinc-950 sm:text-4xl">
            {title}
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-zinc-600">
            {description}
          </p>
        </div>

        <div className="flex flex-col gap-3 rounded-2xl border border-zinc-200/80 bg-zinc-50/85 p-5 backdrop-blur-sm sm:p-6 lg:col-span-5">
          <WhatsAppButton
            size="lg"
            variant="solid"
            className="w-full"
            message={whatsappMessage}
          >
            {whatsappLabel}
          </WhatsAppButton>
          <InteractiveHoverButton
            type="button"
            className="min-h-12 w-full justify-center py-3 text-base"
            onClick={() => navigate(secondaryTo)}
          >
            {secondaryLabel}
          </InteractiveHoverButton>
        </div>
      </div>
    </div>
  )
}
