import Image from 'next/image'
import type { ReactNode } from 'react'

export function PhotoPageHero({ titleId, label, image, children, compact = false }: {
  titleId: string
  label: string
  image: string
  children: ReactNode
  compact?: boolean
}) {
  return (
    <section aria-labelledby={titleId} className={`relative isolate flex items-end bg-forest ${compact ? 'min-h-[max(24rem,62svh)]' : 'min-h-[max(30rem,100svh)]'}`}>
      <Image
        src={image}
        alt=""
        fill
        preload
        sizes="100vw"
        className="-z-20 object-cover object-[38%_center] sm:object-center"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-black/65 via-black/45 to-black/85" />
      <div className="site-container hero-entrance hero-scroll-fade pt-28 pb-14 text-surface sm:pb-20">
        <p className="mb-3 text-sm font-semibold tracking-[0.18em] text-heading-accent-light uppercase [--entrance-delay:600ms]">{label}</p>
        <h1 id={titleId} className="max-w-[24ch] text-display text-balance text-surface [--entrance-delay:1200ms]">
          {children}
        </h1>
      </div>
    </section>
  )
}
