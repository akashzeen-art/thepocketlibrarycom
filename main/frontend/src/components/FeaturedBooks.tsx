import { Link } from 'react-router-dom'
import type { Audiobook } from '@/data/audiobooks'
import { AudiobookGrid } from '@/components/AudiobookGrid'

interface FeaturedBooksProps {
  audiobooks: Audiobook[]
}

export function FeaturedBooks({ audiobooks }: FeaturedBooksProps) {
  if (audiobooks.length === 0) return null

  return (
    <section
      className="animate-slide-up"
      aria-labelledby="featured-heading"
      data-testid="featured-books-section"
    >
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold-400">
            Spotlight
          </p>
          <h2
            id="featured-heading"
            className="mt-2 font-playfair text-2xl md:text-3xl"
            data-testid="featured-books-heading"
          >
            Featured picks
          </h2>
          <p className="mt-2 text-sm text-text-muted">
            Handpicked stories worth pressing play for.
          </p>
        </div>
        <Link
          to="/audiobooks"
          className="hidden text-sm text-gold-300 hover:text-gold-200 sm:inline"
          data-testid="featured-books-view-all"
        >
          View all
        </Link>
      </div>
      <AudiobookGrid audiobooks={audiobooks} />
    </section>
  )
}
