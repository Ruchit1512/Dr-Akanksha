import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { FooterReveal } from '@/components/motion/footer-reveal'
import { blogPosts } from '@/data/blog-posts'

export function BlogGrid() {
  return (
    <section id="articles" aria-labelledby="articles-title" className="bg-canvas">
      <div className="site-container py-section">
        <FooterReveal className="mx-auto max-w-4xl">
          <h2 id="articles-title" className="text-heading">
            Browse the <span className="text-heading-accent">latest articles</span>
          </h2>
        </FooterReveal>
        <ul className="mx-auto mt-8 grid max-w-4xl gap-6 sm:grid-cols-2">
          {blogPosts.map((post, index) => (
            <li key={post.slug} className={index === 0 ? 'sm:col-span-2' : undefined}>
              <FooterReveal delay={0.1 + index % 2 * 0.12} className="h-full">
                <Link href={`/blog/${post.slug}`} aria-labelledby={`card-${post.slug}`} className="group flex h-full flex-col rounded-panel">
                  <div className={`relative isolate overflow-hidden rounded-panel bg-forest ${index === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
                    <Image
                      src={post.image}
                      alt=""
                      fill
                      sizes={index === 0 ? '(min-width: 64rem) 56rem, 94vw' : '(min-width: 64rem) 28rem, (min-width: 40rem) 46vw, 94vw'}
                      className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105"
                    />
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/5 to-black/60" />
                  </div>
                  <div className="relative -mt-10 mx-3 flex flex-1 flex-col rounded-control border border-beige bg-surface p-4 shadow-sm sm:mx-4 sm:p-5">
                    <span className="w-fit rounded-full bg-beige px-3 py-1 text-xs font-semibold tracking-wide text-heading-accent uppercase">{post.category}</span>
                    <div className="mt-3 flex items-start justify-between gap-3">
                      <h3 id={`card-${post.slug}`} className={index === 0 ? 'text-2xl sm:text-3xl' : 'text-xl'}>{post.title}</h3>
                      <ArrowUpRight size={20} aria-hidden="true" className="mt-1 shrink-0 text-heading-accent motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
                    </div>
                    <p className="mt-2 max-w-prose text-sm">{post.summary}</p>
                  </div>
                </Link>
              </FooterReveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
