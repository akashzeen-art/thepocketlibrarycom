import { Headphones, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  getAudiobookById,
} from '@/data/audiobooks'
import { useAudioPlayer } from '@/context/AudioPlayerContext'
import { CoverImage } from '@/components/CoverImage'
import { Button } from '@/components/ui/Button'
import { getListeningState } from '@/utils/storage'
import { formatTime } from '@/utils/format'

export function ContinueListening() {
  const saved = getListeningState()
  const {
    playChapter,
    setPlaybackRate,
    currentAudiobook,
    currentChapter,
    isPlaying,
  } = useAudioPlayer()

  if (!saved) return null

  const audiobook = getAudiobookById(saved.audiobookId)
  if (!audiobook) return null

  const chapter = audiobook.chapters.find((c) => c.id === saved.chapterId)
  if (!chapter) return null

  const isActive =
    currentAudiobook?.id === audiobook.id &&
    currentChapter?.id === chapter.id &&
    isPlaying

  const handleContinue = () => {
    if (saved.playbackRate) {
      setPlaybackRate(saved.playbackRate)
    }
    playChapter(audiobook, chapter, {
      startAt: saved.position,
      autoplay: true,
    })
  }

  return (
    <section
      className="animate-slide-up"
      aria-labelledby="continue-listening-heading"
      data-testid="continue-listening-section"
    >
      <div className="mb-4 flex items-center gap-2">
        <Headphones className="h-5 w-5 text-gold-400" aria-hidden />
        <h2
          id="continue-listening-heading"
          className="font-playfair text-2xl md:text-3xl"
          data-testid="continue-listening-heading"
        >
          Continue Listening
        </h2>
      </div>

      <div className="glass flex flex-col gap-4 rounded-xl p-4 sm:flex-row sm:items-center sm:p-5">
        <Link
          to={`/audiobook/${audiobook.id}`}
          className="shrink-0"
          data-testid="continue-listening-cover-link"
        >
          <CoverImage
            src={audiobook.cover}
            alt={`Cover of ${audiobook.title}`}
            title={audiobook.title}
            className="h-24 w-16 shadow-glass sm:h-28 sm:w-20"
            data-testid="continue-listening-cover"
          />
        </Link>

        <div className="min-w-0 flex-1">
          <Link
            to={`/audiobook/${audiobook.id}`}
            className="font-playfair text-lg text-text-heading hover:text-gold-200"
            data-testid="continue-listening-title"
          >
            {audiobook.title}
          </Link>
          <p
            className="mt-0.5 text-sm text-text-muted"
            data-testid="continue-listening-chapter"
          >
            {chapter.title}
            {saved.position > 0
              ? ` · ${formatTime(saved.position)}`
              : ''}
          </p>
          <p className="mt-1 text-xs text-text-muted/80">{audiobook.author}</p>
        </div>

        <Button
          onClick={handleContinue}
          data-testid="continue-listening-button"
          aria-label={
            isActive
              ? `Currently playing ${audiobook.title}`
              : `Continue listening to ${audiobook.title}`
          }
          className="shrink-0"
        >
          <Play className="h-4 w-4 fill-current" aria-hidden />
          {isActive ? 'Playing' : 'Continue'}
        </Button>
      </div>
    </section>
  )
}
