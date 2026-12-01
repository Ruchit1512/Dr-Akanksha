import type { Metadata } from 'next'
import Image from 'next/image'
import { HomeBooking, SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { AboutMission } from '@/components/sections/about-mission'
import { DoctorProfile } from '@/components/sections/doctor-profile'
import { HomeTrust } from '@/components/sections/home-trust'
import { PracticeHighlights } from '@/components/sections/practice-highlights'
import { site } from '@/lib/constants/site'

export const metadata: Metadata = {
  title: `About | ${site.name}`,
  description: 'Get to know Dr. Akanksha’s psychology practice and its approach to counselling.',
}

export default function AboutPage() {
  return (
    <>
      <SiteHeader currentPage="about" />
      <main id="main-content" tabIndex={-1}>
        <section aria-labelledby="about-page-title" className="relative isolate flex min-h-[max(30rem,100svh)] items-end bg-forest">
          <Image
            src="/images/services-counselling.webp"
            alt=""
            fill
            preload
            sizes="100vw"
            className="-z-20 object-cover object-[38%_center] sm:object-center"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-black/65 via-black/45 to-black/85" />
          <div className="site-container hero-entrance hero-scroll-fade pt-28 pb-14 text-surface sm:pb-20">
            <p className="mb-3 text-sm font-semibold tracking-[0.18em] text-heading-accent-light uppercase [--entrance-delay:600ms]">About the practice</p>
            <h1 id="about-page-title" className="max-w-[24ch] text-display text-balance text-surface [--entrance-delay:1200ms]">
              A place to <span className="text-heading-accent-light">feel heard</span> and find support
            </h1>
          </div>
        </section>

        <DoctorProfile />
        <PracticeHighlights layout="strip" />
        <AboutMission />
        <HomeTrust layout="cards" />
        <HomeBooking />
      </main>
      <SiteFooter />
    </>
  )
}
