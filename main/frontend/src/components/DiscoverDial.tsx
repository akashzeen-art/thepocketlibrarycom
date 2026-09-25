import { useEffect, useMemo, useRef, useState, type WheelEvent } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  getAudiobooksByCategory,
  getCategories,
} from '@/data/audiobooks'
import { toCoverSrc } from '@/utils/cover'
import { cn } from '@/utils/cn'
import styles from './DiscoverDial.module.css'

interface DiscoverSlide {
  category: string
  title: string
  description: string
  tags: string[]
}

const SLIDE_COPY: Record<string, Omit<DiscoverSlide, 'category'>> = {
  Adventure: {
    title: 'Adventure',
    description:
      'Sail, quest, and chase the next chapter — epics built for long listens and big stakes.',
    tags: ['QUESTS', 'SEA TALES', 'HEROES', 'JOURNEYS'],
  },
  Mystery: {
    title: 'Mystery',
    description:
      'Clues, shadows, and smart reveals — detective classics that keep you one chapter ahead.',
    tags: ['DETECTIVES', 'SUSPENSE', 'WHODUNIT', 'NOIR'],
  },
  Classics: {
    title: 'Classics',
    description:
      'Timeless voices, chapter by chapter — from Austen to Dumas, ready whenever you are.',
    tags: ['LITERATURE', 'DRAMA', 'ROMANCE', 'HISTORY'],
  },
  Fantasy: {
    title: 'Fantasy',
    description:
      'Worlds beyond the map — magic, myth, and stories that stretch the imagination.',
    tags: ['MYTH', 'MAGIC', 'LEGENDS', 'WORLDS'],
  },
  Children: {
    title: 'For young listeners',
    description:
      'Gentle tales and bright adventures — short chapters made for shared listening time.',
    tags: ['FAIRY TALES', 'FABLES', 'BEDTIME', 'FAMILY'],
  },
  Poetry: {
    title: 'Poetry',
    description:
      'Rhythm and voice in every line — poems meant to be heard, not just read.',
    tags: ['VERSE', 'SONNETS', 'LYRIC', 'RECITAL'],
  },
}

const FALLBACK_SLIDES: DiscoverSlide[] = [
  {
    category: 'Adventure',
    title: 'Adventure',
    description:
      'Sail, quest, and chase the next chapter — epics built for long listens.',
    tags: ['QUESTS', 'SEA TALES', 'HEROES'],
  },
  {
    category: 'Mystery',
    title: 'Mystery',
    description:
      'Clues and smart reveals — detective classics that reward late-night listening.',
    tags: ['DETECTIVES', 'SUSPENSE', 'WHODUNIT'],
  },
  {
    category: 'Classics',
    title: 'Classics',
    description:
      'Timeless titles, chapter by chapter — press play and settle in.',
    tags: ['LITERATURE', 'DRAMA', 'ROMANCE'],
  },
  {
    category: 'Fantasy',
    title: 'Fantasy',
    description:
      'Magic, myth, and stories that stretch far beyond the ordinary.',
    tags: ['MYTH', 'MAGIC', 'LEGENDS'],
  },
]

function buildSlides(categories: string[]): DiscoverSlide[] {
  const preferred = [
    'Adventure',
    'Mystery',
    'Classics',
    'Fantasy',
    'Children',
    'Poetry',
  ]
  const available = preferred.filter((name) =>
    categories.some((c) => c.toLowerCase() === name.toLowerCase()),
  )
  const slides = available.slice(0, 4).map((category) => {
    const real =
      categories.find((c) => c.toLowerCase() === category.toLowerCase()) ??
      category
    const copy = SLIDE_COPY[category] ?? {
      title: real,
      description: `Explore ${real} titles from the library — listen chapter by chapter.`,
      tags: [real.toUpperCase(), 'LIBRARY', 'CHAPTERS'],
    }
    return { category: real, ...copy }
  })
  return slides.length > 0 ? slides : FALLBACK_SLIDES
}

