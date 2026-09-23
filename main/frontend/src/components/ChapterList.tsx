import { BookOpen, Pause, Play } from 'lucide-react'
import type { Audiobook, Chapter } from '@/data/audiobooks'
import { useAudioPlayer } from '@/context/AudioPlayerContext'
import { useChapterDurations } from '@/hooks/useChapterDurations'
import { cn } from '@/utils/cn'
import styles from './ChapterList.module.css'

interface ChapterListProps {
  audiobook: Audiobook
  className?: string
}

export function ChapterList({ audiobook, className }: ChapterListProps) {
  const {
    currentAudiobook,
    currentChapter,
    isPlaying,
    playChapter,
    pause,
    resume,
  } = useAudioPlayer()
  const { labels, totalLabel, loadedCount } = useChapterDurations(
    audiobook.chapters,
  )

  const handleChapterAction = (chapter: Chapter) => {
    const isCurrent =
      currentAudiobook?.id === audiobook.id &&
      currentChapter?.id === chapter.id

    if (isCurrent && isPlaying) {
      pause()
      return
    }
    if (isCurrent && !isPlaying) {
      resume()
      return
    }
    playChapter(audiobook, chapter)
  }

  const currentIndex =
    currentAudiobook?.id === audiobook.id && currentChapter
      ? audiobook.chapters.findIndex((c) => c.id === currentChapter.id)
      : -1

  return (
    <div className={cn(styles.wrap, className)} data-testid="chapter-list">
      <div className={styles.header}>
        <div className={styles.headerCopy}>
          <p className={styles.eyebrow}>
            <BookOpen className={styles.eyebrowIcon} aria-hidden />
            Listening path
          </p>
          <h2 className={styles.title} data-testid="chapter-list-heading">
            Chapters
          </h2>
          <p className={styles.subtitle}>
            Choose a chapter — the story continues from here.
            {totalLabel ? ` · ${totalLabel} total` : ''}
            {!totalLabel && loadedCount > 0
              ? ` · ${loadedCount}/${audiobook.chapters.length} timed`
              : ''}
          </p>
        </div>
        <div className={styles.countBadge}>
          <span className={styles.countNum}>{audiobook.chapters.length}</span>
          <span className={styles.countLabel}>
            {audiobook.chapters.length === 1 ? 'chapter' : 'chapters'}
          </span>
        </div>
      </div>

      <div className={styles.stage}>
        <div className={styles.glow} aria-hidden />
        <div className={styles.shimmer} aria-hidden />

        <ol className={styles.list}>
          {audiobook.chapters.map((chapter, index) => {
            const isCurrent =
              currentAudiobook?.id === audiobook.id &&
              currentChapter?.id === chapter.id
            const isActivePlaying = isCurrent && isPlaying
            const isNext = currentIndex >= 0 && index === currentIndex + 1
            const delay = Math.min(index, 16) * 45

            return (
              <li
                key={chapter.id}
                data-testid={`chapter-row-${chapter.id}`}
                className={cn(
                  styles.row,
                  isCurrent && styles.rowCurrent,
                  isActivePlaying && styles.rowPlaying,
                  isNext && styles.rowNext,
                )}
                style={{ animationDelay: `${delay}ms` }}
              >
                <span className={styles.rail} aria-hidden>
                  <span className={styles.dot} />
                </span>

                <div className={styles.spine} aria-hidden>
                  {String(index + 1).padStart(2, '0')}
                </div>

                <button
                  type="button"
                  onClick={() => handleChapterAction(chapter)}
                  data-testid={`chapter-play-${chapter.id}`}
                  aria-label={
                    isActivePlaying
                      ? `Pause ${chapter.title}`
                      : `Play ${chapter.title}`
                  }
                  className={styles.play}
                >
                  <span className={styles.playRing} aria-hidden />
                  {isActivePlaying ? (
                    <Pause className="h-4 w-4" aria-hidden />
                  ) : (
                    <Play className="h-4 w-4 fill-current" aria-hidden />
                  )}
                </button>

                <div className={styles.meta}>
                  {isActivePlaying ? (
                    <span className={styles.statusLive}>Now playing</span>
                  ) : isCurrent ? (
                    <span className={styles.statusPaused}>Paused here</span>
                  ) : isNext ? (
                    <span className={styles.statusNext}>Up next</span>
                  ) : (
                    <span className={styles.index}>Chapter</span>
                  )}
                  <p
                    className={styles.chapterTitle}
                    data-testid={`chapter-title-${chapter.id}`}
                  >
                    {chapter.title}
                  </p>
                </div>

                {isActivePlaying ? (
                  <div className={styles.eq} aria-hidden>
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                ) : null}

                <span
                  className={styles.duration}
                  data-testid={`chapter-duration-${chapter.id}`}
                >
                  {labels[chapter.id] ?? '…'}
                </span>

                {isActivePlaying ? (
                  <span className={styles.progressSweep} aria-hidden />
                ) : null}
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}
