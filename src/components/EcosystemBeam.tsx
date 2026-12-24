import { forwardRef, useRef, type ReactNode } from 'react'
import {
  Bot,
  CreditCard,
  Globe,
  LayoutGrid,
  MapPin,
  Smartphone,
  Users,
} from 'lucide-react'
import markWebp from '../assets/creoxy-mark.webp'
import markPng from '../assets/creoxy-mark.png'
import { AnimatedBeam } from './ui/animated-beam'
import { TechIcon } from './TechIcon'
import { cn } from '../lib/utils'

const Node = forwardRef<
  HTMLDivElement,
  { className?: string; children?: ReactNode; label?: string }
>(({ className, children, label }, ref) => (
  <div className="flex flex-col items-center gap-1.5">
    <div
      ref={ref}
      className={cn(
        'z-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-200 bg-white p-2.5 shadow-[0_6px_20px_-6px_rgba(9,9,11,0.12)] sm:h-14 sm:w-14',
        className,
      )}
    >
      {children}
    </div>
    {label ? (
      <span className="font-mono text-[10px] font-semibold tracking-tight text-zinc-600 sm:text-[11px]">
        {label}
      </span>
    ) : null}
  </div>
))
Node.displayName = 'BeamNode'

export function EcosystemBeam() {
  const containerRef = useRef<HTMLDivElement>(null)
  const websiteRef = useRef<HTMLDivElement>(null)
  const webappRef = useRef<HTMLDivElement>(null)
  const mobileRef = useRef<HTMLDivElement>(null)
  const aiRef = useRef<HTMLDivElement>(null)
  const centerRef = useRef<HTMLDivElement>(null)
  const whatsappRef = useRef<HTMLDivElement>(null)
  const mapsRef = useRef<HTMLDivElement>(null)
  const payRef = useRef<HTMLDivElement>(null)
  const crmRef = useRef<HTMLDivElement>(null)

  return (
    <div
      ref={containerRef}
      className="relative flex w-full items-center justify-center overflow-hidden rounded-3xl border border-zinc-200/90 bg-white px-4 py-10 shadow-[var(--shadow-card)] sm:px-10 sm:py-12"
    >
      <div className="flex w-full max-w-4xl flex-row items-center justify-between gap-4 sm:gap-10">
        {/* Left: Products Creoxy builds */}
        <div className="flex flex-col gap-5 sm:gap-6">
          <Node ref={websiteRef} label="Websites">
            <Globe className="h-5 w-5 text-orange-600" aria-hidden="true" />
          </Node>
          <Node ref={webappRef} label="Web Apps">
            <LayoutGrid className="h-5 w-5 text-orange-600" aria-hidden="true" />
          </Node>
          <Node ref={mobileRef} label="Mobile">
            <Smartphone className="h-5 w-5 text-orange-600" aria-hidden="true" />
          </Node>
          <Node ref={aiRef} label="AI Agents">
            <Bot className="h-5 w-5 text-orange-600" aria-hidden="true" />
          </Node>
        </div>

        {/* Center: Creoxy Studio Hub */}
        <div className="flex flex-col items-center gap-2">
          <div
            ref={centerRef}
            className="z-10 flex h-20 w-20 items-center justify-center rounded-3xl border border-orange-200 bg-white p-4 shadow-[0_12px_36px_-10px_rgba(234,88,12,0.28)] ring-4 ring-orange-50 sm:h-24 sm:w-24"
          >
            <picture className="h-full w-full">
              <source srcSet={markWebp} type="image/webp" />
              <img
                src={markPng}
                alt="Creoxy Studio"
                className="h-full w-full object-contain"
              />
            </picture>
          </div>
          <span className="font-display text-xs font-bold text-zinc-900 sm:text-sm">
            Creoxy Core
          </span>
        </div>

        {/* Right: Channels & Integrations */}
        <div className="flex flex-col gap-5 sm:gap-6">
          <Node ref={whatsappRef} label="WhatsApp">
            <TechIcon name="whatsapp" className="h-5 w-5 text-emerald-600" />
          </Node>
          <Node ref={mapsRef} label="Maps & SEO">
            <MapPin className="h-5 w-5 text-zinc-800" aria-hidden="true" />
          </Node>
          <Node ref={payRef} label="Payments">
            <CreditCard className="h-5 w-5 text-zinc-800" aria-hidden="true" />
          </Node>
          <Node ref={crmRef} label="CRM & Leads">
            <Users className="h-5 w-5 text-zinc-800" aria-hidden="true" />
          </Node>
        </div>
      </div>

      {/* Left -> Center beams */}
      <AnimatedBeam containerRef={containerRef} fromRef={websiteRef} toRef={centerRef} curvature={-35} pathWidth={2.25} gradientStartColor="#FE6902" gradientStopColor="#F59E0B" pathColor="#a1a1aa" pathOpacity={0.35} duration={4.5} />
      <AnimatedBeam containerRef={containerRef} fromRef={webappRef} toRef={centerRef} curvature={-12} pathWidth={2.25} gradientStartColor="#FE6902" gradientStopColor="#FB7185" pathColor="#a1a1aa" pathOpacity={0.35} duration={5.2} delay={0.4} />
      <AnimatedBeam containerRef={containerRef} fromRef={mobileRef} toRef={centerRef} curvature={12} pathWidth={2.25} gradientStartColor="#F59E0B" gradientStopColor="#FE6902" pathColor="#a1a1aa" pathOpacity={0.35} duration={4.8} delay={0.8} />
      <AnimatedBeam containerRef={containerRef} fromRef={aiRef} toRef={centerRef} curvature={35} pathWidth={2.25} gradientStartColor="#FB7185" gradientStopColor="#FE6902" pathColor="#a1a1aa" pathOpacity={0.35} duration={5.5} delay={0.2} />

      {/* Center -> Right beams */}
      <AnimatedBeam containerRef={containerRef} fromRef={centerRef} toRef={whatsappRef} curvature={-35} reverse pathWidth={2.25} gradientStartColor="#16A34A" gradientStopColor="#FE6902" pathColor="#a1a1aa" pathOpacity={0.35} duration={4.6} delay={0.3} />
      <AnimatedBeam containerRef={containerRef} fromRef={centerRef} toRef={mapsRef} curvature={-12} reverse pathWidth={2.25} gradientStartColor="#FE6902" gradientStopColor="#F59E0B" pathColor="#a1a1aa" pathOpacity={0.35} duration={5.1} delay={0.7} />
      <AnimatedBeam containerRef={containerRef} fromRef={centerRef} toRef={payRef} curvature={12} reverse pathWidth={2.25} gradientStartColor="#F59E0B" gradientStopColor="#16A34A" pathColor="#a1a1aa" pathOpacity={0.35} duration={4.9} delay={0.5} />
      <AnimatedBeam containerRef={containerRef} fromRef={centerRef} toRef={crmRef} curvature={35} reverse pathWidth={2.25} gradientStartColor="#FE6902" gradientStopColor="#FB7185" pathColor="#a1a1aa" pathOpacity={0.35} duration={5.4} delay={0.1} />
    </div>
  )
}
