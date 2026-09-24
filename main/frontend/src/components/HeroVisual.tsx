import { BookOpen, Headphones } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getAudiobookById } from '@/data/audiobooks'
import { toCoverSrc } from '@/utils/cover'
import { cn } from '@/utils/cn'
import styles from './HeroVisual.module.css'

const POSITIONS = ['back', 'mid', 'front'] as const

/** Distinct classics for the hero fan — not the default featured top-3. */
const HERO_COVER_IDS = [
  'pride-and-prejudice',
  'dracula',
  'the-great-gatsby',
] as const

/**
 * Atmospheric right-side stage: floating covers + waveform.
 */
export function HeroVisual() {
  const covers = HERO_COVER_IDS.map((id) => getAudiobookById(id)).filter(
    (book): book is NonNullable<typeof book> => Boolean(book?.cover),
  )

  if (covers.length === 0) return null

  return (
    <div className={styles.stage} data-testid="hero-visual">
      <div className={styles.glow} aria-hidden />

      <div className={styles.wave} aria-hidden>
        {Array.from({ length: 9 }).map((_, i) => (
          <span key={i} className={styles.bar} style={{ ['--i' as string]: i }} />
        ))}
      </div>

      <ul className={styles.fan} data-testid="hero-visual-covers">
        {covers.map((book, i) => {
          const slot = POSITIONS[i] ?? 'mid'
          return (
            <li key={book.id} className={cn(styles.cover, styles[slot])}>
              <Link
                to={`/audiobook/${book.id}`}
                className={styles.coverLink}
                aria-label={`${book.title} by ${book.author}`}
              >
                <img
                  src={toCoverSrc(book.cover)}
                  alt=""
                  className={styles.coverImg}
                  loading="eager"
                  decoding="async"
                />
              </Link>
            </li>
          )
        })}
      </ul>

      <div className={styles.cues} aria-hidden>
        <span className={styles.cue}>
          <Headphones className={styles.cueIcon} />
          Listen
        </span>
        <span className={styles.cueDot} />
        <span className={styles.cue}>
          <BookOpen className={styles.cueIcon} />
          Read
        </span>
      </div>
    </div>
  )
}
