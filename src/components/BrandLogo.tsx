import markWebp from '../assets/creoxy-mark.webp'
import markPng from '../assets/creoxy-mark.png'

interface BrandLogoProps {
  tone?: 'light' | 'dark'
  size?: 'sm' | 'md' | 'lg'
  showWordmark?: boolean
}

const SIZE_CLASSES = {
  sm: 'h-7 w-7',
  md: 'h-9 w-9',
  lg: 'h-12 w-12',
} as const

export function BrandLogo({
  tone = 'light',
  size = 'md',
  showWordmark = true,
}: BrandLogoProps) {
  const textColor = tone === 'dark' ? 'text-[var(--text-on-dark)]' : 'text-[var(--text-primary)]'
  const subColor =
    tone === 'dark' ? 'text-[var(--text-on-dark-muted)]' : 'text-[var(--text-muted)]'

  return (
    <span className="inline-flex items-center gap-2.5">
      <picture className="shrink-0">
        <source srcSet={markWebp} type="image/webp" />
        <img
          src={markPng}
          alt={showWordmark ? '' : 'Creoxy'}
          width={48}
          height={48}
          className={`${SIZE_CLASSES[size]} object-contain select-none`}
          decoding="async"
        />
      </picture>
      {showWordmark ? (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display text-lg font-bold tracking-[-0.025em] ${textColor}`}
          >
            Creoxy
          </span>
          <span className={`font-mono text-[10px] tracking-[0.08em] uppercase ${subColor}`}>
            Digital Studio
          </span>
        </span>
      ) : null}
    </span>
  )
}
