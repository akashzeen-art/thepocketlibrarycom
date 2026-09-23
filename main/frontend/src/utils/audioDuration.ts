import { formatTime } from '@/utils/format'

const STORAGE_KEY = 'audiobooks-chapter-durations-v1'

type DurationMap = Record<string, number>

function readStore(): DurationMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as DurationMap
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

function writeStore(map: DurationMap) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map))
  } catch {
    /* quota / private mode */
  }
}

export function getCachedDuration(chapterId: string): number | null {
  const value = readStore()[chapterId]
  return typeof value === 'number' && value > 0 ? value : null
}

export function setCachedDuration(chapterId: string, seconds: number) {
  if (!Number.isFinite(seconds) || seconds <= 0) return
  const store = readStore()
  if (store[chapterId] === seconds) return
  store[chapterId] = seconds
  writeStore(store)
}

export function formatDurationLabel(seconds: number): string {
  return formatTime(seconds)
}

export function formatTotalDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return ''
  const total = Math.floor(seconds)
  const hrs = Math.floor(total / 3600)
  const mins = Math.floor((total % 3600) / 60)
  if (hrs > 0) {
    return mins > 0 ? `${hrs}h ${mins}m` : `${hrs}h`
  }
  return `${Math.max(1, mins)}m`
}

export function probeAudioDuration(url: string): Promise<number> {
  return new Promise((resolve, reject) => {
    const audio = new Audio()
    audio.preload = 'metadata'

    const cleanup = () => {
      audio.onloadedmetadata = null
      audio.onerror = null
      audio.removeAttribute('src')
      audio.load()
    }

    const timer = window.setTimeout(() => {
      cleanup()
      reject(new Error('timeout'))
    }, 12000)

    audio.onloadedmetadata = () => {
      window.clearTimeout(timer)
      const duration = audio.duration
      cleanup()
      if (Number.isFinite(duration) && duration > 0) resolve(duration)
      else reject(new Error('invalid duration'))
    }

    audio.onerror = () => {
      window.clearTimeout(timer)
      cleanup()
      reject(new Error('load error'))
    }

    audio.src = url
  })
}

export async function probeChaptersDurations(
  chapters: Array<{ id: string; audio: string }>,
  onUpdate: (id: string, seconds: number) => void,
  concurrency = 4,
): Promise<void> {
  const pending = chapters.filter((chapter) => {
    const cached = getCachedDuration(chapter.id)
    if (cached) {
      onUpdate(chapter.id, cached)
      return false
    }
    return Boolean(chapter.audio)
  })

  let index = 0

  async function worker() {
    while (index < pending.length) {
      const current = pending[index++]
      if (!current) break
      try {
        const seconds = await probeAudioDuration(current.audio)
        setCachedDuration(current.id, seconds)
        onUpdate(current.id, seconds)
      } catch {
        /* leave as unknown */
      }
    }
  }

  const workers = Array.from(
    { length: Math.min(concurrency, Math.max(1, pending.length)) },
    () => worker(),
  )
  await Promise.all(workers)
}
