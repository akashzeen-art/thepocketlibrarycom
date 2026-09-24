import { BookOpen, Headphones } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CoverImage } from '@/components/CoverImage'
import { getAllCrossFormatMatches } from '@/utils/crossFormat'

export function Mix() {
  const matches = getAllCrossFormatMatches()

  return (
    <div data-testid="mix-page">
      <div className="relative overflow-hidden border-b border-white/5">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,168,75,0.1),transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold-400">
            Dual format
          </p>
          <h1
            className="mt-2 font-playfair text-3xl md:text-5xl"
            data-testid="mix-page-heading"
          >
            Mix
          </h1>
          <p className="mt-3 max-w-xl text-sm text-text-muted">
            Titles available as both ebook and audiobook — tap a cover to choose how you want
            to experience the story.
          </p>
          <p className="mt-2 text-xs text-gold-400/80">{matches.length} dual-format titles</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {matches.length === 0 ? (
          <p className="text-sm text-text-muted">No dual-format titles yet.</p>
        ) : (
          <div
            className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
            data-testid="mix-grid"
          >
            {matches.map(({ audiobook, ebook }) => (
              <article
                key={audiobook.id}
                className="group relative animate-fade-in"
                data-testid={`mix-card-${audiobook.id}`}
              >
                <Link
                  to={`/choose/audio/${audiobook.id}?from=mix`}
                  className="block focus-visible:rounded-xl"
                  aria-label={`Choose format for ${audiobook.title}`}
                >
                  <div className="magic-card">
                    <div className="magic-card-inner ring-1 ring-white/10">
                      <CoverImage
                        src={audiobook.cover || ebook.cover || ''}
                        alt={`Cover of ${audiobook.title}`}
                        title={audiobook.title}
                        className="aspect-[2/3] w-full rounded-none"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/20 to-transparent opacity-90" />
                      <div className="absolute inset-x-0 bottom-0 p-3">
                        <p className="line-clamp-1 text-[10px] uppercase tracking-[0.14em] text-gold-300/90">
                          Audio + Ebook
                        </p>
                      </div>
                      <span className="absolute bottom-3 right-3 z-10 flex h-11 items-center gap-1 rounded-full bg-gold-400 px-2.5 text-navy-950 shadow-glow">
                        <Headphones className="h-4 w-4" aria-hidden />
                        <BookOpen className="h-4 w-4" aria-hidden />
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 space-y-1 px-0.5">
                    <h3 className="font-playfair text-base leading-snug text-text-heading line-clamp-2 transition-colors group-hover:text-gold-200">
                      {audiobook.title}
                    </h3>
                    <p className="text-sm text-text-muted line-clamp-1">
                      {audiobook.author}
                    </p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
