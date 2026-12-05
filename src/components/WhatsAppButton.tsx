import type { ReactNode } from 'react'
import { MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl } from '../data/creoxy'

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
    'bg-[var(--wa-solid)] text-white border border-transparent hover:bg-[var(--wa-solid-hover)] shadow-sm',
  outline:
    'bg-[var(--bg-surface)] text-[var(--wa-text)] border border-[var(--wa-solid)] hover:bg-[var(--wa-soft)]',
  dark:
    'bg-[var(--wa-solid)] text-white border border-[var(--wa-solid)] hover:bg-[var(--wa-solid-hover)]',
} as const

const SIZE_CLASSES = {
  sm: 'min-h-10 px-3.5 py-2 text-sm gap-2',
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
      className={`btn-press inline-flex max-w-full items-center justify-center rounded-xl text-center font-medium ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" strokeWidth={2} />
      <span>{children}</span>
    </a>
  )
}
