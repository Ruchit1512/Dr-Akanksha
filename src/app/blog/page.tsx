import type { Metadata } from 'next'
import { PhotoPageHero } from '@/components/layout/photo-page-hero'
import { HomeBooking, SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { BlogGrid } from '@/components/sections/blog-grid'
import { site } from '@/lib/constants/site'

export const metadata: Metadata = {
  title: `Blog | ${site.name}`,
  description: 'Explore reflections on counselling, relationships, and everyday wellbeing from Dr. Akanksha’s practice.',
}

export default function BlogPage() {
  return (
    <>
      <SiteHeader currentPage="blog" />
      <main id="main-content" tabIndex={-1}>
        <PhotoPageHero titleId="blog-page-title" label="Blog and articles" image="/images/blog.avif">
          Reflections on <span className="text-heading-accent-light">counselling and mental wellbeing</span>
        </PhotoPageHero>
        <BlogGrid />
        <HomeBooking />
      </main>
      <SiteFooter />
    </>
  )
}
