import { BookOpen, BriefcaseBusiness, Camera } from 'lucide-react'
import { FooterReveal } from '@/components/motion/footer-reveal'
import { site } from '@/lib/constants/site'

const education = [
  { title: 'Doctoral study in psychology', detail: 'Example qualification · Institution and year to confirm' },
  { title: 'Postgraduate study in counselling psychology', detail: 'Example qualification · Institution and year to confirm' },
]

const experience = [
  { title: 'Individual counselling', detail: 'Example role · Practice setting and dates to confirm' },
  { title: 'Mental wellbeing workshops', detail: 'Example experience · Organisation and dates to confirm' },
]

const focusAreas = ['Stress and worry', 'Life transitions', 'Relationships', 'Emotional wellbeing']

function ProfileTimeline({ entries }: { entries: { title: string; detail: string }[] }) {
  return (
    <ul className="mt-5 space-y-4 border-l border-sage">
      {entries.map(({ title, detail }) => (
        <li key={title} className="relative pl-4 before:absolute before:top-2 before:-left-1 before:size-2 before:rounded-full before:bg-forest">
          <p className="font-semibold text-forest">{title}</p>
          <p className="mt-1 text-sm text-ink">{detail}</p>
        </li>
      ))}
    </ul>
  )
}

export function DoctorProfile() {
  return (
    <section id="profile" aria-labelledby="about-introduction-title" className="bg-canvas">
      <div className="site-container py-section">
        <FooterReveal>
          <p className="mb-3 text-sm font-semibold tracking-[0.16em] text-forest uppercase">Demo practitioner profile</p>
          <h2 id="about-introduction-title" className="text-heading">
            Meet <span className="text-heading-accent">{site.name}</span>
          </h2>
        </FooterReveal>
        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-start lg:gap-10">
          <FooterReveal delay={0.12}>
            <div className="overflow-hidden rounded-panel border border-forest/10 bg-surface">
              <div className="grid aspect-[4/3] place-items-center bg-gradient-to-br from-beige via-sage to-forest/55 lg:aspect-[5/6]">
                <div className="grid justify-items-center gap-4 text-forest">
                  <span aria-hidden="true" className="grid size-24 place-items-center rounded-full border border-forest/25 bg-surface/70 font-serif text-4xl">DA</span>
                  <p className="flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-sm">
                    <Camera size={16} aria-hidden="true" />
                    Portrait placeholder
                  </p>
                </div>
              </div>
              <div className="p-gutter">
                <p className="font-serif text-2xl text-forest">{site.name}</p>
                <p className="mt-1 text-sm">Psychology &amp; counselling</p>
              </div>
            </div>
          </FooterReveal>
          <div className="grid gap-4">
            <FooterReveal delay={0.22} className="rounded-panel border border-beige bg-surface p-gutter">
              <h3 className="text-2xl">About the practitioner</h3>
              <p className="mt-3 max-w-prose">
                This sample bio introduces a counselling approach centred on listening, curiosity, and working together. A first conversation makes space to ask questions, talk about what brought you here, and explore what support could look like.
              </p>
            </FooterReveal>
            <div className="grid gap-4 sm:grid-cols-2">
              <FooterReveal delay={0.32} className="rounded-panel border border-beige bg-surface p-5">
                <h3 className="flex items-center gap-3 text-2xl">
                  <BookOpen size={21} aria-hidden="true" />
                  Education
                </h3>
                <ProfileTimeline entries={education} />
              </FooterReveal>
              <FooterReveal delay={0.42} className="rounded-panel border border-beige bg-surface p-5">
                <h3 className="flex items-center gap-3 text-2xl">
                  <BriefcaseBusiness size={21} aria-hidden="true" />
                  Experience
                </h3>
                <ProfileTimeline entries={experience} />
              </FooterReveal>
            </div>
            <FooterReveal delay={0.5} className="rounded-panel border border-beige bg-surface p-gutter">
              <h3 className="text-2xl">Example areas of focus</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {focusAreas.map((area) => (
                  <li key={area} className="rounded-full bg-beige px-3 py-1 text-sm text-forest">{area}</li>
                ))}
              </ul>
            </FooterReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
