import { Play } from 'lucide-react'
import type { MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import type { Audiobook } from '@/data/audiobooks'
import { useAudioPlayer } from '@/context/AudioPlayerContext'
import { CoverImage } from '@/components/CoverImage'
import { FavoriteButton } from '@/components/FavoriteButton'
import { getEbookForAudiobook } from '@/utils/crossFormat'
import { cn } from '@/utils/cn'

interface AudiobookCardProps {
  audiobook: Audiobook
  className?: string
}

export function AudiobookCard({ audiobook, className }: AudiobookCardProps) {
  const { playChapter, currentAudiobook, isPlaying } = useAudioPlayer()
  const isActive = currentAudiobook?.id === audiobook.id && isPlaying
  const matchingEbook = getEbookForAudiobook(audiobook)
  const href = matchingEbook
    ? `/choose/audio/${audiobook.id}`
    : `/audiobook/${audiobook.id}`

  const handlePlay = (e: MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const first = audiobook.chapters[0]
    if (first) {
      playChapter(audiobook, first)
    }
  }

  return (
    <article
      className={cn('group relative animate-fade-in', className)}
      data-testid={`audiobook-card-${audiobook.id}`}
    >
      <div className="absolute right-2 top-2 z-20">
        <FavoriteButton
          kind="audiobook"
          id={audiobook.id}
          title={audiobook.title}
          size="sm"
        />
      </div>
      <Link
        to={href}
        className="block focus-visible:rounded-xl"
        data-testid={`audiobook-card-${audiobook.id}-link`}
        aria-label={
          matchingEbook
            ? `Choose format for ${audiobook.title}`
            : `View ${audiobook.title} by ${audiobook.author}`
        }
      >
        <div
          className={cn(
            'magic-card',
            isActive && 'magic-card--active',
          )}
        >
          <div className="magic-card-inner ring-1 ring-white/10">
            <CoverImage
              src={audiobook.cover}
              alt={`Cover of ${audiobook.title}`}
              title={audiobook.title}
              className="aspect-[2/3] w-full rounded-none"
              data-testid={`audiobook-card-${audiobook.id}-cover`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/20 to-transparent opacity-90" />
            <div className="absolute inset-x-0 bottom-0 p-3">
              <p className="line-clamp-1 text-[10px] uppercase tracking-[0.14em] text-gold-300/90">
                {matchingEbook ? 'Audio + Ebook' : audiobook.category}
              </p>
            </div>
            <button
              type="button"
              onClick={handlePlay}
              data-testid={`audiobook-card-${audiobook.id}-play-button`}
              aria-label={`Play ${audiobook.title}`}
              className="absolute bottom-3 right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-gold-400 text-navy-950 opacity-100 shadow-glow transition-transform hover:scale-105 focus-visible:opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
            >
              <Play className="h-5 w-5 fill-current" aria-hidden />
            </button>
          </div>
        </div>
        <div className="mt-3 space-y-1 px-0.5">
          <h3
            className="font-playfair text-base leading-snug text-text-heading line-clamp-2 transition-colors group-hover:text-gold-200"
            data-testid={`audiobook-card-${audiobook.id}-title`}
          >
            {audiobook.title}
          </h3>
          <p
            className="text-sm text-text-muted line-clamp-1"
            data-testid={`audiobook-card-${audiobook.id}-author`}
          >
            {audiobook.author}
          </p>
          <p
            className="text-xs text-text-muted/70"
            data-testid={`audiobook-card-${audiobook.id}-category`}
          >
            {audiobook.chapters.length} chapters
          </p>
        </div>
      </Link>
    </article>
  )
}
