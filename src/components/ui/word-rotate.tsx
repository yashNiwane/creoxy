import { useEffect, useState } from 'react'
import {
  AnimatePresence,
  motion,
  MotionConfig,
  type MotionProps,
} from 'motion/react'

import { cn } from '../../lib/utils'

interface WordRotateProps {
  /** An array of words to rotate through. */
  words: string[]
  /** Duration of the animation in ms. */
  duration?: number
  /** An object containing motion animation props. */
  motionProps?: MotionProps
  /** The class name to be applied to the component. */
  className?: string
  /** Wrapper element for semantic headings. */
  inline?: boolean
}

export function WordRotate({
  words,
  duration = 2600,
  motionProps = {
    initial: { opacity: 0, y: -24 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 24 },
    transition: { duration: 0.28, ease: 'easeOut' },
  },
  className,
  inline = false,
}: WordRotateProps) {
  const [index, setIndex] = useState(0)
  const [isDocumentVisible, setIsDocumentVisible] = useState(true)

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsDocumentVisible(!document.hidden)
    }

    handleVisibilityChange()
    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [])

  useEffect(() => {
    if (
      !isDocumentVisible ||
      words.length <= 1 ||
      !Number.isFinite(duration) ||
      duration <= 0
    ) {
      return
    }

    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % words.length)
    }, duration)

    return () => clearInterval(interval)
  }, [words.length, duration, isDocumentVisible])

  if (words.length === 0) {
    return null
  }

  const currentIndex = index % words.length

  return (
    <span
      className={cn(
        'overflow-hidden align-baseline',
        inline ? 'inline-flex py-0.5' : 'block py-2',
      )}
    >
      <MotionConfig reducedMotion="user">
        <AnimatePresence mode="wait">
          <motion.span
            key={words[currentIndex]}
            className={cn('inline-block', className)}
            {...motionProps}
          >
            {words[currentIndex]}
          </motion.span>
        </AnimatePresence>
      </MotionConfig>
    </span>
  )
}
