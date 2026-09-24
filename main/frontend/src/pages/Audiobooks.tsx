import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  getCategories,
  searchAudiobooks,
} from '@/data/audiobooks'
import { SearchBar } from '@/components/SearchBar'
import { CategoryFilter } from '@/components/CategoryFilter'
import { AudiobookGrid } from '@/components/AudiobookGrid'
import { cn } from '@/utils/cn'

type SortKey = 'title' | 'author' | 'category'

export function Audiobooks() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') ?? '')
  const [sort, setSort] = useState<SortKey>('title')
  const categories = getCategories()
  const activeCategory = searchParams.get('category')

  const results = useMemo(() => {
    let list = searchAudiobooks(query)
    if (activeCategory) {
      list = list.filter(
        (book) => book.category.toLowerCase() === activeCategory.toLowerCase(),
      )
    }
    return [...list].sort((a, b) => {
      if (sort === 'author') return a.author.localeCompare(b.author)
      if (sort === 'category') return a.category.localeCompare(b.category)
      return a.title.localeCompare(b.title)
    })
  }, [query, activeCategory, sort])

  const handleQueryChange = (value: string) => {
    setQuery(value)
    const next = new URLSearchParams(searchParams)
    if (value.trim()) next.set('q', value)
    else next.delete('q')
    setSearchParams(next, { replace: true })
  }

  return (
    <div data-testid="audiobooks-page">
      <div className="relative overflow-hidden border-b border-white/5">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,168,75,0.1),transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold-400">
            Library
          </p>
          <h1
            className="mt-2 font-playfair text-3xl md:text-5xl"
            data-testid="audiobooks-page-heading"
          >
            All audiobooks
          </h1>
          <p className="mt-3 max-w-xl text-sm text-text-muted">
            Chapter-by-chapter listening. Prefer to read instead? Browse{' '}
            <Link
              to="/ebooks"
              className="text-gold-300 underline-offset-2 hover:underline"
            >
              ebooks
            </Link>{' '}
            or dual-format titles in{' '}
            <Link
              to="/mix"
              className="text-gold-300 underline-offset-2 hover:underline"
            >
              Mix
            </Link>
            .
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div
          id="library-filters"
          className="mb-8 scroll-mt-24 space-y-4 rounded-2xl border border-white/5 bg-navy-900/35 p-4 sm:p-5"
        >
          <SearchBar value={query} onChange={handleQueryChange} />
          <CategoryFilter
            categories={categories}
            activeCategory={activeCategory}
            basePath="query"
          />
          <div className="flex flex-wrap items-center gap-2 border-t border-white/5 pt-4">
            <span className="mr-1 text-xs uppercase tracking-wider text-text-muted">
              Sort
            </span>
            {(
              [
                ['title', 'Title'],
                ['author', 'Author'],
                ['category', 'Category'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setSort(key)}
                className={cn(
                  'rounded-full border px-3 py-1 text-xs transition-colors',
                  sort === key
                    ? 'border-gold-400/60 bg-amber-soft text-gold-200'
                    : 'border-white/10 text-text-muted hover:border-gold-400/40 hover:text-gold-200',
                )}
                data-testid={`sort-${key}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <p
          className="mb-5 text-sm text-text-muted"
          data-testid="audiobooks-result-count"
        >
          {results.length} {results.length === 1 ? 'title' : 'titles'}
          {activeCategory ? ` in ${activeCategory}` : ''}
          {query.trim() ? ` matching “${query.trim()}”` : ''}
        </p>

        <AudiobookGrid
          audiobooks={results}
          emptyTestId="no-audiobooks-found-message"
        />
      </div>
    </div>
  )
}
