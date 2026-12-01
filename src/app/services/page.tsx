import type { Metadata } from 'next'
import { PhotoPageHero } from '@/components/layout/photo-page-hero'
import { HomeBooking, SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { HomeTrust } from '@/components/sections/home-trust'
import { ServicesFaq } from '@/components/sections/services-faq'
import { ServicesGrid } from '@/components/sections/services-grid'
import { ServicesMethods } from '@/components/sections/services-methods'
import { site } from '@/lib/constants/site'

export const metadata: Metadata = {
  title: `Services | ${site.name}`,
  description: 'Explore topics for counselling at Dr. Akanksha’s psychology practice.',
}

export default function ServicesPage() {
  return (
    <>
      <SiteHeader currentPage="services" />
      <main id="main-content" tabIndex={-1}>
        <PhotoPageHero titleId="services-page-title" label="Our services" image="/images/services-relationships.webp">
          Counselling for <span className="text-heading-accent-light">what matters to you</span>
        </PhotoPageHero>
        <ServicesGrid />
        <HomeTrust layout="cards" />
        <ServicesMethods />
        <ServicesFaq />
        <HomeBooking />
      </main>
      <SiteFooter />
    </>
  )
}
