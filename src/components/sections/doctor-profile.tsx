import { BookOpen, BriefcaseBusiness } from 'lucide-react'
import Image from 'next/image'
import { FooterReveal } from '@/components/motion/footer-reveal'
import { research } from '@/data/practice'
import { site } from '@/lib/constants/site'

const education = [
  { title: 'PhD in Cognitive Science, part-time and ongoing', detail: 'Humanities Department, MANIT Bhopal · Since 2026' },
  { title: 'Post Graduate Diploma in Rehabilitation Psychology', detail: 'S. S. College, Bhopal · Academic requirements completed in 2026' },
  { title: 'M.A. Psychology', detail: 'Sarojini Naidu Govt. Girls P.G. College, Bhopal · 2025' },
  { title: 'Bachelor of Dental Surgery', detail: 'Devi Ahilya Vishwavidyalaya, Indore · 2012' },
]

const experience = [
  { title: 'Clinical Counsellor', detail: 'Department of Psychiatry, RKMCH, Bhopal · November 2025–present' },
  { title: 'Clinical Psychology Intern', detail: 'JP Hospital, Bhopal · February–May 2025' },
  { title: 'Psychology Intern', detail: 'Takshashila Child Development Centre · December 2025. Apollo SAGE Hospital · April 2025.' },
  { title: 'Dentist', detail: 'Private clinical practice · 2013–2016' },
]

const focusAreas = ['Counselling and psychoeducation', 'Psychological assessment and observation', 'Child and adolescent mental health', 'Multidisciplinary care', 'Community mental health', 'Research and psychometrics']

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
          <p className="mb-3 text-sm font-semibold tracking-[0.16em] text-forest uppercase">Practitioner profile</p>
          <h2 id="about-introduction-title" className="text-heading">
            Meet <span className="text-heading-accent">{site.fullName}</span>
          </h2>
        </FooterReveal>
        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-start lg:gap-10">
          <FooterReveal delay={0.12}>
            <div className="overflow-hidden rounded-panel border border-forest/10 bg-surface">
              <div className="relative aspect-[4/5] bg-beige">
                <Image src="/images/akanksha-chaurasia-profile-uhd.webp" alt={site.fullName} fill sizes="(min-width: 72rem) 26rem, (min-width: 64rem) 37vw, 93vw" className="object-cover" />
              </div>
              <div className="p-gutter">
                <p className="font-serif text-2xl text-forest">{site.fullName}</p>
                <p className="mt-1 text-sm">{site.role}</p>
                <p className="mt-3 text-sm">Hindi (native), English (professional), French (A1)</p>
              </div>
            </div>
          </FooterReveal>
          <div className="grid gap-4">
            <FooterReveal delay={0.22} className="rounded-panel border border-beige bg-surface p-gutter">
              <h3 className="text-2xl">About the practitioner</h3>
              <p className="mt-3 max-w-prose">
                Dr. Akanksha Chaurasia is a Clinical Counsellor in the Department of Psychiatry at RKMCH, Bhopal. She brings a background in dentistry and a master’s in psychology to hospital-based counselling, psychoeducation, assessment, and collaborative patient care.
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
              <h3 className="text-2xl">Areas of focus</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {focusAreas.map((area) => (
                  <li key={area} className="rounded-full bg-beige px-3 py-1 text-sm text-forest">{area}</li>
                ))}
              </ul>
            </FooterReveal>
            <FooterReveal delay={0.15} className="rounded-panel border border-beige bg-surface p-gutter">
              <h3 className="text-2xl">Research and training</h3>
              <ProfileTimeline entries={research} />
              <p className="mt-4 text-sm">Presented on Indian knowledge traditions and developmental psychology at MANIT Bhopal in September 2026. Training includes a Rorschach Test Workshop, a 2025 mid-term CME conference, and a seminar on psychosomatic disorders.</p>
              <p className="mt-3 text-sm">Holds an RCI pre-CRR number.</p>
              <p className="mt-3 text-sm">Professional strengths include empathetic communication, cultural sensitivity, reflective listening, and team collaboration. Outside work, she enjoys poetry, singing, and music.</p>
            </FooterReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
