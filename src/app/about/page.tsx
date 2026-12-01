import type { Metadata } from 'next'
import { PhotoPageHero } from '@/components/layout/photo-page-hero'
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
        <PhotoPageHero titleId="about-page-title" label="About the practice" image="/images/services-counselling.webp">
          A place to <span className="text-heading-accent-light">feel heard</span> and find support
        </PhotoPageHero>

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
