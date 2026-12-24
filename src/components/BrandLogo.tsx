import markWebp from '../assets/creoxy-mark.webp'
import markPng from '../assets/creoxy-mark.png'

interface BrandLogoProps {
  tone?: 'light' | 'dark'
  size?: 'sm' | 'md' | 'lg'
  showWordmark?: boolean
}

const SIZE_CLASSES = {
  sm: 'h-7 w-7',
  md: 'h-8 w-8',
  lg: 'h-11 w-11',
} as const

export function BrandLogo({
  size = 'md',
  showWordmark = true,
}: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <picture className="shrink-0">
        <source srcSet={markWebp} type="image/webp" />
        <img
          src={markPng}
          alt={showWordmark ? '' : 'Creoxy'}
          width={44}
          height={44}
          className={`${SIZE_CLASSES[size]} object-contain select-none`}
          decoding="async"
        />
      </picture>
      {showWordmark ? (
        <span className="flex flex-col leading-none">
          <span className="font-display text-lg font-extrabold tracking-[-0.03em] text-zinc-950">
            Creoxy
          </span>
          <span className="font-mono text-[10px] font-medium tracking-[0.08em] text-zinc-500 uppercase">
            Digital Studio
          </span>
        </span>
      ) : null}
    </span>
  )
}
