import { Pause, Play } from 'lucide-react'
import { useEffect, useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  getAudiobookById,
  getAudiobooksByCategory,
} from '@/data/audiobooks'
import { useAudioPlayer } from '@/context/AudioPlayerContext'
import { CoverImage } from '@/components/CoverImage'
import { ChapterList } from '@/components/ChapterList'
import { ContinueListening } from '@/components/ContinueListening'
import { AudiobookGrid } from '@/components/AudiobookGrid'
import { FavoriteButton } from '@/components/FavoriteButton'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/EmptyState'
import { getListeningState } from '@/utils/storage'
import { toCoverSrc } from '@/utils/cover'
import { useChapterDurations } from '@/hooks/useChapterDurations'

const DEFAULT_TITLE = 'Audiobooks & Ebooks — Listen and Read'

export function AudiobookDetail() {
  const { id } = useParams<{ id: string }>()
  const audiobook = id ? getAudiobookById(id) : undefined
  const {
    playChapter,
    currentAudiobook,
    currentChapter,
    isPlaying,
    pause,
    resume,
  } = useAudioPlayer()

  useEffect(() => {
    if (!audiobook) {
      document.title = 'Not Found — Audiobooks'
      return () => {
        document.title = DEFAULT_TITLE
      }
    }

    document.title = `${audiobook.title} — Audiobook`
    return () => {
      document.title = DEFAULT_TITLE
    }
  }, [audiobook])

  const related = useMemo(() => {
    if (!audiobook) return []
    return getAudiobooksByCategory(audiobook.category)
      .filter((book) => book.id !== audiobook.id)
      .slice(0, 6)
  }, [audiobook])

  const { totalLabel } = useChapterDurations(audiobook?.chapters ?? [])

  if (!audiobook) {
    return (
      <div
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
        data-testid="audiobook-detail-not-found"
      >
        <EmptyState
          title="Audiobook not found"
          description="This title isn’t in the library. Browse all audiobooks instead."
          data-testid="audiobook-not-found-message"
        />
        <div className="mt-6 text-center">
          <Link
            to="/audiobooks"
            className="text-sm text-gold-300 hover:text-gold-200"
            data-testid="audiobook-not-found-browse-link"
          >
            Browse audiobooks
          </Link>
        </div>
      </div>
    )
  }

  const saved = getListeningState()
  const savedForThis =
    saved?.audiobookId === audiobook.id
      ? audiobook.chapters.find((c) => c.id === saved.chapterId)
      : undefined

  const isThisPlaying =
    currentAudiobook?.id === audiobook.id && isPlaying

  const handlePlay = () => {
    if (isThisPlaying && currentChapter) {
      pause()
      return
    }
    if (
      currentAudiobook?.id === audiobook.id &&
      currentChapter &&
      !isPlaying
    ) {
      resume()
      return
    }
    if (savedForThis && saved) {
      playChapter(audiobook, savedForThis, { startAt: saved.position })
      return
    }
    const first = audiobook.chapters[0]
    if (first) playChapter(audiobook, first)
  }

  return (
    <div data-testid={`audiobook-detail-${audiobook.id}`}>
      <div className="relative overflow-hidden border-b border-white/5">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <img
            src={toCoverSrc(audiobook.cover)}
            alt=""
            className="h-full w-full scale-110 object-cover opacity-25 blur-2xl"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-950/70 via-navy-950/90 to-navy-950" />
        </div>

        <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:flex-row lg:gap-12 lg:px-8 lg:py-14">
          <CoverImage
            src={audiobook.cover}
            alt={`Cover of ${audiobook.title}`}
            title={audiobook.title}
            className={`mx-auto aspect-[2/3] w-full max-w-xs shrink-0 shadow-[0_20px_60px_rgba(0,0,0,0.5)] ring-1 ring-white/10 lg:mx-0 ${
              isThisPlaying ? 'detail-cover--playing' : ''
            }`}
            data-testid={`audiobook-detail-${audiobook.id}-cover`}
          />

          <div className="min-w-0 flex-1 self-center">
            <Link
              to={`/category/${encodeURIComponent(audiobook.category.toLowerCase())}`}
              className="text-xs font-medium uppercase tracking-[0.18em] text-gold-400 hover:text-gold-300"
              data-testid={`audiobook-detail-${audiobook.id}-category`}
            >
              {audiobook.category}
            </Link>
            <h1
              className="mt-3 font-playfair text-3xl leading-tight md:text-4xl lg:text-5xl"
              data-testid={`audiobook-detail-${audiobook.id}-title`}
            >
              {audiobook.title}
            </h1>
            <p
              className="mt-3 text-lg text-text-muted"
              data-testid={`audiobook-detail-${audiobook.id}-author`}
            >
              {audiobook.author}
            </p>
            <p
              className="mt-2 text-sm text-text-muted/80"
              data-testid={`audiobook-detail-${audiobook.id}-duration`}
            >
              {audiobook.chapters.length} chapters
              {totalLabel ? ` · ${totalLabel}` : ''}
            </p>
            <p
              className="mt-6 max-w-2xl leading-relaxed text-text"
              data-testid={`audiobook-detail-${audiobook.id}-description`}
            >
              {audiobook.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                size="lg"
                onClick={handlePlay}
                data-testid={`audiobook-detail-${audiobook.id}-play-button`}
                aria-label={
                  isThisPlaying
                    ? `Pause ${audiobook.title}`
                    : `Play ${audiobook.title}`
                }
              >
                {isThisPlaying ? (
                  <Pause className="h-4 w-4 fill-current" aria-hidden />
                ) : (
                  <Play className="h-4 w-4 fill-current" aria-hidden />
                )}
                {isThisPlaying ? 'Pause' : savedForThis ? 'Continue' : 'Play'}
              </Button>
              <FavoriteButton
                kind="audiobook"
                id={audiobook.id}
                title={audiobook.title}
              />
              <Link
                to="/audiobooks"
                className="inline-flex h-12 items-center rounded-lg border border-white/15 px-5 text-sm text-text-heading transition-colors hover:border-gold-400/50 hover:text-gold-200"
              >
                Back to library
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {savedForThis ? (
          <div className="mb-10">
            <ContinueListening />
          </div>
        ) : null}

        <ChapterList audiobook={audiobook} />

        {related.length > 0 ? (
          <section className="mt-14" aria-labelledby="related-heading">
            <div className="mb-6">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold-400">
                More like this
              </p>
              <h2
                id="related-heading"
                className="mt-2 font-playfair text-2xl md:text-3xl"
              >
                More in {audiobook.category}
              </h2>
            </div>
            <AudiobookGrid audiobooks={related} />
          </section>
        ) : null}
      </div>
    </div>
  )
}
