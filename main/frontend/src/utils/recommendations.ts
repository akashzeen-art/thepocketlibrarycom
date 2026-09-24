import {
  audiobooks,
  getAudiobookById,
  type Audiobook,
} from '@/data/audiobooks'
import { ebooks, getEbookById, type Ebook } from '@/data/ebooks'
import {
  getAudiobookForEbook,
  getEbookForAudiobook,
} from '@/utils/crossFormat'
import { getListeningState, getReadingState } from '@/utils/storage'

export type RecKind = 'audiobook' | 'ebook'

export interface Recommendation {
  kind: RecKind
  id: string
  title: string
  author: string
  cover: string
  href: string
  reason: string
  score: number
  audiobook?: Audiobook
  ebook?: Ebook
}

export interface RecommendationBundle {
  listeningSeed: Audiobook | null
  readingSeed: Ebook | null
  fromListening: Recommendation[]
  fromReading: Recommendation[]
}

function excludeIds(seedAudioId?: string, seedEbookId?: string) {
  const ids = new Set<string>()
  if (seedAudioId) ids.add(`audio:${seedAudioId}`)
  if (seedEbookId) ids.add(`ebook:${seedEbookId}`)
  return ids
}

function audioHref(book: Audiobook): string {
  return getEbookForAudiobook(book)
    ? `/choose/audio/${book.id}`
    : `/audiobook/${book.id}`
}

function ebookHref(book: Ebook): string {
  return getAudiobookForEbook(book)
    ? `/choose/ebook/${book.id}`
    : `/ebook/${book.id}`
}

function scoreAudiobook(
  candidate: Audiobook,
  seed: Audiobook,
): { score: number; reason: string } | null {
  if (candidate.id === seed.id) return null

  let score = 0
  let reason = 'More for you'

  if (candidate.category === seed.category) {
    score += 50
    reason = `More ${seed.category}`
  }
  if (
    candidate.author &&
    seed.author &&
    candidate.author.toLowerCase() === seed.author.toLowerCase()
  ) {
    score += 40
    reason = `More by ${seed.author}`
  }
  if (candidate.featured) score += 5
  if (candidate.recentlyAdded) score += 3

  if (score < 40) return null
  return { score, reason }
}

/** Ebooks with a cross-format twin in the same category as the seed audiobook. */
function ebookMatchesCategory(ebook: Ebook, category: string): boolean {
  const twin = getAudiobookForEbook(ebook)
  return Boolean(twin && twin.category === category)
}

function pushUnique(
  list: Recommendation[],
  seen: Set<string>,
  item: Recommendation,
  limit: number,
) {
  const key = `${item.kind}:${item.id}`
  if (seen.has(key) || list.length >= limit) return
  seen.add(key)
  list.push(item)
}

function recommendationsFromListening(
  seed: Audiobook,
  limit: number,
  seen: Set<string>,
): Recommendation[] {
  const out: Recommendation[] = []

  const twinEbook = getEbookForAudiobook(seed)
  if (twinEbook) {
    pushUnique(
      out,
      seen,
      {
        kind: 'ebook',
        id: twinEbook.id,
        title: twinEbook.title,
        author: twinEbook.author,
        cover: twinEbook.cover || seed.cover,
        href: `/ebook/${twinEbook.id}`,
        reason: 'Also as ebook',
        score: 100,
        ebook: twinEbook,
      },
      limit,
    )
  }

  const scored = audiobooks
    .map((book) => {
      const result = scoreAudiobook(book, seed)
      if (!result) return null
      return { book, ...result }
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)
    .sort((a, b) => b.score - a.score || a.book.title.localeCompare(b.book.title))

  for (const { book, score, reason } of scored) {
    pushUnique(
      out,
      seen,
      {
        kind: 'audiobook',
        id: book.id,
        title: book.title,
        author: book.author,
        cover: book.cover,
        href: audioHref(book),
        reason,
        score,
        audiobook: book,
      },
      limit,
    )
  }

  for (const ebook of ebooks) {
    if (!ebookMatchesCategory(ebook, seed.category)) continue
    if (twinEbook && ebook.id === twinEbook.id) continue
    pushUnique(
      out,
      seen,
      {
        kind: 'ebook',
        id: ebook.id,
        title: ebook.title,
        author: ebook.author,
        cover: ebook.cover || '',
        href: ebookHref(ebook),
        reason: `Read more ${seed.category}`,
        score: 45,
        ebook,
      },
      limit,
    )
  }

  return out
}

function recommendationsFromReading(
  seed: Ebook,
  limit: number,
  seen: Set<string>,
): Recommendation[] {
  const out: Recommendation[] = []
  const twinAudio = getAudiobookForEbook(seed)
  const category = twinAudio?.category

  if (twinAudio) {
    pushUnique(
      out,
      seen,
      {
        kind: 'audiobook',
        id: twinAudio.id,
        title: twinAudio.title,
        author: twinAudio.author,
        cover: twinAudio.cover,
        href: `/audiobook/${twinAudio.id}`,
        reason: 'Also as audiobook',
        score: 100,
        audiobook: twinAudio,
      },
      limit,
    )

    const relatedAudio = audiobooks
      .filter((b) => b.id !== twinAudio.id && b.category === twinAudio.category)
      .sort((a, b) => {
        const af = (a.featured ? 1 : 0) + (a.recentlyAdded ? 1 : 0)
        const bf = (b.featured ? 1 : 0) + (b.recentlyAdded ? 1 : 0)
        return bf - af || a.title.localeCompare(b.title)
      })

    for (const book of relatedAudio) {
      pushUnique(
        out,
        seen,
        {
          kind: 'audiobook',
          id: book.id,
          title: book.title,
          author: book.author,
          cover: book.cover,
          href: audioHref(book),
          reason: `More ${twinAudio.category} to hear`,
          score: 55,
          audiobook: book,
        },
        limit,
      )
    }
  }

  if (category) {
    for (const ebook of ebooks) {
      if (ebook.id === seed.id) continue
      if (!ebookMatchesCategory(ebook, category)) continue
      pushUnique(
        out,
        seen,
        {
          kind: 'ebook',
          id: ebook.id,
          title: ebook.title,
          author: ebook.author,
          cover: ebook.cover || '',
          href: ebookHref(ebook),
          reason: `More ${category} to read`,
          score: 48,
          ebook,
        },
        limit,
      )
    }
  }

  return out
}

/**
 * Build personalized rows from current listening + last-opened ebook.
 * `liveAudiobookId` prefers the in-player title when available.
 */
export function getRecommendationBundle(
  liveAudiobookId?: string | null,
  perRow = 8,
): RecommendationBundle {
  const savedListen = getListeningState()
  const listeningId = liveAudiobookId || savedListen?.audiobookId
  const listeningSeed = listeningId ? getAudiobookById(listeningId) ?? null : null

  const savedRead = getReadingState()
  const readingSeed = savedRead ? getEbookById(savedRead.ebookId) ?? null : null

  const seen = excludeIds(listeningSeed?.id, readingSeed?.id)
  // Don't recommend the reading ebook's audio twin as "from listening" duplicate noise
  // — still allow it in fromReading as "Also as audiobook"

  const fromListening = listeningSeed
    ? recommendationsFromListening(listeningSeed, perRow, seen)
    : []

  const fromReading = readingSeed
    ? recommendationsFromReading(readingSeed, perRow, new Set(seen))
    : []

  return { listeningSeed, readingSeed, fromListening, fromReading }
}
