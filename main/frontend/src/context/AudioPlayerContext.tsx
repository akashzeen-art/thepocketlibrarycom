import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import type { Audiobook, Chapter } from '@/data/audiobooks'
import {
  getListeningState,
  getPlayerPrefs,
  saveListeningState,
  savePlayerPrefs,
} from '@/utils/storage'

export const PLAYBACK_RATES = [0.75, 1, 1.25, 1.5, 2] as const

export interface PlayChapterOptions {
  startAt?: number
  autoplay?: boolean
}

interface AudioPlayerContextValue {
  currentAudiobook: Audiobook | null
  currentChapter: Chapter | null
  isPlaying: boolean
  isLoading: boolean
  hasError: boolean
  currentTime: number
  duration: number
  volume: number
  isMuted: boolean
  playbackRate: number
  playChapter: (
    audiobook: Audiobook,
    chapter: Chapter,
    options?: PlayChapterOptions,
  ) => void
  pause: () => void
  resume: () => void
  nextChapter: () => void
  previousChapter: () => void
  seek: (time: number) => void
  setVolume: (volume: number) => void
  toggleMute: () => void
  setPlaybackRate: (rate: number) => void
  retry: () => void
  closePlayer: () => void
}

const AudioPlayerContext = createContext<AudioPlayerContextValue | null>(null)

function persist(
  audiobook: Audiobook | null,
  chapter: Chapter | null,
  position: number,
  playbackRate: number,
) {
  if (!audiobook || !chapter) return
  saveListeningState({
    audiobookId: audiobook.id,
    chapterId: chapter.id,
    position,
    playbackRate,
  })
}

