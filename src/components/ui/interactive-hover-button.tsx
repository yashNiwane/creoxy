import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'

import { cn } from '../../lib/utils'

interface InteractiveHoverButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
}

export function InteractiveHoverButton({
  children,
  className,
  ...props
}: InteractiveHoverButtonProps) {
  return (
    <button
      className={cn(
        'group relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full border border-zinc-200 bg-white px-6 py-2.5 text-center text-sm font-semibold text-zinc-900 shadow-2xs transition-colors hover:border-orange-500',
        className,
      )}
      {...props}
    >
      <span className="flex items-center justify-center gap-2 transition-all duration-300 group-hover:translate-x-8 group-hover:opacity-0">
        <span
          aria-hidden="true"
          className="h-2 w-2 shrink-0 rounded-full bg-orange-600 transition-transform duration-300 group-hover:scale-[80]"
        />
        <span>{children}</span>
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 z-10 flex -translate-x-4 items-center justify-center gap-2 rounded-full bg-orange-600 px-6 text-white opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
      >
        <span>{children}</span>
        <ArrowRight className="h-4 w-4 shrink-0" />
      </span>
    </button>
  )
}