export function DiscoverDial() {
  const categories = useMemo(() => getCategories(), [])
  const slides = useMemo(() => buildSlides(categories), [categories])
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState<'next' | 'prev'>('next')
  const [dialDeg, setDialDeg] = useState(0)
  const wheelLock = useRef(false)

  const active = slides[index]!
  const covers = useMemo(() => {
    const list = getAudiobooksByCategory(active.category)
    const pool =
      list.length >= 6
        ? list
        : [
            ...list,
            ...getAudiobooksByCategory(slides[0]?.category ?? active.category),
          ]
    return pool.slice(0, 10)
  }, [active.category, slides])

  const step = 360 / Math.max(slides.length, 1)

  const go = (dir: 'next' | 'prev') => {
    setDirection(dir)
    setDialDeg((deg) => deg + (dir === 'next' ? step : -step))
    setIndex((i) =>
      dir === 'next'
        ? (i + 1) % slides.length
        : (i - 1 + slides.length) % slides.length,
    )
  }

  useEffect(() => {
    if (slides.length < 2) return
    const id = window.setInterval(() => go('next'), 7000)
    return () => window.clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slides.length, index])

  const onWheel = (e: WheelEvent) => {
    if (Math.abs(e.deltaY) < 18 || wheelLock.current) return
    wheelLock.current = true
    go(e.deltaY > 0 ? 'next' : 'prev')
    window.setTimeout(() => {
      wheelLock.current = false
    }, 600)
  }

  if (slides.length === 0) return null

  return (
    <section
      className={styles.section}
      aria-labelledby="discover-dial-heading"
      data-testid="discover-dial-section"
      onWheel={onWheel}
    >
      <div className={styles.inner}>
        <div className={styles.header}>
          <h2 id="discover-dial-heading" className={styles.title}>
            Discover by mood
          </h2>
        </div>

        <div className={styles.panel}>
          <div className={styles.dialCol}>
            <div className={styles.dial}>
              <div
                className={styles.spinner}
                style={{ transform: `rotate(${dialDeg}deg)` }}
                aria-hidden
              >
                <svg
                  className={styles.ticks}
                  viewBox="0 0 200 200"
                >
                  {Array.from({ length: 24 }).map((_, i) => {
                    const a = (i / 24) * Math.PI * 2
                    const outer = 94
                    const inner = i % 6 === 0 ? 78 : 86
                    const x1 = 100 + Math.cos(a) * inner
                    const y1 = 100 + Math.sin(a) * inner
                    const x2 = 100 + Math.cos(a) * outer
                    const y2 = 100 + Math.sin(a) * outer
                    return (
                      <line
                        key={i}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="currentColor"
                        strokeOpacity={i % 6 === 0 ? 1 : 0.25}
                        strokeWidth={i % 6 === 0 ? 2 : 1.2}
                        strokeLinecap="round"
                      />
                    )
                  })}
                </svg>
              </div>

              <svg viewBox="0 0 200 200" className={styles.hex} aria-hidden>
                <polygon
                  points="100,22 167.5,61 167.5,139 100,178 32.5,139 32.5,61"
                  fill="#0a0e1a"
                  stroke="#0a0e1a"
                  strokeWidth="14"
                  strokeLinejoin="round"
                />
                <polygon
                  points="100,22 167.5,61 167.5,139 100,178 32.5,139 32.5,61"
                  fill="none"
                  stroke="rgba(245,240,232,0.12)"
                  strokeWidth="1"
                  strokeLinejoin="round"
                />
              </svg>

              <p className={styles.ringLabel}>LISTEN · READ · LIBRARY</p>

              <div className={styles.hub}>
                <span key={index} className={styles.hubNum}>
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
            </div>

            <div className={styles.dialControls}>
              <button
                type="button"
                className={styles.navBtn}
                onClick={() => go('prev')}
                aria-label="Previous mood"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div className={styles.dots} role="tablist" aria-label="Moods">
                {slides.map((slide, i) => (
                  <button
                    key={slide.category}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={slide.title}
                    className={cn(styles.dot, i === index && styles.dotActive)}
                    onClick={() => {
                      const dir = i > index ? 'next' : 'prev'
                      const jumps =
                        dir === 'next'
                          ? i - index
                          : index - i
                      setDirection(dir)
                      setDialDeg((deg) => deg + (dir === 'next' ? step : -step) * jumps)
                      setIndex(i)
                    }}
                  />
                ))}
              </div>
              <button
                type="button"
                className={styles.navBtn}
                onClick={() => go('next')}
                aria-label="Next mood"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className={styles.stage}>
            <article
              key={active.category}
              className={cn(
                styles.card,
                direction === 'next' ? styles.enterNext : styles.enterPrev,
              )}
            >
              <div className={styles.cardTop}>
                <div className={styles.copy}>
                  <span className={styles.badge}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className={styles.cardTitle}>{active.title}</h3>
                  <p className={styles.cardDesc}>{active.description}</p>
                  <Link
                    to={`/category/${encodeURIComponent(active.category.toLowerCase())}`}
                    className={styles.cta}
                  >
                    Browse {active.category}
                  </Link>
                </div>
                <div className={styles.tags}>
                  {active.tags.map((tag) => (
                    <span key={tag} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.marqueeWrap}>
                <div className={styles.marqueeTrack}>
                  {[...covers, ...covers].map((book, i) => (
                    <Link
                      key={`${book.id}-${i}`}
                      to={`/audiobook/${book.id}`}
                      className={styles.coverCard}
                      aria-label={book.title}
                    >
                      <img
                        src={toCoverSrc(book.cover)}
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
