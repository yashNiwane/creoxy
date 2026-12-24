import { forwardRef, useRef, type ReactNode } from 'react'
import { Eye, Printer, QrCode, Upload } from 'lucide-react'
import { AnimatedBeam } from './ui/animated-beam'

const FlowStepNode = forwardRef<
  HTMLDivElement,
  { label: string; sub: string; children: ReactNode }
>(({ label, sub, children }, ref) => (
  <div className="flex flex-col items-center gap-2 text-center">
    <div
      ref={ref}
      className="z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-orange-200/80 bg-white text-orange-600 shadow-[0_8px_22px_-8px_rgba(234,88,12,0.25)] sm:h-16 sm:w-16"
    >
      {children}
    </div>
    <div>
      <p className="font-display text-xs font-bold text-zinc-950 sm:text-sm">{label}</p>
      <p className="font-mono text-[10px] text-zinc-500 sm:text-[11px]">{sub}</p>
    </div>
  </div>
))
FlowStepNode.displayName = 'FlowStepNode'

export function Tap2XeroxFlowBeam() {
  const containerRef = useRef<HTMLDivElement>(null)
  const step1Ref = useRef<HTMLDivElement>(null)
  const step2Ref = useRef<HTMLDivElement>(null)
  const step3Ref = useRef<HTMLDivElement>(null)
  const step4Ref = useRef<HTMLDivElement>(null)

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white px-4 py-8 shadow-[var(--shadow-card)] sm:px-10 sm:py-10"
    >
      <div className="grid grid-cols-4 items-center gap-2 sm:gap-6">
        <FlowStepNode ref={step1Ref} label="1. Scan QR" sub="Shop counter">
          <QrCode className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
        </FlowStepNode>
        <FlowStepNode ref={step2Ref} label="2. Upload" sub="PDF & images">
          <Upload className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
        </FlowStepNode>
        <FlowStepNode ref={step3Ref} label="3. Preview" sub="Color & copies">
          <Eye className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
        </FlowStepNode>
        <FlowStepNode ref={step4Ref} label="4. Print" sub="Pay & collect">
          <Printer className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
        </FlowStepNode>
      </div>

      <AnimatedBeam containerRef={containerRef} fromRef={step1Ref} toRef={step2Ref} gradientStartColor="#FE6902" gradientStopColor="#F59E0B" pathColor="#d4d4d8" pathOpacity={0.45} duration={3.6} />
      <AnimatedBeam containerRef={containerRef} fromRef={step2Ref} toRef={step3Ref} gradientStartColor="#F59E0B" gradientStopColor="#FE6902" pathColor="#d4d4d8" pathOpacity={0.45} duration={3.6} delay={0.9} />
      <AnimatedBeam containerRef={containerRef} fromRef={step3Ref} toRef={step4Ref} gradientStartColor="#FE6902" gradientStopColor="#16A34A" pathColor="#d4d4d8" pathOpacity={0.45} duration={3.6} delay={1.8} />
    </div>
  )
}
