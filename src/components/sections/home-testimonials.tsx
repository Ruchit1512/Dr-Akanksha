'use client'

import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react'
import { useRef } from 'react'
import styles from './home-testimonials.module.css'

const cards = [
  { name: 'Aanya', quote: 'I was nervous about starting, but I felt comfortable taking the conversation at my own pace.' },
  { name: 'Rohan', quote: 'Having time to talk things through helped me put words to what had been on my mind.' },
  { name: 'Meera', quote: 'I appreciated being listened to and having room to think about what I wanted to do next.' },
  { name: 'Kabir', quote: 'I didn’t know where to begin. Starting with what felt manageable made the first conversation easier.' },
  { name: 'Isha', quote: 'I liked having a quiet space to think out loud without feeling rushed to find an answer.' },
  { name: 'Arjun', quote: 'We talked about what was happening in my day-to-day life and what I wanted to focus on first.' },
  { name: 'Naina', quote: 'I appreciated being able to ask questions and talk about what I hoped to get from counselling.' },
]

const controlClass = 'grid size-11 shrink-0 place-items-center rounded-full border border-forest/25 bg-surface text-forest hover:bg-beige motion-safe:transition-colors'

function TestimonialCards({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul
      aria-label={duplicate ? undefined : 'Demo testimonials'}
      aria-hidden={duplicate || undefined}
      className={`${styles.cards}${duplicate ? ` ${styles.duplicate}` : ''}`}
    >
      {cards.map(({ name, quote }) => (
        <li key={name} className={`${styles.card} flex min-h-56 shrink-0 flex-col rounded-panel border border-forest/15 bg-surface p-gutter`}>
          <span className="mb-6 grid size-11 place-items-center rounded-full bg-sage text-forest">
            <Quote size={22} aria-hidden="true" />
          </span>
          <figure className="flex flex-1 flex-col justify-between gap-5">
            <blockquote className="text-lg">“{quote}”</blockquote>
            <figcaption className="text-sm text-forest">
              <span className="font-semibold">{name}</span>
              <span className="ml-2">· Demo testimonial</span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  )
}

export function HomeTestimonials() {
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
      const time = (animation.currentTime % duration) + direction * duration / cards.length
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
    <section ref={sectionRef} id="testimonials" aria-labelledby="testimonials-title" className="bg-canvas py-section">
      <motion.div
        className={`${styles.content} motion-reduce:transform-none! motion-reduce:opacity-100! focus-within:opacity-100!`}
        initial={reduceMotion ? false : hidden}
        animate={inView || reduceMotion ? visible : hidden}
        transition={{ duration: reduceMotion ? 0 : 0.65, ease: 'easeOut' }}
      >
        <div className="site-container flex flex-wrap items-end justify-between gap-5">
          <div>
            <h2 id="testimonials-title" className="text-heading">
              Counselling <span className="text-heading-accent">testimonials</span>
            </h2>
            <p className="mt-3">Fictional examples for this design preview.</p>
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
            <TestimonialCards />
            <TestimonialCards duplicate />
          </div>
        </div>
      </motion.div>
    </section>
  )
}
