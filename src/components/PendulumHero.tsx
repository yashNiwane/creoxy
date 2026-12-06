import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import markWebp from '../assets/creoxy-mark.webp'
import markPng from '../assets/creoxy-mark.png'
import { BRAND } from '../data/creoxy'
import { WhatsAppButton } from './WhatsAppButton'

const QUESTIONS = [
  'Need a website?',
  'Need a web app?',
  'Need a mobile app?',
  'Need AI tools?',
  'Launch at ₹1,999?',
]

const QUESTION_PALETTES = [
  '#14110f',
  '#172554',
  '#064e3b',
  '#3b0764',
  '#c93800',
]

const BG_COLOR = '#faf8f5'
const LEFT_TEXT_COLOR = '#14110f'
const RIGHT_TEXT_COLOR = '#faf8f5'
const BUTTON_BG = '#14110f'
const TILE_COLOR = '#14110f'
const CORD_COLOR = '#fe6902'

export function PendulumHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const wipeRef = useRef<HTMLDivElement>(null)
  const leftLayerRef = useRef<HTMLDivElement>(null)
  const rightLayerRef = useRef<HTMLDivElement>(null)
  const cordLineRef = useRef<SVGLineElement>(null)
  const cordDotRef = useRef<SVGCircleElement>(null)
  const tileRef = useRef<HTMLButtonElement>(null)
  const shadowRef = useRef<HTMLDivElement>(null)

  const [questionIndex, setQuestionIndex] = useState(0)
  const [isDragging, setIsDragging] = useState(false)

  const currentQuestion = QUESTIONS[questionIndex % QUESTIONS.length]

  // Primary cord pendulum + secondary spring-damped charm wobble physics
  const angleRef = useRef(0.32)
  const velocityRef = useRef(0)
  const tileAngleRef = useRef(0.32)
  const tileVelRef = useRef(0)
  const targetAmpRef = useRef(0.38)
  const draggingRef = useRef(false)
  const prevVelocityRef = useRef(0)

  useEffect(() => {
    let rafId = 0
    let lastTime = performance.now()

    const renderPendulum = (theta: number, charmTiltRad: number, angularVel: number) => {
      const container = containerRef.current
      const leftEl = leftLayerRef.current
      const rightEl = rightLayerRef.current
      const wipeEl = wipeRef.current
      const cordLine = cordLineRef.current
      const cordDot = cordDotRef.current
      const tileEl = tileRef.current
      const shadowEl = shadowRef.current
      if (!container || !leftEl || !rightEl || !cordLine || !cordDot || !tileEl || !shadowEl) return

      const rect = container.getBoundingClientRect()
      const w = rect.width
      const h = rect.height
      if (w === 0 || h === 0) return

      const isMobile = w < 640
      const pivotX = w * 0.5
      // Proportional cord length so mobile keeps the charm well inside the viewport while clearing text
      const pivotY = isMobile ? -h * 0.52 : -h * 1.38
      const cordLen = isMobile ? h * 1.13 : h * 2.02
      const maxEdgeX = isMobile ? w * 0.39 : w * 0.41
      const dyAtCharm = cordLen
      targetAmpRef.current = isMobile
        ? Math.max(0.24, Math.min(0.36, Math.asin(Math.min(0.95, maxEdgeX / dyAtCharm))))
        : Math.max(0.24, Math.min(0.43, Math.atan2(maxEdgeX, h * 1.82)))

      const endX = pivotX + Math.sin(theta) * cordLen
      const endY = pivotY + Math.cos(theta) * cordLen

      const slope = (endX - pivotX) / Math.max(1, endY - pivotY)
      const topX = pivotX + (0 - pivotY) * slope
      const botX = pivotX + (h - pivotY) * slope

      leftEl.style.clipPath = `polygon(0px 0px, ${topX.toFixed(1)}px 0px, ${botX.toFixed(1)}px ${h}px, 0px ${h}px)`
      rightEl.style.clipPath = `polygon(${topX.toFixed(1)}px 0px, ${w}px 0px, ${w}px ${h}px, ${botX.toFixed(1)}px ${h}px)`

      if (wipeEl) {
        wipeEl.style.clipPath = `polygon(${topX.toFixed(1)}px 0px, ${w}px 0px, ${w}px ${h}px, ${botX.toFixed(1)}px ${h}px)`
      }

      cordLine.setAttribute('x1', pivotX.toFixed(1))
      cordLine.setAttribute('y1', pivotY.toFixed(1))
      cordLine.setAttribute('x2', endX.toFixed(1))
      cordLine.setAttribute('y2', endY.toFixed(1))
      cordDot.setAttribute('cx', endX.toFixed(1))
      cordDot.setAttribute('cy', endY.toFixed(1))

      const size = isMobile ? 74 : 96
      const tiltDeg = (-charmTiltRad * 180) / Math.PI
      const sway3D = Math.max(-10, Math.min(10, angularVel * 6))
      const half = size / 2

      tileEl.style.width = `${size}px`
      tileEl.style.height = `${size}px`
      tileEl.style.transform = `translate3d(${(endX - half).toFixed(1)}px, ${(endY - 4).toFixed(1)}px, 0) perspective(560px) rotate(${tiltDeg.toFixed(2)}deg) rotateY(${sway3D.toFixed(1)}deg)`

      shadowEl.style.width = `${(size * 1.06).toFixed(1)}px`
      shadowEl.style.height = `${(size * 1.06).toFixed(1)}px`
      shadowEl.style.transform = `translate3d(${(endX - half + 14 + angularVel * 4).toFixed(1)}px, ${(endY + 18).toFixed(1)}px, 0) rotate(${tiltDeg.toFixed(2)}deg)`
    }

    const tick = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.001, (now - lastTime) / 1000))
      lastTime = now

      if (!draggingRef.current) {
        const omega = 1.9
        const targetAmp = targetAmpRef.current
        const accel = -omega * omega * Math.sin(angleRef.current)
        velocityRef.current += accel * dt

        const energy =
          0.5 * velocityRef.current * velocityRef.current +
          omega * omega * (1 - Math.cos(angleRef.current))
        const targetEnergy = omega * omega * (1 - Math.cos(targetAmp))
        if (energy < 0.02) {
          velocityRef.current = omega * targetAmp
        } else if (energy < targetEnergy * 0.98) {
          velocityRef.current *= 1 + 1.15 * dt
        } else if (energy > targetEnergy * 1.05) {
          velocityRef.current *= 1 - 0.9 * dt
        }

        angleRef.current += velocityRef.current * dt

        // Secondary damped-spring wobble on the pendant charm so it lags & rebounds realistically
        const springK = 36
        const damping = 3.4
        const charmTarget = angleRef.current * 1.18
        const tileAccel =
          -springK * (tileAngleRef.current - charmTarget) -
          damping * tileVelRef.current -
          accel * 0.35
        tileVelRef.current += tileAccel * dt
        tileAngleRef.current += tileVelRef.current * dt

        if (
          prevVelocityRef.current > 0 &&
          velocityRef.current <= 0 &&
          angleRef.current > targetAmp * 0.72
        ) {
          setQuestionIndex((prev) => (prev + 1) % QUESTIONS.length)
        }
        prevVelocityRef.current = velocityRef.current
      } else {
        // Gentle wobble coupling even while being dragged
        const springK = 48
        const damping = 5.5
        const tileAccel =
          -springK * (tileAngleRef.current - angleRef.current * 1.15) -
          damping * tileVelRef.current
        tileVelRef.current += tileAccel * dt
        tileAngleRef.current += tileVelRef.current * dt
        prevVelocityRef.current = 0
      }

      renderPendulum(angleRef.current, tileAngleRef.current, velocityRef.current)
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  const updatePointerAngle = (clientX: number, clientY: number) => {
    const container = containerRef.current
    if (!container) return
    const rect = container.getBoundingClientRect()
    const isMobile = rect.width < 640
    const pivotX = rect.left + rect.width * 0.5
    const pivotY = rect.top - (isMobile ? rect.height * 0.52 : rect.height * 1.38)
    const dx = clientX - pivotX
    const dy = Math.max(80, clientY - pivotY)
    const raw = Math.atan2(dx, dy)
    const maxDrag = isMobile ? 0.44 : Math.max(0.32, targetAmpRef.current + 0.12)
    const clamped = Math.max(-maxDrag, Math.min(maxDrag, raw))
    const newVel = (clamped - angleRef.current) * 8
    velocityRef.current = newVel
    tileVelRef.current += (newVel - tileVelRef.current) * 0.45
    angleRef.current = clamped
  }

  return (
    <section
      ref={containerRef}
      aria-label="Creoxy interactive pendulum studio"
      className="relative flex h-[100svh] min-h-[540px] w-full flex-col justify-between overflow-hidden pt-[var(--header-height)] select-none"
      style={{
        background: BG_COLOR,
        fontFamily: 'var(--font-display)',
      }}
    >
      <div
        ref={wipeRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: QUESTION_PALETTES[questionIndex % QUESTION_PALETTES.length],
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(120% 80% at 50% 15%, rgba(255,255,255,0.12), rgba(255,255,255,0) 55%, rgba(20,17,15,0.06) 100%)',
        }}
      />

      <div aria-hidden="true" className="h-2 sm:h-4" />

      <h1 className="sr-only">
        {QUESTIONS.join(' ')} We got you.
      </h1>

      <div className="pointer-events-none absolute inset-0 z-[2]" aria-hidden="true">
        <div
          ref={leftLayerRef}
          className="absolute inset-0 grid place-items-center px-[6%] pb-[18vh] text-center sm:pb-[12vh]"
        >
          <span
            className="block max-w-[11ch] text-[clamp(36px,11.5vw,72px)] leading-[0.9] font-black tracking-[-0.035em] uppercase sm:text-[clamp(56px,9.4vw,160px)]"
            style={{ color: LEFT_TEXT_COLOR }}
          >
            We got you.
          </span>
        </div>

        <div
          ref={rightLayerRef}
          className="absolute inset-0 grid place-items-center px-[6%] pb-[18vh] text-center sm:pb-[12vh]"
        >
          <span
            className="block max-w-[11ch] text-[clamp(36px,11.5vw,72px)] leading-[0.9] font-black tracking-[-0.035em] uppercase sm:text-[clamp(56px,9.4vw,160px)]"
            style={{ color: RIGHT_TEXT_COLOR }}
          >
            {currentQuestion}
          </span>
        </div>
      </div>

      <div
        aria-hidden="true"
        onPointerDown={(e) => {
          draggingRef.current = true
          setIsDragging(true)
          e.currentTarget.setPointerCapture(e.pointerId)
          updatePointerAngle(e.clientX, e.clientY)
        }}
        onPointerMove={(e) => {
          if (!draggingRef.current) return
          updatePointerAngle(e.clientX, e.clientY)
        }}
        onPointerUp={() => {
          draggingRef.current = false
          setIsDragging(false)
        }}
        onPointerCancel={() => {
          draggingRef.current = false
          setIsDragging(false)
        }}
        className="absolute inset-x-[4%] top-[18%] bottom-[24%] z-[3] touch-none"
      />

      <div
        ref={shadowRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-[2] rounded-[30%] bg-[#280a00]/35 blur-[22px]"
      />

      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[4] h-full w-full overflow-visible"
      >
        <line
          ref={cordLineRef}
          stroke={CORD_COLOR}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle ref={cordDotRef} r="4.5" fill={CORD_COLOR} />
      </svg>

      <button
        ref={tileRef}
        type="button"
        aria-label="Drag or tap Creoxy pendulum weight to swing or switch question"
        onPointerDown={(e) => {
          e.stopPropagation()
          draggingRef.current = true
          setIsDragging(true)
          e.currentTarget.setPointerCapture(e.pointerId)
          updatePointerAngle(e.clientX, e.clientY)
        }}
        onPointerMove={(e) => {
          if (!draggingRef.current) return
          updatePointerAngle(e.clientX, e.clientY)
        }}
        onPointerUp={() => {
          draggingRef.current = false
          setIsDragging(false)
        }}
        onPointerCancel={() => {
          draggingRef.current = false
          setIsDragging(false)
        }}
        onClick={() => {
          setQuestionIndex((prev) => (prev + 1) % QUESTIONS.length)
        }}
        style={{
          background: TILE_COLOR,
          boxShadow:
            'inset 0 2px 3px rgba(255,255,255,0.22), inset 0 -4px 8px rgba(0,0,0,0.45), 0 18px 34px rgba(20,17,15,0.42)',
        }}
        className={`absolute top-0 left-0 z-[6] flex origin-top touch-none items-center justify-center rounded-[28%] border border-white/15 p-3 sm:p-3.5 ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        <picture className="pointer-events-none h-full w-full">
          <source srcSet={markWebp} type="image/webp" />
          <img
            src={markPng}
            alt="Creoxy emblem"
            className="h-full w-full object-contain"
            draggable={false}
          />
        </picture>
      </button>

      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-col items-center gap-2.5 px-4 pb-5 sm:pb-8">
        <div className="flex w-full max-w-md flex-col items-stretch justify-center gap-2.5 sm:max-w-none sm:flex-row sm:items-center sm:gap-3">
          <Link
            to="/launch-package"
            className="btn-press inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-white/15 px-5 py-2.5 text-sm font-bold shadow-sm"
            style={{
              background: BUTTON_BG,
              color: RIGHT_TEXT_COLOR,
            }}
          >
            <span className="tabular-nums">Launch Package: ₹1,999</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <WhatsAppButton
            size="md"
            variant="solid"
            className="rounded-full"
            message={BRAND.defaultWhatsappMessage}
          >
            WhatsApp {BRAND.phoneDisplay}
          </WhatsAppButton>
        </div>
      </div>
    </section>
  )
}
