import { SiteHeader } from '@/components/layout/site-header'
import { HomeBooking, SiteFooter } from '@/components/layout/site-footer'
import { HomeAbout } from '@/components/sections/home-about'
import { HomeHero } from '@/components/sections/home-hero'
import { HomeJournal } from '@/components/sections/home-journal'
import { HomeServices } from '@/components/sections/home-services'
import { HomeTestimonials } from '@/components/sections/home-testimonials'
import { HomeTrust } from '@/components/sections/home-trust'
import { PracticeHighlights } from '@/components/sections/practice-highlights'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <HomeHero />
        <PracticeHighlights />
        <HomeAbout />
        <HomeServices />
        <HomeTestimonials />
        <HomeTrust />
        <HomeJournal />
        <HomeBooking />
      </main>
      <SiteFooter />
    </>
  )
}
