import { SiteHeader } from '@/components/layout/site-header'
import { HomeAbout } from '@/components/sections/home-about'
import { HomeHero } from '@/components/sections/home-hero'
import { PracticeHighlights } from '@/components/sections/practice-highlights'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <HomeHero />
        <PracticeHighlights />
        <HomeAbout />
      </main>
    </>
  )
}
