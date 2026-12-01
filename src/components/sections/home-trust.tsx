'use client'

import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { BadgeCheck, Brain, CircleCheckBig, ClipboardCheck, Compass, HeartHandshake, MessageCircleHeart, ShieldCheck } from 'lucide-react'
import Image from 'next/image'

const principles = [
  { title: 'Listening comes first', description: 'Start with what matters to you, in your own words and at your own pace.', icon: MessageCircleHeart },
  { title: 'Respect for your privacy', description: 'There’s space to ask how confidentiality works before deciding what you’d like to share.', icon: ShieldCheck },
  { title: 'A collaborative approach', description: 'Talk through your questions and consider together what kind of support could be helpful.', icon: HeartHandshake },
  { title: 'Support shaped around you', description: 'Reflect on what you want from counselling and revisit your goals as things change.', icon: Compass },
]

const referenceCards = [
  { title: 'Licensed & Experienced Therapists', description: 'Our certified therapists bring years of experience and deep expertise to every session.', icon: BadgeCheck },
  { title: 'Private & Safe Environment', description: 'Your privacy is our priority — we provide a secure, judgment-free space for healing.', icon: CircleCheckBig },
  { title: 'Evidence-Based Techniques', description: 'We use proven, research-backed therapeutic approaches to ensure effective treatment.', icon: Brain },
  { title: 'Personalized Care Plans', description: 'Each care plan is thoughtfully tailored to your unique needs and goals.', icon: ClipboardCheck },
]

const reveal: Variants = {
  hidden: (x: number) => ({ opacity: 0, x, y: x === 0 ? 16 : 0 }),
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

const sequence: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const motionFallback = 'motion-reduce:opacity-100! motion-reduce:transform-none!'

export function HomeTrust({ layout = 'photo' }: { layout?: 'photo' | 'cards' }) {
  const reduceMotion = useReducedMotion()
  const viewport = { amount: 0.2 } as const
  const cardsOnly = layout === 'cards'

  return (
    <section id="practice-values" aria-labelledby="trust-title" className="overflow-x-clip bg-surface">
      <div className="site-container py-section">
        <motion.div
          custom={0}
          variants={reveal}
          initial={reduceMotion ? false : 'hidden'}
          animate={reduceMotion ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={viewport}
          className={motionFallback}
        >
          <p className="mb-3 text-sm font-semibold tracking-[0.16em] text-forest uppercase">
            {cardsOnly ? 'Why patients trust us' : 'Why choose this practice'}
          </p>
          <h2 id="trust-title" className={`text-heading text-balance ${cardsOnly ? 'max-w-[30ch]' : 'max-w-[24ch]'}`}>
            {cardsOnly
              ? <>Building Health With <span className="text-heading-accent">Care, Experience, And Innovation</span></>
              : <>Counselling that starts with <span className="text-heading-accent">listening</span></>}
          </h2>
          {cardsOnly && (
            <p id="trust-preview-note" className="mt-3 text-sm text-ink">
              Demo copy for design review. Credentials and treatment claims are pending verification.
            </p>
          )}
        </motion.div>

        <div className={cardsOnly ? 'mt-8' : 'mt-8 grid gap-6 md:grid-cols-2 lg:gap-10'}>
          {!cardsOnly && <motion.div
            custom={-24}
            variants={reveal}
            initial={reduceMotion ? false : 'hidden'}
            animate={reduceMotion ? 'visible' : 'hidden'}
            whileInView="visible"
            viewport={viewport}
            className={`relative aspect-[5/4] overflow-hidden rounded-panel bg-beige md:aspect-auto ${motionFallback}`}
          >
            <Image
              src="/images/trust-conversation.webp"
              alt=""
              fill
              sizes="(min-width: 72rem) 33rem, (min-width: 48rem) 45vw, 94vw"
              className="object-cover"
            />
          </motion.div>}

          <motion.ul
            aria-describedby={cardsOnly ? 'trust-preview-note' : undefined}
            variants={sequence}
            initial={reduceMotion ? false : 'hidden'}
            animate={reduceMotion ? 'visible' : 'hidden'}
            whileInView="visible"
            viewport={viewport}
            className={cardsOnly ? 'grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5' : 'grid gap-3'}
          >
            {(cardsOnly ? referenceCards : principles).map(({ title, description, icon: Icon }, index) => (
              <motion.li
                key={title}
                custom={cardsOnly ? 0 : 24}
                variants={reveal}
                className={`rounded-panel border p-4 sm:p-5 ${motionFallback} ${
                  cardsOnly
                    ? 'flex min-h-60 flex-col justify-between gap-8'
                    : 'grid grid-cols-[auto_1fr] items-start gap-3 sm:gap-4'
                } ${
                  index === 0 ? 'border-forest bg-forest text-surface' : 'border-beige bg-canvas text-forest'
                }`}
              >
                <span className={cardsOnly ? 'inline-flex' : 'grid size-10 place-items-center rounded-full bg-sage text-forest'}>
                  <Icon size={cardsOnly ? 28 : 20} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl text-inherit">{title}</h3>
                  <p className="mt-1 text-sm">{description}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
