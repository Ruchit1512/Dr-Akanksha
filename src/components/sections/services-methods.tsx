import { BookOpen, Brain, Eye, Layers, Palette, Wind } from 'lucide-react'
import Image from 'next/image'
import { FooterReveal } from '@/components/motion/footer-reveal'

const methods = [
  { title: 'Psychological assessment', description: 'Clinical experience with assessment, case formulation, and treatment planning in hospital settings.', icon: Brain },
  { title: 'Supportive counselling', description: 'Counselling and psychosocial support in a psychiatry and medical college setting.', icon: Wind },
  { title: 'Clinical observation', description: 'Experience observing psychiatric care, reviewing cases, and assisting with clinical follow-up.', icon: Eye },
  { title: 'Multidisciplinary collaboration', description: 'Contributes to case discussions and coordinated patient care with a mental-health team.', icon: Layers },
  { title: 'Psychoeducation', description: 'Explains mental-health topics in clinical and community settings, including student workshops and awareness sessions.', icon: BookOpen },
  { title: 'Child development exposure', description: 'Internship experience with behavioural, developmental, and learning concerns in a special school and therapy centre.', icon: Palette },
]

export function ServicesMethods() {
  return (
    <section id="methods" aria-labelledby="methods-title" className="relative isolate overflow-hidden bg-forest text-surface">
      <Image src="/images/trust-conversation.webp" alt="" fill sizes="100vw" className="-z-20 object-cover object-center" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/80" />
      <div className="site-container grid gap-8 py-section lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14">
        <FooterReveal>
          <h2 id="methods-title" className="max-w-[20ch] text-heading text-balance text-surface">
            <span className="text-heading-accent-light">Clinical experience</span> and approach
          </h2>
          <p className="mt-4 max-w-[38ch] text-sm text-surface/85">
            Dr. Akanksha’s work spans hospital-based counselling, psychoeducation, and multidisciplinary patient care.
          </p>
        </FooterReveal>
        <ul className="grid gap-5">
          {methods.map(({ title, description, icon: Icon }, index) => (
            <li key={title}>
              <FooterReveal
                delay={0.1 + index * 0.07}
                className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 sm:gap-5"
              >
                <span className="grid size-12 place-items-center rounded-control bg-sage text-forest sm:size-15">
                  <Icon size={24} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl text-surface">{title}</h3>
                  <p className="mt-1 text-sm text-surface/90 sm:text-base">{description}</p>
                </div>
              </FooterReveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
