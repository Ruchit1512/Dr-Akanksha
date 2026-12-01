import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PhotoPageHero } from '@/components/layout/photo-page-hero'
import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { FooterReveal } from '@/components/motion/footer-reveal'
import { blogPosts } from '@/data/blog-posts'
import { site } from '@/lib/constants/site'

type ArticlePageProps = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }))
}

async function getPost(params: ArticlePageProps['params']) {
  const { slug } = await params
  const post = blogPosts.find((entry) => entry.slug === slug)
  if (!post) notFound()
  return post
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const post = await getPost(params)
  return { title: `${post.title} | ${site.name}`, description: post.summary }
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const post = await getPost(params)

  return (
    <>
      <SiteHeader currentPage="blog" />
      <main id="main-content" tabIndex={-1}>
        <PhotoPageHero titleId="article-title" label={post.category} image={post.image} compact>
          {post.title}
        </PhotoPageHero>
        <article aria-labelledby="article-title" className="site-container py-section">
          <div className="mx-auto max-w-prose">
            <FooterReveal>
              <Link href="/blog#articles" className="text-sm font-semibold text-heading-accent underline underline-offset-4">Back to articles</Link>
              <p className="mt-5 text-lg">{post.summary}</p>
            </FooterReveal>
            {post.sections.map(({ heading, text }, index) => (
              <FooterReveal key={heading} delay={0.1 + index * 0.1} className="mt-8">
                <h2 className="text-2xl">{heading}</h2>
                <p className="mt-3">{text}</p>
              </FooterReveal>
            ))}
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  )
}
