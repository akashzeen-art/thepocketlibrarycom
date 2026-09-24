import { useMemo, useState } from 'react'
import { ebooks } from '@/data/ebooks'
import { EbookCard } from '@/components/EbookCard'
import { SearchBar } from '@/components/SearchBar'

export function Ebooks() {
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return ebooks
    return ebooks.filter(
      (book) =>
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q),
    )
  }, [query])

  const missingCoverCount = ebooks.filter((b) => !b.cover).length

  return (
    <div data-testid="ebooks-page">
      <div className="relative overflow-hidden border-b border-white/5">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,168,75,0.1),transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold-400">
            Library
          </p>
          <h1
            className="mt-2 font-playfair text-3xl md:text-5xl"
            data-testid="ebooks-page-heading"
          >
            Ebooks
          </h1>
          <p className="mt-3 max-w-xl text-sm text-text-muted">
            {ebooks.length} PDF titles — tap a cover to read in the full-screen
            viewer. Many classics also have an audiobook in Mix.
            {missingCoverCount > 0
              ? ` ${missingCoverCount} title${missingCoverCount === 1 ? '' : 's'} still need a thumbnail.`
              : null}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-md">
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder="Search ebooks…"
          />
        </div>

        {results.length === 0 ? (
          <p className="text-sm text-text-muted">No ebooks match “{query}”.</p>
        ) : (
          <div
            className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
            data-testid="ebooks-grid"
          >
            {results.map((ebook) => (
              <EbookCard key={ebook.id} ebook={ebook} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
