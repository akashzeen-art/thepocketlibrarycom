import { useEffect, useMemo, useRef, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { BookOpen, Headphones, Library, Play, Sparkles } from 'lucide-react'
import { getFeaturedAudiobooks } from '@/data/audiobooks'
import { toCoverSrc } from '@/utils/cover'
import styles from './ListeningJourney.module.css'

gsap.registerPlugin(ScrollTrigger)

const CANVAS_WIDTH = 2100

const STEPS = [
  {
    id: 'discover',
    title: 'Discover',
    hint: 'Browse moods',
    icon: Sparkles,
    tone: 'gold',
  },
  {
    id: 'pick',
    title: 'Pick a title',
    hint: 'Open a cover',
    icon: BookOpen,
    tone: 'amber',
  },
  {
    id: 'listen',
    title: 'Press play',
    hint: 'Start a chapter',
    icon: Play,
    tone: 'cream',
  },
  {
    id: 'continue',
    title: 'Continue',
    hint: 'Resume later',
    icon: Headphones,
    tone: 'soft',
  },
  {
    id: 'library',
    title: 'Full library',
    hint: 'Explore all',
    icon: Library,
    tone: 'gold',
  },
] as const

type NodePos = { left: number; top: number }

function Node({
  left,
  top,
  children,
  className,
}: NodePos & { children: ReactNode; className?: string }) {
  return (
    <div
      className={`${styles.node} ${className ?? ''}`}
      style={{ left, top }}
      data-x={left}
    >
      <div className={styles.reveal}>{children}</div>
    </div>
  )
}

export function ListeningJourney() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const instructionRef = useRef<HTMLDivElement>(null)
  const covers = useMemo(() => getFeaturedAudiobooks().slice(0, 5), [])

  useEffect(() => {
    const wrap = wrapRef.current
    const track = trackRef.current
    const instruction = instructionRef.current
    if (!wrap || !track) return

    const mm = gsap.matchMedia()

    mm.add('(min-width: 769px)', () => {
      const getMax = () =>
        Math.max(240, CANVAS_WIDTH - window.innerWidth + 120)

      gsap.set(track, { x: 0 })

      const paths = Array.from(
        track.querySelectorAll<SVGPathElement>(`.${styles.linePath}`),
      )
      paths.forEach((path) => {
        const length = path.getTotalLength()
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        })
      })

      const reveals = Array.from(
        track.querySelectorAll<HTMLElement>(`.${styles.reveal}`),
      )
      gsap.set(reveals, { opacity: 0, scale: 0.72, y: 18 })

      const horizontal = gsap.to(track, {
        x: () => -getMax(),
        ease: 'none',
        scrollTrigger: {
          trigger: wrap,
          start: 'top top',
          end: () => `+=${getMax()}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.85,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            paint(self.progress)
          },
        },
      })

      function paint(p: number) {
        const max = getMax()
        paths.forEach((path, i) => {
          const length = path.getTotalLength()
          const start = i / (paths.length + 1)
          const local = gsap.utils.clamp(
            0,
            1,
            (p - start) / (0.22 + (1 - start) * 0.35),
          )
          gsap.set(path, {
            strokeDashoffset: length * (1 - local),
          })
        })

        reveals.forEach((el) => {
          const node = el.parentElement
          const x = Number(node?.getAttribute('data-x') ?? 0)
          if (x < Math.min(560, window.innerWidth * 0.55)) {
            gsap.set(el, { opacity: 1, scale: 1, y: 0 })
            return
          }
          const appearAt = gsap.utils.clamp(0.05, 0.9, (x - 280) / max)
          const local = gsap.utils.clamp(0, 1, (p - appearAt + 0.16) / 0.16)
          gsap.set(el, {
            opacity: local,
            scale: 0.72 + 0.28 * local,
            y: 18 * (1 - local),
          })
        })
      }

      paint(0)
      horizontal.scrollTrigger?.update()

      if (instruction) {
        gsap.to(instruction, {
          autoAlpha: 0,
          y: 16,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top top',
            end: '+=140',
            scrub: true,
          },
        })
      }

      requestAnimationFrame(() => ScrollTrigger.refresh())
    })

    return () => {
      mm.revert()
    }
  }, [])

  if (covers.length === 0) return null

  const c0 = covers[0]!
  const c1 = covers[1] ?? c0
  const c2 = covers[2] ?? c0
  const c3 = covers[3] ?? c0
  const c4 = covers[4] ?? c0

  return (
    <section
      className={styles.section}
      aria-labelledby="listening-journey-heading"
      data-testid="listening-journey-section"
    >
      <div className={styles.intro}>
        <p className={styles.eyebrow}>How stories flow</p>
        <h2 id="listening-journey-heading" className={styles.heading}>
          From shelf to sound — or page
        </h2>
      </div>

      <div className={styles.scrollWrapper} ref={wrapRef}>
        <div className={styles.instruction} ref={instructionRef}>
          ↓ Scroll to trace the flow ↓
        </div>

        <div className={styles.stage}>
          <div className={styles.track} ref={trackRef}>
            <svg
              className={styles.lines}
              viewBox={`0 0 ${CANVAS_WIDTH} 720`}
              width={CANVAS_WIDTH}
              height={720}
              aria-hidden
            >
              <path className={styles.linePath} d="M 80 360 L 280 360" />
              <path className={styles.linePath} d="M 420 360 L 620 360" />
              <path
                className={styles.linePath}
                d="M 760 360 C 860 360, 900 160, 1040 160"
              />
              <path className={styles.linePath} d="M 760 360 L 1040 360" />
              <path
                className={styles.linePath}
                d="M 760 360 C 860 360, 900 560, 1040 560"
              />
              <path className={styles.linePath} d="M 1280 360 L 1520 360" />
              <path className={styles.linePath} d="M 1640 360 L 1860 360" />
            </svg>

            <Node left={80} top={360}>
              <span className={styles.dot} />
            </Node>
            <Node left={200} top={360}>
              <span className={styles.plus}>+</span>
            </Node>
            <Node left={280} top={360}>
              <span className={styles.dot} />
            </Node>

            <Node left={420} top={360}>
              <JourneyCard
                step={STEPS[0]}
                stepNumber={1}
                cover={c0}
                to="/audiobooks"
              />
            </Node>

            <Node left={620} top={360}>
              <span className={styles.dot} />
            </Node>
            <Node left={760} top={360}>
              <span className={styles.plus}>+</span>
            </Node>

            <Node left={1040} top={160}>
              <span className={styles.dot} />
            </Node>
            <Node left={1160} top={160}>
              <JourneyCard
                step={STEPS[1]}
                stepNumber={2}
                cover={c1}
                to={`/audiobook/${c1.id}`}
              />
            </Node>

            <Node left={1040} top={360}>
              <span className={styles.dot} />
            </Node>
            <Node left={1160} top={360}>
              <JourneyCard
                step={STEPS[2]}
                stepNumber={3}
                cover={c2}
                to={`/audiobook/${c2.id}`}
              />
            </Node>

            <Node left={1040} top={560}>
              <span className={styles.dot} />
            </Node>
            <Node left={1160} top={560}>
              <JourneyCard
                step={STEPS[3]}
                stepNumber={4}
                cover={c3}
                to="/"
              />
            </Node>

            <Node left={1520} top={360}>
              <span className={styles.dot} />
            </Node>
            <Node left={1640} top={360}>
              <span className={styles.plus}>+</span>
            </Node>
            <Node left={1860} top={360}>
              <JourneyCard
                step={STEPS[4]}
                stepNumber={5}
                cover={c4}
                to="/audiobooks"
              />
            </Node>
          </div>
        </div>
      </div>
    </section>
  )
}

function JourneyCard({
  step,
  stepNumber,
  cover,
  to,
}: {
  step: (typeof STEPS)[number]
  stepNumber: number
  cover: { id: string; title: string; cover: string; author: string }
  to: string
}) {
  const Icon = step.icon
  return (
    <Link
      to={to}
      className={`${styles.card} ${styles[`tone_${step.tone}`]}`}
      aria-label={`${step.title}: ${cover.title}`}
    >
      <div className={styles.cardMedia}>
        <img src={toCoverSrc(cover.cover)} alt="" loading="lazy" />
        <div className={styles.cardOverlay} />
        <div className={styles.cardBadges}>
          <span className={styles.stepBadge}>{stepNumber}</span>
          <span className={styles.iconBadge}>
            <Icon className="h-3.5 w-3.5" aria-hidden />
          </span>
        </div>
        <p className={styles.cardStep}>{step.title}</p>
      </div>
      <div className={styles.cardFoot}>
        <p className={styles.cardStepInline}>{step.title}</p>
        <p className={styles.cardTitle}>{cover.title}</p>
        <p className={styles.cardHint}>{step.hint}</p>
      </div>
    </Link>
  )
}
