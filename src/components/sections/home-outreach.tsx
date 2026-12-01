'use client'

import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, CalendarDays } from 'lucide-react'
import { useRef } from 'react'
import { outreach } from '@/data/practice'
import styles from './home-outreach.module.css'

const controlClass = 'grid size-11 shrink-0 place-items-center rounded-full border border-forest/25 bg-surface text-forest hover:bg-beige motion-safe:transition-colors'

function OutreachCards({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul
      aria-label={duplicate ? undefined : 'Community outreach events'}
      aria-hidden={duplicate || undefined}
      className={`${styles.cards}${duplicate ? ` ${styles.duplicate}` : ''}`}
    >
      {outreach.map(({ title, venue, date }) => (
        <li key={date} className={`${styles.card} flex min-h-56 shrink-0 flex-col rounded-panel border border-forest/15 bg-surface p-gutter`}>
          <span className="mb-6 grid size-11 place-items-center rounded-full bg-sage text-forest">
            <CalendarDays size={22} aria-hidden="true" />
          </span>
          <h3 className="text-xl">{title}</h3>
          <p className="mt-2 text-sm text-forest">{venue}</p>
          <p className="mt-2 text-sm font-semibold text-heading-accent">{date}</p>
        </li>
      ))}
    </ul>
  )
}

export function HomeOutreach() {
  const sectionRef = useRef<HTMLElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const railRef = useRef<HTMLDivElement>(null)
  const inView = useInView(sectionRef, { amount: 'some' })
  const cardsInView = useInView(viewportRef, { amount: 0.25 })
  const reduceMotion = useReducedMotion()

  function move(direction: -1 | 1) {
    const animation = railRef.current?.getAnimations()[0]
    const duration = animation?.effect?.getComputedTiming().duration
    if (animation && typeof duration === 'number' && duration > 0 && typeof animation.currentTime === 'number') {
      const time = (animation.currentTime % duration) + direction * duration / outreach.length
      animation.currentTime = (time + duration) % duration
      return
    }

    const list = railRef.current?.firstElementChild
    const first = list?.children[0]
    const second = list?.children[1]
    if (first && second) {
      const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left
      viewportRef.current?.scrollBy({ left: direction * step, behavior: 'instant' })
    }
  }

  const hidden = { opacity: 0, y: 24 }
  const visible = { opacity: 1, y: 0 }

  return (
    <section ref={sectionRef} id="outreach" aria-labelledby="outreach-title" className="bg-canvas py-section">
      <motion.div
        className={`${styles.content} motion-reduce:transform-none! motion-reduce:opacity-100! focus-within:opacity-100!`}
        initial={reduceMotion ? false : hidden}
        animate={inView || reduceMotion ? visible : hidden}
        transition={{ duration: reduceMotion ? 0 : 0.65, ease: 'easeOut' }}
      >
        <div className="site-container flex flex-wrap items-end justify-between gap-5">
          <div>
            <h2 id="outreach-title" className="text-heading">
              Community <span className="text-heading-accent">mental health outreach</span>
            </h2>
            <p className="mt-3">Selected workshops, awareness sessions, and screening camps.</p>
          </div>
          <div role="group" aria-label="Slider controls" className="flex gap-2">
            <button type="button" aria-label="Previous card" onClick={() => move(-1)} className={controlClass}>
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button type="button" aria-label="Next card" onClick={() => move(1)} className={controlClass}>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div ref={viewportRef} data-visible={cardsInView} className={`${styles.viewport} mt-8`}>
          <div ref={railRef} className={styles.rail}>
            <OutreachCards />
            <OutreachCards duplicate />
          </div>
        </div>
      </motion.div>
    </section>
  )
}
