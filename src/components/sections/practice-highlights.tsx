'use client'

import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'
import { useEffect, useRef } from 'react'

const statistics = [
  { label: 'Years in practice', value: 10, suffix: '+' },
  { label: 'Clients supported', value: 500, suffix: '+' },
  { label: 'Sessions conducted', value: 1500, suffix: '+' },
]

const aboutStatistics = [
  ...statistics,
  { label: 'Wellbeing workshops', value: 20, suffix: '+' },
]

const formatNumber = new Intl.NumberFormat('en-IN')

function Statistic({ label, value, suffix, inView, reduceMotion }: (typeof statistics)[number] & {
  inView: boolean
  reduceMotion: boolean | null
}) {
  const count = useMotionValue(0)
  const display = useTransform(count, (current) => formatNumber.format(Math.round(current)) + suffix)
  const total = formatNumber.format(value) + suffix

  useEffect(() => {
    if (reduceMotion) return
    const animation = animate(count, inView ? value : 0, {
      duration: inView ? 1.6 : 0.45,
      ease: 'easeOut',
    })
    return () => animation.stop()
  }, [count, inView, reduceMotion, value])

  return (
    <li className="py-5 md:px-5 md:py-3">
      <div className="font-serif text-display text-forest tabular-nums">
        <span className="sr-only">{total}</span>
        <motion.span aria-hidden="true" className="motion-reduce:hidden">{display}</motion.span>
        <span aria-hidden="true" className="hidden motion-reduce:inline">{total}</span>
      </div>
      <p className="mt-2 text-sm text-forest">{label}</p>
    </li>
  )
}

export function PracticeHighlights({ layout = 'card' }: { layout?: 'card' | 'strip' }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const inView = useInView(cardRef, { amount: 0.4 })
  const reduceMotion = useReducedMotion()
  const isStrip = layout === 'strip'
  const headingId = isStrip ? 'about-statistics-title' : 'statistics-title'

  return (
    <section aria-labelledby={headingId} className={isStrip ? 'bg-surface' : 'site-container relative z-10 -mt-8 md:-mt-16'}>
      <motion.div
        ref={cardRef}
        initial={false}
        animate={{ y: inView || reduceMotion ? 0 : 12 }}
        transition={{ duration: reduceMotion ? 0 : 0.55, ease: 'easeOut' }}
        className={isStrip
          ? 'site-container py-10 text-forest motion-reduce:transform-none! md:py-16'
          : 'rounded-panel border border-forest/15 bg-sage px-gutter py-2 text-forest md:py-10'}
      >
        <h2 id={headingId} className={isStrip ? 'sr-only' : 'pt-3 text-center text-heading md:pt-0'}>
          The practice <span className="text-heading-accent">in numbers</span>
        </h2>
        <p className="mt-2 text-center text-xs font-semibold tracking-wide uppercase md:pb-4">
          Demo figures
        </p>
        <ul className={isStrip
          ? 'mt-2 grid grid-cols-2 gap-x-3 text-center md:grid-cols-4'
          : 'grid divide-y divide-forest/25 text-center md:grid-cols-3 md:divide-x md:divide-y-0'}>
          {(isStrip ? aboutStatistics : statistics).map((statistic) => (
            <Statistic key={statistic.label} {...statistic} inView={inView} reduceMotion={reduceMotion} />
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
