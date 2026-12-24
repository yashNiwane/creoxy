import type { ReactNode } from 'react'
import { buildWhatsAppUrl } from '../data/creoxy'
import { TechIcon } from './TechIcon'

interface WhatsAppButtonProps {
  message?: string
  children?: ReactNode
  variant?: 'solid' | 'outline' | 'dark'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  ariaLabel?: string
}

const VARIANT_CLASSES = {
  solid:
    'bg-emerald-700 text-white border border-emerald-800/15 hover:bg-emerald-800 shadow-[0_1px_2px_rgba(21,128,61,0.18),0_6px_16px_-6px_rgba(21,128,61,0.35)]',
  outline:
    'bg-white text-emerald-800 border border-emerald-600/35 hover:bg-emerald-50 hover:border-emerald-600/60 shadow-2xs',
  dark:
    'bg-emerald-700 text-white border border-emerald-800/15 hover:bg-emerald-800 shadow-[0_1px_2px_rgba(21,128,61,0.18),0_6px_16px_-6px_rgba(21,128,61,0.35)]',
} as const

const SIZE_CLASSES = {
  sm: 'min-h-10 px-4 py-2 text-sm gap-2',
  md: 'min-h-11 px-5 py-2.5 text-sm font-semibold gap-2',
  lg: 'min-h-12 px-6 py-3 text-base font-semibold gap-2.5',
} as const

export function WhatsAppButton({
  message,
  children = 'Chat on WhatsApp',
  variant = 'solid',
  size = 'md',
  className = '',
  ariaLabel,
}: WhatsAppButtonProps) {
  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={`btn-press inline-flex max-w-full items-center justify-center rounded-full text-center font-medium ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
    >
      <TechIcon name="whatsapp" className="h-4 w-4 shrink-0" />
      <span>{children}</span>
    </a>
  )
}
