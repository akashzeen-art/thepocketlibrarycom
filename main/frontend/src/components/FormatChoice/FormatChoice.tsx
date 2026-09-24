import { ArrowLeft, BookOpen, Headphones } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Audiobook } from '@/data/audiobooks'
import type { Ebook } from '@/data/ebooks'
import { CoverImage } from '@/components/CoverImage'
import { cn } from '@/utils/cn'
import styles from './FormatChoice.module.css'

export type FormatMode = 'ebook' | 'audiobook'

interface FormatChoiceProps {
  title: string
  author: string
  cover: string
  audiobook: Audiobook
  ebook: Ebook
  defaultMode?: FormatMode
  backTo?: string
  backLabel?: string
}

/**
 * Full-screen format picker when a title exists as both ebook + audiobook.
 */
export function FormatChoice({
  title,
  author,
  cover,
  audiobook,
  ebook,
  defaultMode = 'ebook',
  backTo = '/audiobooks',
  backLabel = 'Back to library',
}: FormatChoiceProps) {
  const [mode, setMode] = useState<FormatMode>(defaultMode)

  const continueTo =
    mode === 'ebook' ? `/ebook/${ebook.id}` : `/audiobook/${audiobook.id}`

  return (
    <div className={styles.screen} data-testid="format-choice-page">
      <div className={styles.glow} aria-hidden />

      <header className={styles.topBar}>
        <Link to={backTo} className={styles.back} data-testid="format-choice-back">
          <ArrowLeft className="h-4 w-4" aria-hidden />
          {backLabel}
        </Link>
      </header>

      <div className={styles.content}>
        <p className={styles.eyebrow}>Available in two formats</p>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.author}>{author}</p>

        <h2 className={styles.heading}>
          <BookOpen className={styles.headingIcon} aria-hidden />
          Choose your experience
        </h2>

        <div className={styles.choices} role="radiogroup" aria-label="Format">
          {/* Ebook */}
          <button
            type="button"
            className={cn(styles.choice, mode === 'ebook' && styles.choiceActive)}
            onClick={() => setMode('ebook')}
            aria-pressed={mode === 'ebook'}
            data-testid="format-choice-ebook"
          >
            <div className={styles.book} aria-hidden>
              <div className={styles.spine} />
              <div className={styles.pages}>
                <div className={styles.pageEdges} />
              </div>
              <div className={cn(styles.flipPage, styles.flip1)} />
              <div className={cn(styles.flipPage, styles.flip2)} />
              <div className={cn(styles.flipPage, styles.flip3)} />
              <div className={cn(styles.cover, mode === 'ebook' && styles.coverActive)}>
                {cover ? (
                  <CoverImage
                    src={cover}
                    alt=""
                    title={title}
                    className={styles.coverImg}
                  />
                ) : (
                  <div className={styles.coverFallback}>
                    <BookOpen className="h-8 w-8" />
                  </div>
                )}
              </div>
            </div>
            <span className={styles.label}>
              <BookOpen className="h-4 w-4" aria-hidden />
              Ebook
            </span>
            <span className={styles.hint}>Read the PDF</span>
          </button>

          {/* Audiobook */}
          <button
            type="button"
            className={cn(styles.choice, mode === 'audiobook' && styles.choiceActive)}
            onClick={() => setMode('audiobook')}
            aria-pressed={mode === 'audiobook'}
            data-testid="format-choice-audiobook"
          >
            <div
              className={cn(styles.wave, mode === 'audiobook' && styles.waveActive)}
              aria-hidden
            >
              <div className={styles.bars}>
                {Array.from({ length: 7 }).map((_, i) => (
                  <span key={i} className={styles.bar} />
                ))}
              </div>
            </div>
            <span className={styles.label}>
              <Headphones className="h-4 w-4" aria-hidden />
              Audiobook
            </span>
            <span className={styles.hint}>Listen to chapters</span>
          </button>
        </div>

        <Link
          to={continueTo}
          className={styles.cta}
          data-testid="format-choice-continue"
        >
          {mode === 'ebook' ? 'Open ebook' : 'Open audiobook'}
        </Link>
      </div>
    </div>
  )
}
