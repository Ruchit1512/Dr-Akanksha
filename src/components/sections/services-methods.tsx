import { BookOpen, Brain, Eye, Layers, Palette, Wind } from 'lucide-react'
import Image from 'next/image'
import { FooterReveal } from '@/components/motion/footer-reveal'

const methods = [
  { title: 'Cognitive Behavioral Therapy (CBT)', description: 'Helps identify and change negative thought patterns and behaviors to manage anxiety, depression, and everyday stress.', icon: Brain },
  { title: 'Mindfulness-Based Therapy', description: 'Incorporates techniques like meditation and breathing to promote emotional balance, focus, and stress relief.', icon: Wind },
  { title: 'EMDR (Eye Movement Desensitization and Reprocessing)', description: 'A trauma-focused approach that helps process distressing memories and reduce their emotional impact.', icon: Eye },
  { title: 'Integrative Therapy', description: 'A flexible, client-centered method that blends techniques from multiple modalities based on individual needs.', icon: Layers },
  { title: 'Narrative Therapy', description: 'Supports clients in exploring and reshaping their personal stories to foster empowerment and self-understanding.', icon: BookOpen },
  { title: 'Art & Play Therapy (for Children)', description: 'Uses creative expression and play to help children process emotions and experiences in a safe, age-appropriate way.', icon: Palette },
]

export function ServicesMethods() {
  return (
    <section id="methods" aria-labelledby="methods-title" className="relative isolate overflow-hidden bg-forest text-surface">
      <Image src="/images/trust-conversation.webp" alt="" fill sizes="100vw" className="-z-20 object-cover object-center" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/80" />
      <div className="site-container grid gap-8 py-section lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14">
        <FooterReveal>
          <h2 id="methods-title" className="max-w-[20ch] text-heading text-balance text-surface">
            <span className="text-heading-accent-light">Therapeutic Methods</span> We Use
          </h2>
          <p id="methods-preview-note" className="mt-4 max-w-[38ch] text-sm text-surface/85">
            Demo content for design review. Ask the practice which approaches are available.
          </p>
        </FooterReveal>
        <ul aria-describedby="methods-preview-note" className="grid gap-5">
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
