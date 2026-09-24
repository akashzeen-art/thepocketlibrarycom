import { useEffect, useState } from 'react'
import './AudiobookPreloader.css'

const STORY_MS = 6000
const FADE_MS = 700
const REDUCED_MS = 1200

interface AudiobookPreloaderProps {
  onComplete?: () => void
}

function prefersReducedMotion() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function AudiobookPreloader({ onComplete }: AudiobookPreloaderProps) {
  const [phase, setPhase] = useState<'story' | 'leaving' | 'done'>(() => {
    if (typeof window === 'undefined') return 'story'
    try {
      if (sessionStorage.getItem('ab-preloader-seen') === '1') return 'done'
    } catch {
      /* ignore */
    }
    return 'story'
  })
  const reduced = prefersReducedMotion()

  useEffect(() => {
    if (phase === 'done') {
      document.body.style.overflow = ''
      return
    }

    document.body.style.overflow = 'hidden'

    const storyTimer = window.setTimeout(
      () => setPhase('leaving'),
      reduced ? REDUCED_MS : STORY_MS,
    )

    return () => {
      window.clearTimeout(storyTimer)
      document.body.style.overflow = ''
    }
  }, [reduced, phase])

  useEffect(() => {
    if (phase !== 'leaving') return

    const fadeTimer = window.setTimeout(() => {
      setPhase('done')
      document.body.style.overflow = ''
      try {
        sessionStorage.setItem('ab-preloader-seen', '1')
      } catch {
        /* ignore */
      }
      onComplete?.()
    }, FADE_MS)

    return () => {
      window.clearTimeout(fadeTimer)
      document.body.style.overflow = ''
    }
  }, [phase, onComplete])

  if (phase === 'done') return null

  return (
    <div
      className={`ab-preloader ${phase === 'leaving' ? 'ab-preloader--leaving' : ''} ${
        reduced ? 'ab-preloader--reduced' : ''
      }`}
      role="status"
      aria-live="polite"
      aria-busy={true}
      aria-label="Opening the library"
      data-testid="audiobook-preloader"
    >
      <div className="ab-preloader__vignette" aria-hidden />
      <div className="ab-preloader__dust" aria-hidden>
        {Array.from({ length: reduced ? 0 : 12 }).map((_, i) => (
          <span key={i} className={`ab-preloader__mote ab-preloader__mote--${i + 1}`} />
        ))}
      </div>

      <div className="ab-preloader__stage">
        <p className="ab-preloader__line ab-preloader__line--primary">
          A Story Awaits...
        </p>
        <p className="ab-preloader__line ab-preloader__line--secondary">
          Listen. Read. Discover.
        </p>

        <div className="ab-preloader__book-wrap" aria-hidden>
          <div className="ab-preloader__glow" />
          <div className="ab-preloader__rings">
            <span />
            <span />
            <span />
          </div>

          <div className="ab-preloader__book">
            <div className="ab-preloader__cover ab-preloader__cover--left">
              <div className="ab-preloader__cover-inner" />
            </div>
            <div className="ab-preloader__spine" />
            <div className="ab-preloader__pages">
              <div className="ab-preloader__page ab-preloader__page--left" />
              <div className="ab-preloader__page ab-preloader__page--right" />
              <div className="ab-preloader__page-glow" />
            </div>
            <div className="ab-preloader__cover ab-preloader__cover--right">
              <div className="ab-preloader__cover-inner" />
            </div>
          </div>

          <div className="ab-preloader__magic" aria-hidden>
            <span className="ab-preloader__spark ab-preloader__spark--1" />
            <span className="ab-preloader__spark ab-preloader__spark--2" />
            <span className="ab-preloader__spark ab-preloader__spark--3" />
            <span className="ab-preloader__spark ab-preloader__spark--4" />
            <span className="ab-preloader__note ab-preloader__note--1">♪</span>
            <span className="ab-preloader__note ab-preloader__note--2">♫</span>
            <span className="ab-preloader__note ab-preloader__note--3">♩</span>
            <span className="ab-preloader__star ab-preloader__star--1" />
            <span className="ab-preloader__star ab-preloader__star--2" />
            <span className="ab-preloader__star ab-preloader__star--3" />
            <span className="ab-preloader__wave ab-preloader__wave--1" />
            <span className="ab-preloader__wave ab-preloader__wave--2" />
            <span className="ab-preloader__glyph ab-preloader__glyph--1">a</span>
            <span className="ab-preloader__glyph ab-preloader__glyph--2">s</span>
            <span className="ab-preloader__glyph ab-preloader__glyph--3">h</span>
          </div>
        </div>
      </div>
    </div>
  )
}
