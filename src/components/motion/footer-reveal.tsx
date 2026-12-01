'use client'

import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

export function FooterReveal({ children, className, delay = 0 }: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const reduceMotion = useReducedMotion()
  const hidden = { opacity: 0, y: 20 }
  const visible = { opacity: 1, y: 0 }

  return (
    <motion.div
      className={`focus-within:opacity-100! focus-within:transform-none! motion-reduce:opacity-100! motion-reduce:transform-none! ${className ?? ''}`}
      initial={reduceMotion ? false : hidden}
      animate={reduceMotion ? visible : hidden}
      whileInView={visible}
      viewport={{ amount: 'some' }}
      transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
