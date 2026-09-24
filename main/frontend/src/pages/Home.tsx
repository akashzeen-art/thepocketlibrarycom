import { ContinueListening } from '@/components/ContinueListening'
import { ForYouRecommendations } from '@/components/ForYouRecommendations'
import { BookShelfShowcase } from '@/components/BookShelfShowcase'
import { ListeningFeatures } from '@/components/ListeningFeatures'
import { DiscoverDial } from '@/components/DiscoverDial'
import { Hero } from '@/components/Hero'
import { HomeVideoBackground } from '@/components/HomeVideoBackground'
import { ListeningJourney } from '@/components/ListeningJourney'

export function Home() {
  return (
    <div className="relative" data-testid="home-page">
      <div className="relative isolate">
        <HomeVideoBackground />
        <div className="relative z-10">
          <Hero />
        </div>
      </div>
      <div className="relative z-10 bg-navy-950">
        <BookShelfShowcase />
        <DiscoverDial />
        <ListeningFeatures />
        <div className="mx-auto max-w-7xl space-y-10 px-4 py-8 empty:hidden sm:space-y-14 sm:px-6 sm:py-14 lg:px-8">
          <ContinueListening />
          <ForYouRecommendations />
        </div>
        <ListeningJourney />
      </div>
    </div>
  )
}
