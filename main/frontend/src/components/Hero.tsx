import { BookOpen, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import { audiobooks, getFeaturedAudiobooks } from '@/data/audiobooks'
import { useAudioPlayer } from '@/context/AudioPlayerContext'
import { Button } from '@/components/ui/Button'
import { HeroVisual } from '@/components/HeroVisual'

export function Hero() {
  const { playChapter } = useAudioPlayer()
  const featured = getFeaturedAudiobooks()[0] ?? audiobooks[0]

  const handleStartListening = () => {
    if (!featured?.chapters[0]) return
    playChapter(featured, featured.chapters[0])
  }

  return (
    <section
      className="relative z-10 border-b border-white/5 lg:min-h-[min(85svh,800px)]"
      data-testid="hero-section"
      aria-labelledby="hero-heading"
    >
      <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-start gap-6 px-4 pb-12 pt-6 sm:gap-8 sm:px-6 sm:pb-16 sm:pt-10 lg:min-h-[min(85svh,800px)] lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:px-8 lg:pb-20 lg:pt-12">
        <div className="w-full max-w-xl animate-slide-up rounded-2xl bg-navy-950/35 p-5 backdrop-blur-[2px] sm:bg-transparent sm:p-0 sm:backdrop-blur-0">
          <p
            className="mb-2 font-playfair text-3xl tracking-wide text-gold-300 sm:mb-3 sm:text-5xl lg:text-6xl"
            data-testid="hero-brand"
          >
            Audiobooks{' '}
            <span className="text-gold-300/70">&amp;</span> Ebooks
          </p>
          <h1
            id="hero-heading"
            className="font-playfair text-3xl leading-[1.12] text-text-heading text-balance sm:text-4xl lg:text-[2.85rem]"
            data-testid="hero-heading"
          >
            Literature, worn like sound
          </h1>
          <p
            className="mt-3 max-w-md text-base leading-relaxed text-text-muted sm:mt-4 sm:text-lg"
            data-testid="hero-supporting"
          >
            Press play for the audiobook — or open the ebook and read at your
            own pace. Same classics, two ways in.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
            <Button
              variant="default"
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
            <Link
              to="/ebooks"
              data-testid="hero-ebooks-button"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/15 bg-navy-950/40 px-6 text-base font-medium text-text-heading backdrop-blur-sm transition-all hover:border-gold-400/40 hover:text-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
            >
              <BookOpen className="h-4 w-4 text-gold-300" aria-hidden />
              Browse ebooks
            </Link>
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  )
}
