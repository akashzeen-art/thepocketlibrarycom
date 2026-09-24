import {
  Gauge,
  History,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { getFeaturedAudiobooks } from '@/data/audiobooks'
import { toCoverSrc } from '@/utils/cover'
import { cn } from '@/utils/cn'

type Highlight = 'speed' | 'chapters' | 'resume' | 'volume'

interface FeatureItem {
  id: string
  title: string
  description: string
  highlight: Highlight
  chapterLabel: string
}

const FEATURES: FeatureItem[] = [
  {
    id: 'speed',
    title: 'Find the right speed',
    description:
      'Use the speed control in the player to slow dense classics or pick up the pace.',
    highlight: 'speed',
    chapterLabel: 'Chapter 2',
  },
  {
    id: 'chapters',
    title: 'Jump by chapter',
    description:
      'Skip to the next or previous chapter anytime — every title is chapter-ready.',
    highlight: 'chapters',
    chapterLabel: 'Chapter 5',
  },
  {
    id: 'resume',
    title: 'Pick up where you left',
    description:
      'Progress is saved automatically, so Continue Listening resumes exactly where you stopped.',
    highlight: 'resume',
    chapterLabel: 'Chapter 8',
  },
  {
    id: 'volume',
    title: 'Set your volume',
    description:
      'Mute or adjust volume from the player bar while you listen — no digging through menus.',
    highlight: 'volume',
    chapterLabel: 'Chapter 1',
  },
]

export function ListeningFeatures() {
  const covers = getFeaturedAudiobooks().slice(0, 4)

  if (covers.length === 0) return null

  return (
    <section
      className="border-y border-white/5 bg-navy-950/35 backdrop-blur-[2px]"
      aria-labelledby="listening-features-heading"
      data-testid="listening-features-section"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold-400">
            Built for listening &amp; reading
          </p>
          <h2
            id="listening-features-heading"
            className="mt-3 font-playfair text-3xl text-text-heading md:text-4xl"
          >
            Features in your player
          </h2>
          <p className="mt-3 text-sm text-text-muted sm:text-base">
            Speed, chapters, auto-resume, and volume when you listen — plus a
            full ebook library when you want to read.
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4 lg:gap-8">
          {FEATURES.map((feature, index) => {
            const book = covers[index % covers.length]!
            return (
              <li
                key={feature.id}
                className="flex flex-col items-center text-center"
                data-testid={`listening-feature-${feature.id}`}
              >
                <PhoneMock
                  coverSrc={toCoverSrc(book.cover)}
                  title={book.title}
                  chapterLabel={feature.chapterLabel}
                  highlight={feature.highlight}
                />
                <h3 className="mt-4 font-playfair text-base text-text-heading sm:mt-6 sm:text-xl">
                  {feature.title}
                </h3>
                <p className="mt-1.5 max-w-[16rem] text-xs leading-relaxed text-text-muted sm:mt-2 sm:text-sm">
                  {feature.description}
                </p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

function PhoneMock({
  coverSrc,
  title,
  chapterLabel,
  highlight,
}: {
  coverSrc: string
  title: string
  chapterLabel: string
  highlight: Highlight
}) {
  return (
    <div
      className="group relative w-[9.5rem] shrink-0 transition-transform duration-500 hover:-translate-y-1 sm:w-[13rem]"
      aria-hidden
    >
      <div className="relative rounded-[1.35rem] border border-white/15 bg-navy-950 pb-1 shadow-[0_24px_50px_rgba(0,0,0,0.45)] ring-1 ring-white/5 sm:rounded-[1.65rem]">
        <div className="mx-auto mt-2.5 h-1.5 w-16 rounded-full bg-white/10" />

        <div className="flex items-center justify-between px-3.5 pb-1 pt-3 text-text-muted">
          <span className="text-lg leading-none">▾</span>
          <span className="text-[10px] uppercase tracking-wider text-gold-300/80">
            Now playing
          </span>
          <span className="text-xs">ⓘ</span>
        </div>

        <div className="px-4 pt-1">
          <div className="overflow-hidden rounded-lg bg-navy-800 ring-1 ring-white/10">
            <img
              src={coverSrc}
              alt=""
              className="aspect-[2/3] w-full object-contain"
              loading="lazy"
              decoding="async"
            />
          </div>
          <p className="mt-2.5 line-clamp-2 text-left text-[11px] font-medium leading-snug text-text-heading">
            {title}
          </p>
          <p className="mt-0.5 text-left text-[10px] text-text-muted">
            {chapterLabel}
          </p>

          <div className="mt-2.5">
            <div className="h-1 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[42%] rounded-full bg-gold-400" />
            </div>
            <div className="mt-1 flex justify-between text-[9px] tabular-nums text-text-muted/80">
              <span>12:04</span>
              <span>−28:16</span>
            </div>
          </div>

          <div className="mt-2.5 flex items-center justify-center gap-4 pb-1">
            <SkipBack
              className={cn(
                'h-4 w-4 text-text-muted',
                highlight === 'chapters' && 'text-gold-300',
              )}
            />
            <span
              className={cn(
                'flex h-10 w-10 items-center justify-center rounded-full bg-white text-navy-950',
                highlight === 'resume' && 'feature-ring',
              )}
            >
              {highlight === 'resume' ? (
                <Pause className="h-4 w-4 fill-current" />
              ) : (
                <Play className="h-4 w-4 fill-current" />
              )}
            </span>
            <SkipForward
              className={cn(
                'h-4 w-4 text-text-muted',
                highlight === 'chapters' && 'text-gold-300',
              )}
            />
          </div>
        </div>

        <div className="mt-1 flex items-end justify-around gap-1 px-2 pb-3 pt-2">
          <ToolbarItem
            active={highlight === 'speed'}
            icon={<Gauge className="h-3.5 w-3.5" />}
            label="1.0x"
          />
          <ToolbarItem
            active={highlight === 'chapters'}
            icon={<SkipForward className="h-3.5 w-3.5" />}
            label="Chapter"
          />
          <ToolbarItem
            active={highlight === 'resume'}
            icon={<History className="h-3.5 w-3.5" />}
            label="Resume"
          />
          <ToolbarItem
            active={highlight === 'volume'}
            icon={<Volume2 className="h-3.5 w-3.5" />}
            label="Volume"
          />
        </div>
      </div>
    </div>
  )
}

function ToolbarItem({
  active,
  icon,
  label,
}: {
  active: boolean
  icon: ReactNode
  label: string
}) {
  return (
    <span
      className={cn(
        'flex min-w-0 flex-1 flex-col items-center gap-1 px-0.5 py-1 text-[9px] text-text-muted',
        active && 'feature-ring text-gold-300',
      )}
    >
      {icon}
      <span className="truncate">{label}</span>
    </span>
  )
}
