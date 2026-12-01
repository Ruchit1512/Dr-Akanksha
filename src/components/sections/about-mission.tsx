import Image from 'next/image'
import { FooterReveal } from '@/components/motion/footer-reveal'

const principles = [
  'Everyone deserves time and space to be heard.',
  'Counselling goals are shaped together.',
  'You can decide what to share and when.',
]

export function AboutMission() {
  return (
    <section id="mission" aria-labelledby="mission-title" className="border-t border-beige bg-surface">
      <div className="site-container grid items-center gap-8 py-section md:grid-cols-2 lg:gap-12">
        <FooterReveal className="relative aspect-[5/4] overflow-hidden rounded-panel bg-beige md:aspect-square">
          <Image
            src="/images/services-relationships.webp"
            alt=""
            fill
            sizes="(min-width: 72rem) 33rem, (min-width: 48rem) 45vw, 94vw"
            className="object-cover"
          />
        </FooterReveal>
        <div>
          <FooterReveal delay={0.12}>
            <p className="mb-3 text-sm font-semibold tracking-[0.16em] text-forest uppercase">Mission &amp; philosophy</p>
            <h2 id="mission-title" className="text-heading text-balance">
              What <span className="text-heading-accent">guides our practice</span>
            </h2>
            <p className="mt-4 max-w-prose">
              Dr. Akanksha’s experience brings together hospital-based counselling, psychoeducation, and community mental health. Reflective listening and cultural sensitivity guide how she works with people and clinical teams.
            </p>
          </FooterReveal>
          <FooterReveal delay={0.22} className="mt-6 border-b border-beige pb-5">
            <h3 className="text-xl">Our mission</h3>
            <p className="mt-2 max-w-prose">
              To offer a thoughtful space where people can talk through difficulties, reflect on their experiences, and explore their next steps.
            </p>
          </FooterReveal>
          <FooterReveal delay={0.32} className="border-b border-beige py-5">
            <h3 className="text-xl">Our philosophy</h3>
            <ul className="mt-2 list-disc space-y-2 pl-5 marker:text-heading-accent">
              {principles.map((principle) => <li key={principle}>{principle}</li>)}
            </ul>
          </FooterReveal>
        </div>
      </div>
    </section>
  )
}
