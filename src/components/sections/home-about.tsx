'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { site } from '@/lib/constants/site'
import { AboutVideo } from './about-video'

export function HomeAbout() {
  const reduceMotion = useReducedMotion()
  const viewport = { amount: 0.2 } as const
  const visible = { opacity: 1, x: 0 }
  const hiddenLeft = { opacity: 0, x: -24 }
  const hiddenRight = { opacity: 0, x: 24 }

  return (
    <section id="about" aria-labelledby="about-title" className="site-container overflow-x-clip py-section">
      <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-16">
        <motion.div
          initial={reduceMotion ? false : hiddenLeft}
          animate={reduceMotion ? visible : hiddenLeft}
          whileInView={visible}
          viewport={viewport}
          transition={{ duration: reduceMotion ? 0 : 0.7, ease: 'easeOut' }}
          className="relative isolate pb-5 pl-5 focus-within:transform-none! focus-within:opacity-100! motion-reduce:transform-none! motion-reduce:opacity-100! sm:pb-8 sm:pl-8"
        >
          <div aria-hidden="true" className="absolute inset-y-1/3 bottom-0 left-0 -z-10 w-4/5 rounded-panel bg-sage" />
          <AboutVideo />
        </motion.div>
        <motion.div
          initial={reduceMotion ? false : hiddenRight}
          animate={reduceMotion ? visible : hiddenRight}
          whileInView={visible}
          viewport={viewport}
          transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : 0.15, ease: 'easeOut' }}
          className="max-w-prose motion-reduce:transform-none! motion-reduce:opacity-100!"
        >
          <p className="mb-3 text-sm font-semibold tracking-[0.16em] text-forest uppercase">About {site.name}</p>
          <h2 id="about-title" className="max-w-[20ch] text-heading text-balance">
            <span className="text-heading-accent">A listening ear</span> and space to reflect
          </h2>
          <p className="mt-5 text-lg">
            Counselling offers time to talk through what you’re experiencing and reflect on how it affects your everyday life.
          </p>
          <p className="mt-4">
            The approach starts with listening. Together, you can make sense of what feels difficult and explore what support might be helpful, at a pace that feels right for you.
          </p>
          <Link href="/about" className="site-button site-button-secondary mt-6 gap-3">
            More about the practice
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
