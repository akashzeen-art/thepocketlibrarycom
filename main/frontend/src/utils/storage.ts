export interface ListeningState {
  audiobookId: string
  chapterId: string
  position: number
  playbackRate: number
}

const STORAGE_KEY = 'audiobooks-listening-state'

export function getListeningState(): ListeningState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null

    const parsed: unknown = JSON.parse(raw)
    if (!isListeningState(parsed)) return null
    return parsed
  } catch {
    return null
  }
}

export function saveListeningState(state: ListeningState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Ignore quota / private mode errors
  }
}

export function clearListeningState(): void {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Ignore
  }
}

function isListeningState(value: unknown): value is ListeningState {
  if (typeof value !== 'object' || value === null) return false
  const v = value as Record<string, unknown>
  return (
    typeof v.audiobookId === 'string' &&
    typeof v.chapterId === 'string' &&
    typeof v.position === 'number' &&
    typeof v.playbackRate === 'number'
  )
}