export function AudioPlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const audiobookRef = useRef<Audiobook | null>(null)
  const chapterRef = useRef<Chapter | null>(null)
  const pendingSeekRef = useRef<number | null>(null)
  const shouldAutoplayRef = useRef(true)

  const [currentAudiobook, setCurrentAudiobook] = useState<Audiobook | null>(
    null,
  )
  const [currentChapter, setCurrentChapter] = useState<Chapter | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolumeState] = useState(() => getPlayerPrefs().volume)
  const [isMuted, setIsMuted] = useState(() => getPlayerPrefs().muted)
  const [playbackRate, setPlaybackRateState] = useState(
    () => getPlayerPrefs().playbackRate,
  )

  useEffect(() => {
    audiobookRef.current = currentAudiobook
  }, [currentAudiobook])

  useEffect(() => {
    chapterRef.current = currentChapter
  }, [currentChapter])

  useEffect(() => {
    const saved = getPlayerPrefs()
    const audio = new Audio()
    audio.preload = 'metadata'
    audio.volume = saved.volume
    audio.muted = saved.muted
    audio.playbackRate = saved.playbackRate
    audioRef.current = audio

    const onLoadStart = () => {
      setIsLoading(true)
      setHasError(false)
    }

    const onLoadedMetadata = () => {
      const seconds = Number.isFinite(audio.duration) ? audio.duration : 0
      setDuration(seconds)
      const chapter = chapterRef.current
      if (chapter && seconds > 0) {
        void import('@/utils/audioDuration').then(({ setCachedDuration }) => {
          setCachedDuration(chapter.id, seconds)
        })
      }
      if (pendingSeekRef.current != null) {
        audio.currentTime = pendingSeekRef.current
        pendingSeekRef.current = null
      }
    }

    const onCanPlay = () => {
      setIsLoading(false)
      if (shouldAutoplayRef.current) {
        void audio.play().catch(() => {
          setHasError(true)
          setIsPlaying(false)
          setIsLoading(false)
        })
      }
    }

    const onTimeUpdate = () => {
      setCurrentTime(audio.currentTime)
    }

    const onPlay = () => {
      setIsPlaying(true)
      setIsLoading(false)
      setHasError(false)
    }

    const onPause = () => {
      setIsPlaying(false)
      persist(
        audiobookRef.current,
        chapterRef.current,
        audio.currentTime,
        audio.playbackRate,
      )
    }

    const onEnded = () => {
      const book = audiobookRef.current
      const chapter = chapterRef.current
      if (!book || !chapter) return

      const index = book.chapters.findIndex((c) => c.id === chapter.id)
      if (index >= 0 && index < book.chapters.length - 1) {
        const next = book.chapters[index + 1]
        shouldAutoplayRef.current = true
        pendingSeekRef.current = 0
        setCurrentChapter(next)
        chapterRef.current = next
        setIsLoading(true)
        setHasError(false)
        setCurrentTime(0)
        setDuration(0)
        audio.src = next.audio
        audio.load()
      } else {
        setIsPlaying(false)
        persist(book, chapter, 0, audio.playbackRate)
      }
    }

    const onError = () => {
      setHasError(true)
      setIsLoading(false)
      setIsPlaying(false)
    }

    const onWaiting = () => setIsLoading(true)
    const onPlaying = () => setIsLoading(false)

    audio.addEventListener('loadstart', onLoadStart)
    audio.addEventListener('loadedmetadata', onLoadedMetadata)
    audio.addEventListener('canplay', onCanPlay)
    audio.addEventListener('timeupdate', onTimeUpdate)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('ended', onEnded)
    audio.addEventListener('error', onError)
    audio.addEventListener('waiting', onWaiting)
    audio.addEventListener('playing', onPlaying)

    const persistInterval = window.setInterval(() => {
      if (!audio.paused && audiobookRef.current && chapterRef.current) {
        persist(
          audiobookRef.current,
          chapterRef.current,
          audio.currentTime,
          audio.playbackRate,
        )
      }
    }, 5000)

    const onBeforeUnload = () => {
      if (audiobookRef.current && chapterRef.current) {
        persist(
          audiobookRef.current,
          chapterRef.current,
          audio.currentTime,
          audio.playbackRate,
        )
      }
    }
    window.addEventListener('beforeunload', onBeforeUnload)

    return () => {
      window.clearInterval(persistInterval)
      window.removeEventListener('beforeunload', onBeforeUnload)
      audio.pause()
      audio.removeAttribute('src')
      audio.load()
      audio.removeEventListener('loadstart', onLoadStart)
      audio.removeEventListener('loadedmetadata', onLoadedMetadata)
      audio.removeEventListener('canplay', onCanPlay)
      audio.removeEventListener('timeupdate', onTimeUpdate)
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('ended', onEnded)
      audio.removeEventListener('error', onError)
      audio.removeEventListener('waiting', onWaiting)
      audio.removeEventListener('playing', onPlaying)
      audioRef.current = null
    }
  }, [])

  const playChapter = useCallback(
    (
      audiobook: Audiobook,
      chapter: Chapter,
      options?: PlayChapterOptions,
    ) => {
      const audio = audioRef.current
      if (!audio) return

      const sameChapter =
        chapterRef.current?.id === chapter.id &&
        audiobookRef.current?.id === audiobook.id

      shouldAutoplayRef.current = options?.autoplay !== false
      pendingSeekRef.current =
        options?.startAt != null ? options.startAt : sameChapter ? null : 0

      setCurrentAudiobook(audiobook)
      setCurrentChapter(chapter)
      audiobookRef.current = audiobook
      chapterRef.current = chapter
      setHasError(false)
      setPlaybackRateState((rate) => {
        audio.playbackRate = rate
        return rate
      })

      if (sameChapter && audio.src) {
        if (options?.startAt != null) {
          audio.currentTime = options.startAt
        }
        if (shouldAutoplayRef.current) {
          void audio.play().catch(() => {
            setHasError(true)
            setIsPlaying(false)
          })
        }
        return
      }

      setIsLoading(true)
      setCurrentTime(options?.startAt ?? 0)
      setDuration(0)
      audio.src = chapter.audio
      audio.load()
    },
    [],
  )

  const pause = useCallback(() => {
    audioRef.current?.pause()
  }, [])

  const resume = useCallback(() => {
    const audio = audioRef.current
    if (!audio || !chapterRef.current) return
    shouldAutoplayRef.current = true
    void audio.play().catch(() => {
      setHasError(true)
      setIsPlaying(false)
    })
  }, [])

  const nextChapter = useCallback(() => {
    const book = audiobookRef.current
    const chapter = chapterRef.current
    if (!book || !chapter) return
    const index = book.chapters.findIndex((c) => c.id === chapter.id)
    if (index < 0 || index >= book.chapters.length - 1) return
    playChapter(book, book.chapters[index + 1])
  }, [playChapter])

  const previousChapter = useCallback(() => {
    const audio = audioRef.current
    const book = audiobookRef.current
    const chapter = chapterRef.current
    if (!audio || !book || !chapter) return

    if (audio.currentTime > 5) {
      audio.currentTime = 0
      setCurrentTime(0)
      return
    }

    const index = book.chapters.findIndex((c) => c.id === chapter.id)
    if (index <= 0) {
      audio.currentTime = 0
      setCurrentTime(0)
      return
    }

    playChapter(book, book.chapters[index - 1])
  }, [playChapter])

  const seek = useCallback((time: number) => {
    const audio = audioRef.current
    if (!audio) return
    const clamped = Math.max(0, Math.min(time, audio.duration || time))
    audio.currentTime = clamped
    setCurrentTime(clamped)
  }, [])

  const setVolume = useCallback((value: number) => {
    const audio = audioRef.current
    if (!audio) return
    const clamped = Math.max(0, Math.min(1, value))
    audio.volume = clamped
    setVolumeState(clamped)
    if (clamped > 0 && audio.muted) {
      audio.muted = false
      setIsMuted(false)
      savePlayerPrefs({ volume: clamped, muted: false })
    } else {
      savePlayerPrefs({ volume: clamped })
    }
  }, [])

  const toggleMute = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.muted = !audio.muted
    setIsMuted(audio.muted)
    savePlayerPrefs({ muted: audio.muted })
  }, [])

  const setPlaybackRate = useCallback((rate: number) => {
    const audio = audioRef.current
    if (!audio) return
    audio.playbackRate = rate
    setPlaybackRateState(rate)
    savePlayerPrefs({ playbackRate: rate })
    persist(
      audiobookRef.current,
      chapterRef.current,
      audio.currentTime,
      rate,
    )
  }, [])

  const retry = useCallback(() => {
    const audio = audioRef.current
    const book = audiobookRef.current
    const chapter = chapterRef.current
    if (!audio || !book || !chapter) return
    setHasError(false)
    setIsLoading(true)
    shouldAutoplayRef.current = true
    pendingSeekRef.current = audio.currentTime || 0
    audio.src = chapter.audio
    audio.load()
  }, [])

  const closePlayer = useCallback(() => {
    const audio = audioRef.current
    if (audio) {
      audio.pause()
      audio.removeAttribute('src')
      audio.load()
    }
    setCurrentAudiobook(null)
    setCurrentChapter(null)
    audiobookRef.current = null
    chapterRef.current = null
    setIsPlaying(false)
    setIsLoading(false)
    setHasError(false)
    setCurrentTime(0)
    setDuration(0)
    // Keep listening cookie so Continue Listening / recommendations still work
  }, [])

  const value = useMemo<AudioPlayerContextValue>(
    () => ({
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
      playChapter,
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
    }),
    [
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
      playChapter,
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
    ],
  )

  return (
    <AudioPlayerContext.Provider value={value}>
      {children}
    </AudioPlayerContext.Provider>
  )
}

export function useAudioPlayer(): AudioPlayerContextValue {
  const ctx = useContext(AudioPlayerContext)
  if (!ctx) {
    throw new Error('useAudioPlayer must be used within AudioPlayerProvider')
  }
  return ctx
}

export function useSavedListening() {
  return getListeningState()
}
