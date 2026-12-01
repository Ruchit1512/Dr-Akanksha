import type { Metadata } from 'next'
import { Mail, Phone } from 'lucide-react'
import Image from 'next/image'
import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { FooterReveal } from '@/components/motion/footer-reveal'
import { ContactInquiryForm } from '@/components/sections/contact-inquiry-form'
import { site } from '@/lib/constants/site'

export const metadata: Metadata = {
  title: `Contact | ${site.name}`,
  description: 'Contact information and inquiries for Dr. Akanksha’s psychology practice.',
}

const contactDetails = [
  { label: 'Phone', detail: site.phone, href: site.phoneHref, icon: Phone },
  { label: 'Email', detail: site.email, href: `mailto:${site.email}`, icon: Mail },
]

export default function ContactPage() {
  return (
    <>
      <SiteHeader currentPage="contact" />
      <main id="main-content" tabIndex={-1}>
        <section aria-labelledby="contact-title" className="relative isolate flex min-h-svh items-center bg-forest">
          <Image
            src="/images/trust-conversation.webp"
            alt=""
            fill
            preload
            sizes="100vw"
            className="-z-20 object-cover object-[center_42%]"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-br from-black/80 via-black/65 to-black/80" />

          <div className="site-container grid items-stretch gap-8 pt-32 pb-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.18fr)] lg:gap-12">
            <div className="flex flex-col justify-between gap-8 text-surface">
              <FooterReveal>
                <h1 id="contact-title" className="text-display text-surface">
                  Contact <span className="text-heading-accent-light">information</span>
                </h1>
                <p className="mt-4 max-w-[42ch] text-surface/90">
                  Get in touch with {site.name}’s practice to ask about counselling or arranging a first conversation.
                </p>
              </FooterReveal>
              <FooterReveal delay={0.14}>
                <dl className="grid gap-4 sm:grid-cols-2">
                  {contactDetails.map(({ label, detail, href, icon: Icon }) => (
                    <div key={label} className="grid grid-cols-[auto_1fr] items-center gap-3">
                      <span className="grid size-11 place-items-center rounded-control bg-sage text-forest">
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <div>
                        <dt className="text-sm font-semibold">{label}</dt>
                        <dd className="text-sm break-all text-surface/85">
                          <a href={href} className="underline underline-offset-4 focus-visible:outline-surface">{detail}</a>
                        </dd>
                      </div>
                    </div>
                  ))}
                </dl>
              </FooterReveal>
            </div>

            <FooterReveal delay={0.24} className="rounded-panel border border-beige bg-surface p-gutter shadow-xl">
              <h2 id="contact-form-title" className="text-2xl">
                Send an <span className="text-heading-accent">inquiry</span>
              </h2>
              <p id="contact-form-note" className="mt-2 text-sm">Form preview. Entries and attachments aren’t sent.</p>
              <ContactInquiryForm />
            </FooterReveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
