import { useEffect, useMemo, useState } from 'react'
import type { Chapter } from '@/data/audiobooks'
import {
  formatDurationLabel,
  formatTotalDuration,
  probeChaptersDurations,
} from '@/utils/audioDuration'

export function useChapterDurations(chapters: Chapter[]) {
  const [secondsById, setSecondsById] = useState<Record<string, number>>({})

  const chapterKey = useMemo(
    () => chapters.map((c) => c.id).join('|'),
    [chapters],
  )

  useEffect(() => {
    let cancelled = false

    setSecondsById({})

    void probeChaptersDurations(chapters, (id, seconds) => {
      if (cancelled) return
      setSecondsById((prev) => {
        if (prev[id] === seconds) return prev
        return { ...prev, [id]: seconds }
      })
    })

    return () => {
      cancelled = true
    }
    // chapterKey captures identity of the chapter set
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapterKey])

  const labels = useMemo(() => {
    const map: Record<string, string> = {}
    for (const chapter of chapters) {
      const seconds = secondsById[chapter.id]
      if (seconds && seconds > 0) {
        map[chapter.id] = formatDurationLabel(seconds)
      } else if (chapter.duration && chapter.duration !== '—') {
        map[chapter.id] = chapter.duration
      }
    }
    return map
  }, [chapters, secondsById])

  const totalSeconds = useMemo(() => {
    let sum = 0
    let counted = 0
    for (const chapter of chapters) {
      const seconds = secondsById[chapter.id]
      if (seconds && seconds > 0) {
        sum += seconds
        counted += 1
      }
    }
    return { sum, counted, complete: counted === chapters.length && counted > 0 }
  }, [chapters, secondsById])

  return {
    labels,
    totalLabel: totalSeconds.sum > 0 ? formatTotalDuration(totalSeconds.sum) : '',
    loadedCount: totalSeconds.counted,
    allLoaded: totalSeconds.complete,
  }
}
