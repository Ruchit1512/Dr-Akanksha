'use client'

import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import { useRef, useState } from 'react'

const previews = [
  {
    category: 'Everyday wellbeing',
    title: 'Making time to check in with yourself',
    summary: 'A reflection on noticing how your days feel and making room for a moment of pause.',
    image: '/images/services-stress.webp',
  },
  {
    category: 'Stress and worry',
    title: 'When everyday worries feel louder',
    summary: 'An introduction to noticing what tends to bring worry into focus.',
    image: '/images/services-transitions.webp',
  },
  {
    category: 'Counselling',
    title: 'What a first counselling conversation can look like',
    summary: 'A look at the questions you can bring and what you might want to talk about first.',
    image: '/images/services-counselling.webp',
  },
  {
    category: 'Relationships',
    title: 'Making space for better conversations',
    summary: 'A reflection on listening, making yourself heard, and staying curious about another person’s point of view.',
    image: '/images/services-relationships.webp',
  },
]

const revealStep: Variants = {
  hidden: { opacity: 0, y: 28, transition: { duration: 0.25 } },
  visible: (step: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: step * 0.3, ease: 'easeOut' },
  }),
  still: { opacity: 1, y: 0, transition: { duration: 0 } },
}

const motionFallback = 'motion-reduce:opacity-100! motion-reduce:transform-none!'

export function HomeJournal() {
  const [order, setOrder] = useState([0, 1, 2, 3])
  const featured = previews[order[0]]
  const featureRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()

  function featurePreview(slot: number) {
    setOrder((previous) => previous.map((item, index) => {
      if (index === 0) return previous[slot]
      if (index === slot) return previous[0]
      return item
    }))
    const feature = featureRef.current
    if (feature && feature.getBoundingClientRect().bottom < 100) {
      feature.scrollIntoView({ block: 'start', behavior: reduceMotion ? 'instant' : 'smooth' })
    }
  }

  return (
    <section id="journal" aria-labelledby="journal-title" className="bg-canvas">
      <motion.div
        className="site-container py-section"
        initial={reduceMotion ? false : 'hidden'}
        animate={reduceMotion ? 'still' : 'hidden'}
        whileInView={reduceMotion ? 'still' : 'visible'}
        viewport={{ amount: 'some' }}
      >
        <motion.div variants={revealStep} custom={0} className={motionFallback}>
          <p className="mb-3 text-sm font-semibold tracking-[0.16em] text-forest uppercase">Our journal</p>
          <h2 id="journal-title" className="text-heading">
            Notes on <span className="text-heading-accent">mental wellbeing</span>
          </h2>
        </motion.div>
        <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,3fr)] lg:gap-5">
          <motion.article
            id="journal-feature"
            ref={featureRef}
            aria-labelledby="journal-feature-title"
            variants={revealStep}
            custom={1}
            className={`relative isolate flex min-h-88 items-end overflow-hidden rounded-panel bg-forest lg:min-h-140 ${motionFallback}`}
          >
            <motion.div
              key={featured.title}
              className="absolute inset-0 -z-10 motion-reduce:opacity-100!"
              initial={reduceMotion ? false : { opacity: 0.5 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.4 }}
            >
              <Image src={featured.image} alt="" fill sizes="(min-width: 72rem) 48rem, (min-width: 64rem) 64vw, 94vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-black/55 to-black/95" />
            </motion.div>
            <div className="p-gutter text-surface" aria-live="polite" aria-atomic="true">
              <p className="text-sm font-semibold tracking-[0.12em] text-heading-accent-light uppercase">{featured.category}</p>
              <h3 id="journal-feature-title" className="mt-2 max-w-[24ch] text-3xl text-balance text-surface lg:text-4xl">{featured.title}</h3>
              <p className="mt-3 max-w-prose text-sm sm:text-base">{featured.summary}</p>
            </div>
          </motion.article>
          <ul aria-label="More journal previews" className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 lg:grid-rows-3">
            {order.slice(1).map((index, slot) => {
              const preview = previews[index]
              return (
                <motion.li
                  key={slot}
                  variants={revealStep}
                  custom={slot + 2}
                  className={`min-w-0 focus-within:opacity-100! focus-within:transform-none! ${motionFallback}`}
                >
                  <button
                    type="button"
                    onClick={() => featurePreview(slot + 1)}
                    aria-controls="journal-feature"
                    className="group relative isolate flex min-h-36 w-full items-end overflow-hidden rounded-panel bg-forest p-4 text-left text-surface lg:h-full"
                  >
                    <Image src={preview.image} alt="" fill sizes="(min-width: 40rem) 30vw, 94vw" className="-z-20 object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
                    <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-black/10 via-black/50 to-black/95" />
                    <span className="flex w-full items-end justify-between gap-2">
                      <span className="font-medium">{preview.title}</span>
                      <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-heading-accent-light" />
                    </span>
                  </button>
                </motion.li>
              )
            })}
          </ul>
        </div>
      </motion.div>
    </section>
  )
}
