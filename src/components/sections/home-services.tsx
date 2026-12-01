'use client'

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { Brain, Compass, HeartHandshake, Users } from 'lucide-react'
import Image from 'next/image'
import { useRef } from 'react'
import styles from './home-services.module.css'

const supportTopics = [
  {
    title: 'Individual counselling',
    description: 'Space to talk through what’s on your mind and reflect on patterns in everyday life.',
    icon: Brain,
    image: '/images/services-counselling.webp',
  },
  {
    title: 'Relationships',
    description: 'Explore communication, boundaries, and what you need from the relationships in your life.',
    icon: Users,
    image: '/images/services-relationships.webp',
  },
  {
    title: 'Stress and worry',
    description: 'Make sense of what feels overwhelming and consider ways to respond to everyday pressures.',
    icon: HeartHandshake,
    image: '/images/services-stress.webp',
  },
  {
    title: 'Life transitions',
    description: 'Reflect on change and consider what might help you take your next step.',
    icon: Compass,
    image: '/images/services-transitions.webp',
  },
]

function SupportCard({ topic, index, progress }: {
  topic: (typeof supportTopics)[number]
  index: number
  progress: MotionValue<number>
}) {
  const start = index / supportTopics.length - 0.1
  const y = useTransform(progress, (position) => {
    const progressThroughCard = Math.min(1, Math.max(0, (position - start) / 0.19))
    return `${102 * (1 - progressThroughCard)}%`
  })
  const Icon = topic.icon

  return (
    <motion.li
      style={index > 0 ? { y } : undefined}
      className={`${styles.card} relative grid overflow-hidden rounded-panel border border-forest/10 bg-canvas`}
    >
      <div className={`${styles.photo} relative aspect-[3/2] bg-beige`}>
        <Image
          src={topic.image}
          alt=""
          fill
          sizes="(min-width: 72rem) 55rem, (min-width: 64rem) 80vw, 95vw"
          className="object-cover"
        />
      </div>
      <div className={`${styles.panel} relative flex flex-col justify-between gap-6 bg-surface p-gutter`}>
        <span className="grid size-14 shrink-0 place-items-center rounded-full bg-sage text-forest">
          <Icon size={26} aria-hidden="true" />
        </span>
        <div>
          <h3 className="font-serif text-2xl text-forest lg:text-3xl">{topic.title}</h3>
          <p className="mt-3 max-w-prose">{topic.description}</p>
        </div>
      </div>
    </motion.li>
  )
}

export function HomeServices() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  return (
    <section ref={sectionRef} id="services" aria-labelledby="services-title" className={`${styles.section} bg-surface`}>
      <div className={`${styles.stage} site-container`}>
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          animate={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 'some' }}
          transition={{ duration: reduceMotion ? 0 : 0.75, ease: 'easeOut' }}
          className="motion-reduce:transform-none! motion-reduce:opacity-100!"
        >
          <p className="mb-3 text-sm font-semibold tracking-[0.16em] text-forest uppercase">Counselling services</p>
          <h2 id="services-title" className="text-heading text-balance">
            <span className="text-heading-accent">Support</span> through life’s changes
          </h2>
          <p className="mt-2 text-sm">Topics you might wish to explore in counselling.</p>
          <ol className={`${styles.cards} mt-6 md:mt-8`}>
            {supportTopics.map((topic, index) => (
              <SupportCard key={topic.title} topic={topic} index={index} progress={scrollYProgress} />
            ))}
          </ol>
        </motion.div>
      </div>
    </section>
  )
}
