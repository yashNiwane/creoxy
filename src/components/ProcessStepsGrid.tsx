import { Compass, Layers, Rocket, Zap } from 'lucide-react'
import { WORK_PROCESS } from '../data/creoxy'
import { MagicCard } from './ui/magic-card'
import { BlurFade } from './ui/blur-fade'

const STEP_ICONS = [Compass, Zap, Layers, Rocket]

export function ProcessStepsGrid() {
  return (
    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {WORK_PROCESS.map((item, idx) => {
        const Icon = STEP_ICONS[idx] ?? Compass
        return (
          <BlurFade key={item.step} delay={0.05 * idx} inView>
            <MagicCard
              gradientColor="#ffedd5"
              gradientOpacity={0.55}
              gradientFrom="#fe6902"
              gradientTo="#fbbf24"
              className="h-full rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-[var(--shadow-card)]"
            >
              <div className="flex h-full flex-col gap-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-orange-200/80 bg-orange-50 text-orange-700 shadow-2xs">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono-num rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-xs font-bold text-zinc-600">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-display text-lg font-extrabold tracking-[-0.02em] text-zinc-950">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-600">
                  {item.detail}
                </p>
              </div>
            </MagicCard>
          </BlurFade>
        )
      })}
    </div>
  )
}
