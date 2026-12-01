import { Menu } from 'lucide-react'
import Link from 'next/link'
import { site } from '@/lib/constants/site'

type CurrentPage = 'home' | 'about' | 'services' | 'blog' | 'contact'

function NavigationLinks({ currentPage }: { currentPage: CurrentPage }) {
  return (
    <ul className="flex flex-col gap-4 text-sm font-medium lg:flex-row lg:items-center lg:gap-6">
      <li>
        <Link href="/" aria-current={currentPage === 'home' ? 'page' : undefined} className="block underline-offset-4 hover:underline aria-[current=page]:underline lg:focus-visible:outline-surface">
          Home
        </Link>
      </li>
      <li>
        <Link href="/about" aria-current={currentPage === 'about' ? 'page' : undefined} className="block underline-offset-4 hover:underline aria-[current=page]:underline lg:focus-visible:outline-surface">
          About
        </Link>
      </li>
      <li>
        <Link href="/services" aria-current={currentPage === 'services' ? 'page' : undefined} className="block underline-offset-4 hover:underline aria-[current=page]:underline lg:focus-visible:outline-surface">
          Services
        </Link>
      </li>
      <li>
        <Link href="/blog" aria-current={currentPage === 'blog' ? 'page' : undefined} className="block underline-offset-4 hover:underline aria-[current=page]:underline lg:focus-visible:outline-surface">
          Blog
        </Link>
      </li>
      <li>
        <Link href="/contact" aria-current={currentPage === 'contact' ? 'page' : undefined} className="block underline-offset-4 hover:underline aria-[current=page]:underline lg:focus-visible:outline-surface">
          Contact
        </Link>
      </li>
    </ul>
  )
}

export function SiteHeader({ currentPage = 'home' }: { currentPage?: CurrentPage }) {
  return (
    <header className="header-scroll-fade absolute inset-x-0 top-0 z-20 text-surface">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10 focus:rounded-control focus:bg-surface focus:px-4 focus:py-2 focus:text-forest"
      >
        Skip to content
      </a>
      <div className="site-container header-entrance flex min-h-20 items-center justify-between gap-5">
        <Link href="/" className="font-serif text-2xl focus-visible:outline-surface">
          {site.name}
        </Link>
        <nav aria-label="Main navigation" className="hidden lg:block">
          <NavigationLinks currentPage={currentPage} />
        </nav>
        <details className="relative lg:hidden">
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-control border border-surface/70 px-3 text-sm font-medium focus-visible:outline-surface [&::-webkit-details-marker]:hidden">
            <Menu aria-hidden="true" size={18} />
            Menu
          </summary>
          <nav
            aria-label="Main navigation"
            className="absolute right-0 z-10 mt-2 w-60 rounded-panel border border-beige bg-surface p-5 text-forest shadow-sm"
          >
            <NavigationLinks currentPage={currentPage} />
          </nav>
        </details>
      </div>
    </header>
  )
}
