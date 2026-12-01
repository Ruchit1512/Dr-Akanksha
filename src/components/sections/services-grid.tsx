import { Brain, Compass, HeartHandshake, Leaf, MessageCircle, Users } from 'lucide-react'
import Image from 'next/image'
import { FooterReveal } from '@/components/motion/footer-reveal'

const topics = [
  { title: 'Supportive counselling', description: 'Counselling and psychosocial support within a hospital psychiatry setting.', image: '/images/services-counselling.webp', icon: MessageCircle },
  { title: 'Patient and family communication', description: 'Experience communicating with patients and families as part of coordinated care.', image: '/images/services-relationships.webp', icon: Users },
  { title: 'Child and adolescent mental health', description: 'Internship exposure to developmental, behavioural, and learning concerns.', image: '/images/services-transitions.webp', icon: Compass },
  { title: 'Assessment and formulation', description: 'Experience with psychological assessment, clinical observation, and case discussions.', image: '/images/services-stress.webp', icon: Brain },
  { title: 'Psychoeducation', description: 'Mental health education in hospital, student, and community settings.', image: '/images/trust-conversation.webp', icon: HeartHandshake },
  { title: 'Community outreach', description: 'Mental health awareness sessions, screening camps, and outreach in Bhopal.', image: '/images/hero-counselling-room.webp', icon: Leaf },
]

export function ServicesGrid() {
  return (
    <section aria-labelledby="service-grid-title" className="bg-canvas">
      <div className="site-container py-section">
        <FooterReveal className="text-center">
          <p className="mb-3 text-sm font-semibold tracking-[0.16em] text-forest uppercase">Counselling services</p>
          <h2 id="service-grid-title" className="text-heading text-balance">
            Areas of <span className="text-heading-accent">clinical work</span>
          </h2>
          <p className="mt-3">Experience across counselling, hospital care, and community mental health.</p>
        </FooterReveal>
        <ul className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {topics.map(({ title, description, image, icon: Icon }, index) => (
            <li key={title}>
              <FooterReveal className="h-full" delay={0.1 + (index % 3) * 0.13}>
                <article className="group h-full overflow-hidden rounded-panel border border-forest/10 bg-surface shadow-sm motion-safe:transition-shadow hover:shadow-md">
                  <div className="relative aspect-[4/3] overflow-hidden bg-beige">
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="(min-width: 72rem) 22rem, (min-width: 64rem) 31vw, (min-width: 40rem) 47vw, 94vw"
                      className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                    />
                  </div>
                  <div className="relative px-5 pb-6 text-center">
                    <span className="-mt-6 mx-auto grid size-12 place-items-center rounded-control bg-sage text-forest ring-4 ring-surface">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-xl">{title}</h3>
                    <p className="mt-2 text-sm">{description}</p>
                  </div>
                </article>
              </FooterReveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
