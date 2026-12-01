import { site } from '@/lib/constants/site'

export default function Home() {
  return (
    <main className="site-container py-section">
      <h1 className="max-w-prose text-display">{site.name}</h1>
    </main>
  )
}
