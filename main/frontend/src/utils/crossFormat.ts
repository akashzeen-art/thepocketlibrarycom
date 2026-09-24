import { audiobooks, type Audiobook } from '@/data/audiobooks'
import { ebooks, type Ebook } from '@/data/ebooks'

export function normalizeTitle(title: string): string {
  return title
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export interface CrossFormatMatch {
  key: string
  audiobook: Audiobook
  ebook: Ebook
}

const ebookByKey = new Map<string, Ebook>()
for (const book of ebooks) {
  const key = normalizeTitle(book.title)
  if (!ebookByKey.has(key)) ebookByKey.set(key, book)
}

const audioByKey = new Map<string, Audiobook>()
for (const book of audiobooks) {
  const key = normalizeTitle(book.title)
  if (!audioByKey.has(key)) audioByKey.set(key, book)
}

/** Exact title match between audiobook and ebook catalogs. */
export function getEbookForAudiobook(audiobook: Audiobook): Ebook | undefined {
  return ebookByKey.get(normalizeTitle(audiobook.title))
}

export function getAudiobookForEbook(ebook: Ebook): Audiobook | undefined {
  return audioByKey.get(normalizeTitle(ebook.title))
}

export function getCrossFormatByAudioId(id: string): CrossFormatMatch | undefined {
  const audiobook = audiobooks.find((b) => b.id === id)
  if (!audiobook) return undefined
  const ebook = getEbookForAudiobook(audiobook)
  if (!ebook) return undefined
  return { key: normalizeTitle(audiobook.title), audiobook, ebook }
}

export function getCrossFormatByEbookId(id: string): CrossFormatMatch | undefined {
  const ebook = ebooks.find((b) => b.id === id)
  if (!ebook) return undefined
  const audiobook = getAudiobookForEbook(ebook)
  if (!audiobook) return undefined
  return { key: normalizeTitle(ebook.title), audiobook, ebook }
}

/** All titles available as both audiobook and ebook. */
export function getAllCrossFormatMatches(): CrossFormatMatch[] {
  const matches: CrossFormatMatch[] = []
  for (const audiobook of audiobooks) {
    const ebook = getEbookForAudiobook(audiobook)
    if (!ebook) continue
    matches.push({
      key: normalizeTitle(audiobook.title),
      audiobook,
      ebook,
    })
  }
  return matches.sort((a, b) => a.audiobook.title.localeCompare(b.audiobook.title))
}
