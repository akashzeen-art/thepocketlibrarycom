import { Link, useParams } from 'react-router-dom'
import {
  getAudiobooksByCategory,
  getCategories,
} from '@/data/audiobooks'
import { AudiobookGrid } from '@/components/AudiobookGrid'
import { CategoryFilter } from '@/components/CategoryFilter'
import { EmptyState } from '@/components/EmptyState'

export function Category() {
  const { category: categoryParam } = useParams<{ category: string }>()
  const decoded = categoryParam ? decodeURIComponent(categoryParam) : ''
  const categories = getCategories()
  const matched = categories.find(
    (c) => c.toLowerCase() === decoded.toLowerCase(),
  )
  const books = matched ? getAudiobooksByCategory(matched) : []

  if (!matched) {
    return (
      <div
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
        data-testid="category-not-found-page"
      >
        <EmptyState
          title="Category not found"
          description="That category doesn’t exist. Try browsing all titles."
          data-testid="category-not-found-message"
        />
        <div className="mt-6 text-center">
          <Link
            to="/audiobooks"
            className="text-sm text-gold-300 hover:text-gold-200"
            data-testid="category-not-found-browse-link"
          >
            Browse audiobooks
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div data-testid={`category-page-${matched.toLowerCase()}`}>
      <div className="relative overflow-hidden border-b border-white/5">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,168,75,0.1),transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs uppercase tracking-[0.18em] text-gold-400">
            Category
          </p>
          <h1
            className="mt-2 font-playfair text-3xl md:text-5xl"
            data-testid="category-page-heading"
          >
            {matched}
          </h1>
          <p
            className="mt-3 text-text-muted"
            data-testid="category-page-count"
          >
            {books.length} {books.length === 1 ? 'title' : 'titles'}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <CategoryFilter
          categories={categories}
          activeCategory={matched}
          className="mb-8"
        />

        <AudiobookGrid
          audiobooks={books}
          emptyTestId="no-audiobooks-found-message"
        />
      </div>
    </div>
  )
}
