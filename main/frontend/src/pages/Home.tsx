import { ContinueListening } from '@/components/ContinueListening'
import { BookShelfShowcase } from '@/components/BookShelfShowcase'
import { ListeningFeatures } from '@/components/ListeningFeatures'
import { DiscoverDial } from '@/components/DiscoverDial'
import { Hero } from '@/components/Hero'
import { HomeVideoBackground } from '@/components/HomeVideoBackground'
import { ListeningJourney } from '@/components/ListeningJourney'

export function Home() {
  return (
    <>
      <HomeVideoBackground />
      <div className="relative z-10" data-testid="home-page">
        <Hero />
        <BookShelfShowcase />
        <DiscoverDial />
        <ListeningFeatures />
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <ContinueListening />
        </div>
        <ListeningJourney />
      </div>
    </>
  )
}
