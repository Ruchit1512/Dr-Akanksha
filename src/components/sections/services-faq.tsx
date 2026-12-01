import { ChevronDown } from 'lucide-react'
import { FooterReveal } from '@/components/motion/footer-reveal'

const questions = [
  {
    question: 'What types of issues do you help clients with?',
    answer: 'Topics you might bring to counselling include stress, worry, relationship concerns, life changes, and emotional wellbeing. You can ask whether the practice can support your specific concerns.',
  },
  {
    question: 'How do I know if counselling is right for me?',
    answer: 'An initial conversation gives you space to ask questions, talk about what you want help with, and decide whether the approach feels like a good fit.',
  },
  {
    question: 'Is everything I share during sessions confidential?',
    answer: 'Ask about confidentiality and its limits before sharing sensitive information. The practitioner can explain how information is handled and when it may need to be shared.',
  },
  {
    question: 'How many sessions will I need?',
    answer: 'The number of sessions varies with your goals and circumstances. You can discuss a starting plan and review it together as you go.',
  },
  {
    question: 'Do you offer online or virtual counselling sessions?',
    answer: 'Ask the practice about current online and in-person availability when arranging an appointment.',
  },
]

export function ServicesFaq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-canvas">
      <div className="site-container grid items-start gap-8 py-section lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14">
        <FooterReveal>
          <p className="mb-3 text-sm font-semibold tracking-[0.16em] text-forest uppercase">FAQ</p>
          <h2 id="faq-title" className="text-heading">
            Common <span className="text-heading-accent">Questions</span>
          </h2>
          <p className="mt-4 max-w-[40ch]">
            If your question isn’t covered here, you can bring it to your first conversation with the practice.
          </p>
        </FooterReveal>
        <div>
          {questions.map(({ question, answer }, index) => (
            <FooterReveal key={question} delay={0.08 + index * 0.08}>
              <details className="group border-b border-beige">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-medium text-forest sm:text-lg [&::-webkit-details-marker]:hidden">
                  {question}
                  <ChevronDown size={20} aria-hidden="true" className="shrink-0 group-open:rotate-180 motion-safe:transition-transform" />
                </summary>
                <p className="max-w-prose pb-5 pr-7">{answer}</p>
              </details>
            </FooterReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
