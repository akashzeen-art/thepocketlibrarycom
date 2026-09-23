import {
  ChevronDown,
  ChevronUp,
  Loader2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  PLAYBACK_RATES,
  useAudioPlayer,
} from '@/context/AudioPlayerContext'
import { CoverImage } from '@/components/CoverImage'
import { Button } from '@/components/ui/Button'
import { formatTime } from '@/utils/format'
import { cn } from '@/utils/cn'

export function AudioPlayer() {
  const {
    currentAudiobook,
    currentChapter,
    isPlaying,
    isLoading,
    hasError,
    currentTime,
    duration,
    volume,
    isMuted,
    playbackRate,
    pause,
    resume,
    nextChapter,
    previousChapter,
    seek,
    setVolume,
    toggleMute,
    setPlaybackRate,
    retry,
    closePlayer,
  } = useAudioPlayer()

  const [expanded, setExpanded] = useState(false)
  const [visible, setVisible] = useState(false)
  const { pathname } = useLocation()
  const onDetailPage =
    Boolean(currentAudiobook) &&
    pathname === `/audiobook/${currentAudiobook?.id}`

  useEffect(() => {
    if (currentAudiobook && currentChapter) {
      const id = requestAnimationFrame(() => setVisible(true))
      return () => cancelAnimationFrame(id)
    }
    setVisible(false)
  }, [currentAudiobook, currentChapter])

  if (!currentAudiobook || !currentChapter) {
    return null
  }

  const controlsDisabled = isLoading || hasError
  const progressMax = duration > 0 ? duration : 100
  const progressValue = duration > 0 ? currentTime : 0
  const progressPct =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0

  const togglePlay = () => {
    if (isPlaying) pause()
    else resume()
  }

  const statusMessage = hasError
    ? 'Unable to play this audio. Please try again.'
    : isLoading
      ? 'Loading audio…'
      : null

  return (
    <>
      <div
        className="pointer-events-none fixed inset-x-0 bottom-0 z-50 h-24 md:h-28"
        aria-hidden
      />

      {expanded ? (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-navy-950/70 backdrop-blur-sm md:hidden"
          aria-label="Collapse player"
          data-testid="audio-player-collapse-backdrop"
          onClick={() => setExpanded(false)}
        />
      ) : null}

      <div
        role="region"
        aria-label="Audio player"
        data-testid="audio-player"
        className={cn(
          'player-dock fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-navy-900/95 shadow-glass backdrop-blur-xl',
          visible && 'player-dock--visible',
        )}
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-0.5 overflow-hidden bg-white/5"
          aria-hidden
        >
          <div
            className="h-full bg-gradient-to-r from-gold-600 via-gold-400 to-gold-200 transition-[width] duration-200 ease-linear"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div
          className={cn(
            'mx-auto max-w-7xl px-4 transition-all duration-300 md:hidden',
            expanded
              ? 'max-h-[70vh] overflow-y-auto py-5'
              : 'max-h-0 overflow-hidden py-0',
          )}
          data-testid="audio-player-mobile-sheet"
        >
          {expanded ? (
            <div className="flex flex-col items-center gap-4 pb-2">
              <div
                className={cn(
                  'player-cover-ring',
                  isPlaying && 'player-cover-ring--playing',
                )}
              >
                <CoverImage
                  src={currentAudiobook.cover}
                  alt=""
                  title={currentAudiobook.title}
                  className="h-40 w-28 shadow-glass"
                  data-testid="audio-player-mobile-cover"
                />
              </div>
              <div className="eq-bars eq-bars--lg" data-playing={isPlaying || undefined} aria-hidden>
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className="text-center">
                <p
                  className="font-playfair text-lg text-text-heading"
                  data-testid="audio-player-mobile-title"
                >
                  {currentAudiobook.title}
                </p>
                <p
                  className="text-sm text-text-muted"
                  data-testid="audio-player-mobile-chapter"
                >
                  {currentChapter.title}
                </p>
              </div>
              {renderProgress()}
              {renderTransport('mobile')}
              {renderExtras('mobile')}
            </div>
          ) : null}
        </div>

        <div className="mx-auto flex max-w-7xl items-center gap-3 px-3 py-3 sm:px-6 md:gap-4 md:py-4 lg:px-8">
          <button
            type="button"
            className="flex min-w-0 flex-1 items-center gap-3 text-left md:flex-none md:w-56 lg:w-72"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            aria-label={expanded ? 'Collapse player' : 'Expand player'}
            data-testid="audio-player-expand-button"
          >
            <div
              className={cn(
                'player-cover-ring shrink-0',
                isPlaying && 'player-cover-ring--playing',
              )}
            >
              <CoverImage
                src={currentAudiobook.cover}
                alt=""
                title={currentAudiobook.title}
                className="h-12 w-9 shadow-md md:h-14 md:w-10"
                data-testid="audio-player-cover"
              />
            </div>
            <div className="min-w-0">
              <p
                className="truncate font-medium text-sm text-text-heading"
                data-testid="audio-player-title"
              >
                {currentAudiobook.title}
              </p>
              <p
                className="truncate text-xs text-text-muted"
                data-testid="audio-player-chapter"
              >
                {currentChapter.title}
              </p>
            </div>
            <div
              className="eq-bars ml-1 hidden sm:flex md:hidden"
              data-playing={isPlaying || undefined}
              aria-hidden
            >
              <span />
              <span />
              <span />
              <span />
            </div>
            <span className="ml-auto text-text-muted md:hidden">
              {expanded ? (
                <ChevronDown className="h-4 w-4" aria-hidden />
              ) : (
                <ChevronUp className="h-4 w-4" aria-hidden />
              )}
            </span>
          </button>

          <div className="hidden flex-1 flex-col gap-2 md:flex">
            {renderTransport('desktop')}
            {renderProgress()}
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <div
              className="eq-bars mr-1 hidden md:flex"
              data-playing={isPlaying || undefined}
              aria-hidden
            >
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="md:hidden">
              {!expanded ? renderTransport('compact') : null}
            </div>
            <div className="hidden items-center gap-2 lg:flex">
              {renderExtras('desktop')}
            </div>
            {!onDetailPage ? (
              <Link
                to={`/audiobook/${currentAudiobook.id}`}
                className="hidden rounded-md px-2 py-1.5 text-xs text-gold-300 transition-colors hover:bg-white/5 hover:text-gold-200 sm:inline"
                data-testid="audio-player-open-detail"
              >
                Open book
              </Link>
            ) : null}
            <Button
              variant="ghost"
              size="icon"
              onClick={closePlayer}
              aria-label="Close player"
              data-testid="audio-player-close-button"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {statusMessage ? (
          <div
            className="border-t border-white/5 px-4 py-2 text-center text-sm"
            role="status"
            aria-live="polite"
            data-testid={
              hasError
                ? 'audio-player-error-message'
                : 'audio-player-loading-message'
            }
          >
            <span className={hasError ? 'text-red-300' : 'text-text-muted'}>
              {isLoading && !hasError ? (
                <Loader2
                  className="mr-2 inline h-3.5 w-3.5 animate-spin"
                  aria-hidden
                />
              ) : null}
              {statusMessage}
            </span>
            {hasError ? (
              <button
                type="button"
                onClick={retry}
                className="ml-3 text-gold-300 underline-offset-2 hover:underline"
                data-testid="audio-player-retry-button"
              >
                Retry
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    </>
  )

  function renderTransport(mode: 'desktop' | 'mobile' | 'compact') {
    return (
      <div
        className={cn(
          'flex items-center justify-center gap-2',
          mode === 'compact' && 'gap-1',
        )}
        data-testid={`audio-player-transport-${mode}`}
      >
        {mode !== 'compact' ? (
          <Button
            variant="ghost"
            size="icon"
            onClick={previousChapter}
            disabled={controlsDisabled}
            aria-label="Previous chapter"
            data-testid="audio-player-previous-button"
          >
            <SkipBack className="h-5 w-5" />
          </Button>
        ) : null}
        <Button
          variant="default"
          size="icon"
          onClick={togglePlay}
          disabled={hasError}
          aria-label={isPlaying ? 'Pause' : 'Play'}
          data-testid="audio-player-play-button"
          className={cn(
            'h-11 w-11 rounded-full transition-shadow',
            isPlaying && 'shadow-glow animate-pulse-soft',
          )}
        >
          {isLoading ? (
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
          ) : isPlaying ? (
            <Pause className="h-5 w-5" aria-hidden />
          ) : (
            <Play className="h-5 w-5 fill-current" aria-hidden />
          )}
        </Button>
        {mode !== 'compact' ? (
          <Button
            variant="ghost"
            size="icon"
            onClick={nextChapter}
            disabled={controlsDisabled}
            aria-label="Next chapter"
            data-testid="audio-player-next-button"
          >
            <SkipForward className="h-5 w-5" />
          </Button>
        ) : null}
      </div>
    )
  }

  function renderProgress() {
    return (
      <div
        className="flex w-full items-center gap-2"
        data-testid="audio-player-progress"
      >
        <span
          className="w-10 shrink-0 text-right text-xs tabular-nums text-text-muted"
          data-testid="audio-player-current-time"
        >
          {formatTime(currentTime)}
        </span>
        <label className="sr-only" htmlFor="audio-progress">
          Playback progress
        </label>
        <input
          id="audio-progress"
          type="range"
          min={0}
          max={progressMax}
          step={0.1}
          value={progressValue}
          disabled={controlsDisabled || duration <= 0}
          onChange={(e) => seek(Number(e.target.value))}
          data-testid="audio-player-progress-slider"
          aria-valuemin={0}
          aria-valuemax={progressMax}
          aria-valuenow={progressValue}
          aria-label="Seek"
          className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-gold-400 disabled:cursor-not-allowed disabled:opacity-50"
        />
        <span
          className="w-10 shrink-0 text-xs tabular-nums text-text-muted"
          data-testid="audio-player-duration"
        >
          {duration > 0 ? formatTime(duration) : '—'}
        </span>
      </div>
    )
  }

  function renderExtras(mode: 'desktop' | 'mobile') {
    return (
      <div
        className={cn(
          'flex items-center gap-3',
          mode === 'mobile' && 'w-full justify-center',
        )}
        data-testid={`audio-player-extras-${mode}`}
      >
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute' : 'Mute'}
          data-testid="audio-player-mute-button"
          disabled={hasError}
        >
          {isMuted || volume === 0 ? (
            <VolumeX className="h-4 w-4" />
          ) : (
            <Volume2 className="h-4 w-4" />
          )}
        </Button>
        <label className="sr-only" htmlFor={`audio-volume-${mode}`}>
          Volume
        </label>
        <input
          id={`audio-volume-${mode}`}
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={isMuted ? 0 : volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          data-testid="audio-player-volume-slider"
          aria-label="Volume"
          className="h-1.5 w-20 cursor-pointer appearance-none rounded-full bg-white/10 accent-gold-400"
        />
        <label className="sr-only" htmlFor={`audio-speed-${mode}`}>
          Playback speed
        </label>
        <select
          id={`audio-speed-${mode}`}
          value={playbackRate}
          onChange={(e) => setPlaybackRate(Number(e.target.value))}
          data-testid="audio-player-speed-select"
          aria-label="Playback speed"
          className="h-9 rounded-md border border-white/10 bg-navy-800 px-2 text-xs text-text-heading focus:border-gold-400/50 focus:outline-none"
        >
          {PLAYBACK_RATES.map((rate) => (
            <option key={rate} value={rate}>
              {rate}x
            </option>
          ))}
        </select>
      </div>
    )
  }
}
