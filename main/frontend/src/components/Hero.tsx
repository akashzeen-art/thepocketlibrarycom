import { Library, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import { audiobooks, getFeaturedAudiobooks } from '@/data/audiobooks'
import { useAudioPlayer } from '@/context/AudioPlayerContext'
import { Button } from '@/components/ui/Button'

export function Hero() {
  const { playChapter } = useAudioPlayer()
  const featured = getFeaturedAudiobooks()[0] ?? audiobooks[0]

  const handleStartListening = () => {
    if (!featured?.chapters[0]) return
    playChapter(featured, featured.chapters[0])
  }

  return (
    <section
      className="relative z-10 min-h-[min(92svh,860px)] border-b border-white/5"
      data-testid="hero-section"
      aria-labelledby="hero-heading"
    >
      <div className="relative mx-auto flex min-h-[min(92svh,860px)] max-w-7xl items-end px-4 pb-16 pt-28 sm:items-center sm:px-6 sm:pb-20 sm:pt-24 lg:px-8">
        <div className="max-w-xl animate-slide-up rounded-2xl bg-navy-950/35 p-6 backdrop-blur-[2px] sm:bg-transparent sm:p-0 sm:backdrop-blur-0">
          <p
            className="mb-3 font-playfair text-4xl tracking-wide text-gold-300 sm:text-5xl lg:text-6xl"
            data-testid="hero-brand"
          >
            Audiobooks
          </p>
          <h1
            id="hero-heading"
            className="font-playfair text-3xl leading-[1.12] text-text-heading text-balance sm:text-4xl lg:text-[2.85rem]"
            data-testid="hero-heading"
          >
            Literature, worn like sound
          </h1>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/audiobooks"
              data-testid="hero-explore-button"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-gold-400 px-6 text-base font-medium text-navy-950 shadow-glow transition-all hover:bg-gold-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
            >
              <Library className="h-4 w-4" aria-hidden />
              Explore library
            </Link>
            <Button
              variant="outline"
              size="lg"
              onClick={handleStartListening}
              disabled={!featured?.chapters[0]}
              data-testid="hero-start-listening-button"
              aria-label={
                featured
                  ? `Start listening to ${featured.title}`
                  : 'Start listening'
              }
            >
              <Play className="h-4 w-4 fill-current" aria-hidden />
              Start listening
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
