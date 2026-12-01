import { SiteHeader } from '@/components/layout/site-header'
import { HomeHero } from '@/components/sections/home-hero'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <HomeHero />
      </main>
    </>
  )
}
