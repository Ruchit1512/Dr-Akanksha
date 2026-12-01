import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { site } from '@/lib/constants/site'
import { HeroBackgroundVideo } from './hero-background-video'

const poster = '/images/hero-counselling-room.webp'

export function HomeHero() {
  const videoSource = process.env.HERO_VIDEO_URL?.trim() || '/videos/hero-background.mp4'

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[max(36rem,100svh)] items-end bg-forest"
    >
      <Image src={poster} alt="" fill preload sizes="100vw" className="object-cover" />
      <HeroBackgroundVideo src={videoSource} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/65 via-black/60 to-black/85" />
      <div className="site-container hero-entrance hero-scroll-fade relative pt-32 pb-28 text-center text-surface md:pb-40">
        <p className="mb-3 text-sm font-semibold tracking-[0.18em] text-sage uppercase [--entrance-delay:600ms]">Clinical counselling in Bhopal</p>
        <h1 id="hero-title" className="mx-auto max-w-[24ch] text-display text-balance text-surface [--entrance-delay:1200ms]">
          <span className="text-heading-accent-light">A space to talk,</span> reflect, and find support.
        </h1>
        <p className="mx-auto mt-5 max-w-prose text-base [--entrance-delay:1800ms] sm:text-lg">
          {site.fullName} is a Clinical Counsellor, Psychologist, and Cognitive Science PhD Scholar.
        </p>
        <div className="mt-7 flex justify-center [--entrance-delay:2400ms]">
          <Link
            href="/contact"
            className="site-button group gap-3 border-sage bg-sage py-1.5 pr-1.5 text-forest hover:border-beige hover:bg-beige focus-visible:border-beige focus-visible:bg-beige motion-safe:transition-[background-color,border-color,translate] motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 motion-safe:focus-visible:-translate-y-0.5"
          >
            Ask about a consultation
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-surface">
              <ArrowUpRight
                aria-hidden="true"
                size={19}
                className="motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-focus-visible:translate-x-0.5 motion-safe:group-focus-visible:-translate-y-0.5"
              />
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}
