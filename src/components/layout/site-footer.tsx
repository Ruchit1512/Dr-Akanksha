import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { FooterReveal } from '@/components/motion/footer-reveal'
import { site } from '@/lib/constants/site'

const pageLinks = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

const practiceLinks = [
  { label: 'Practice in numbers', href: '/#statistics-title' },
  { label: 'Testimonials', href: '/#testimonials' },
  { label: 'Back to top', href: '#main-content' },
]

const footerLink = 'underline-offset-4 hover:underline focus-visible:outline-surface'

export function HomeBooking() {
  return (
    <section aria-labelledby="booking-title" className="relative isolate bg-forest">
      <Image
        src="/images/hero-counselling-room.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-[center_55%]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/80" />
      <div className="site-container flex flex-col gap-6 py-section text-surface md:flex-row md:items-center md:justify-between">
        <FooterReveal>
          <h2 id="booking-title" className="max-w-[24ch] text-heading text-balance text-surface">
            Take the <span className="text-heading-accent-light">first step</span> toward support
          </h2>
        </FooterReveal>
        <FooterReveal delay={0.2}>
          <button type="button" disabled className="site-button gap-3 border-sage bg-sage py-1.5 pr-1.5 text-forest">
            Book a consultation
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-surface">
              <ArrowUpRight size={18} aria-hidden="true" />
            </span>
          </button>
          <p className="mt-2 text-sm text-surface/85">Online booking coming soon.</p>
        </FooterReveal>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="bg-[#18241f] text-surface">
      <div className="site-container pt-section pb-8">
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-[1.35fr_0.65fr_0.9fr_1.5fr]">
          <FooterReveal className="col-span-2 lg:col-span-1">
            <Link href="/" className={`font-serif text-3xl ${footerLink}`}>{site.name}</Link>
            <p className="mt-4 max-w-[29ch] text-sm text-surface/85">
              A space to talk through what’s on your mind and explore what support could look like for you.
            </p>
          </FooterReveal>
          <FooterReveal delay={0.12}>
            <nav aria-label="Footer pages">
              <h2 className="text-lg text-surface">Explore</h2>
              <ul className="mt-3 space-y-2 text-sm text-surface/85">
                {pageLinks.map(({ label, href }) => (
                  <li key={href}><Link href={href} className={footerLink}>{label}</Link></li>
                ))}
              </ul>
            </nav>
          </FooterReveal>
          <FooterReveal delay={0.24}>
            <nav aria-label="Footer practice links">
              <h2 className="text-lg text-surface">The practice</h2>
              <ul className="mt-3 space-y-2 text-sm text-surface/85">
                {practiceLinks.map(({ label, href }) => (
                  <li key={href}><Link href={href} className={footerLink}>{label}</Link></li>
                ))}
              </ul>
            </nav>
          </FooterReveal>
          <FooterReveal className="col-span-2 lg:col-span-1" delay={0.36}>
            <h2 className="text-lg text-surface">Practice <span className="text-heading-accent-light">updates</span></h2>
            <div className="mt-3 flex max-w-md flex-wrap items-end gap-3">
              <label className="min-w-35 flex-1 text-sm text-surface/85">
                Email address
                <input
                  type="email"
                  disabled
                  className="mt-1 min-h-11 w-full border-b border-surface/50 bg-transparent px-1 text-surface"
                />
              </label>
              <button type="button" disabled className="site-button border-sage bg-sage text-forest">Subscribe</button>
            </div>
            <p className="mt-3 text-sm text-surface/85">Email signup coming soon.</p>
          </FooterReveal>
        </div>
        <p className="mt-10 border-t border-surface/25 pt-5 text-sm text-surface/85">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
