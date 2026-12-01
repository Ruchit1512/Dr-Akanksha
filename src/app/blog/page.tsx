import type { Metadata } from 'next'
import { PhotoPageHero } from '@/components/layout/photo-page-hero'
import { HomeBooking, SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { FooterReveal } from '@/components/motion/footer-reveal'
import { BlogGrid } from '@/components/sections/blog-grid'
import { research } from '@/data/practice'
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
        <section aria-labelledby="blog-research-title" className="bg-surface">
          <div className="site-container py-section">
            <FooterReveal>
              <h2 id="blog-research-title" className="text-heading">Research <span className="text-heading-accent">in progress</span></h2>
              <p className="mt-3 max-w-prose">Dr. Akanksha is pursuing part-time doctoral research in Cognitive Science at MANIT Bhopal.</p>
            </FooterReveal>
            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {research.map(({ title, detail }, index) => (
                <li key={title}>
                  <FooterReveal delay={0.12 + index * 0.12} className="h-full rounded-panel border border-beige bg-canvas p-gutter">
                    <h3 className="text-xl">{title}</h3>
                    <p className="mt-2">{detail}</p>
                  </FooterReveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <HomeBooking />
      </main>
      <SiteFooter />
    </>
  )
}
