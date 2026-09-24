import { Navigate, useParams, useSearchParams } from 'react-router-dom'
import { FormatChoice } from '@/components/FormatChoice'
import {
  getCrossFormatByAudioId,
  getCrossFormatByEbookId,
} from '@/utils/crossFormat'

/**
 * Shown when a title exists as both audiobook + ebook.
 * /choose/audio/:id  or  /choose/ebook/:id
 */
export function FormatChoicePage() {
  const { source, id } = useParams<{ source: string; id: string }>()
  const [params] = useSearchParams()

  const match =
    source === 'audio' && id
      ? getCrossFormatByAudioId(id)
      : source === 'ebook' && id
        ? getCrossFormatByEbookId(id)
        : undefined

  if (!match) {
    if (source === 'audio' && id) return <Navigate to={`/audiobook/${id}`} replace />
    if (source === 'ebook' && id) return <Navigate to={`/ebook/${id}`} replace />
    return <Navigate to="/audiobooks" replace />
  }

  const defaultMode =
    params.get('prefer') === 'audio' || source === 'audio' ? 'audiobook' : 'ebook'

  const cover = match.audiobook.cover || match.ebook.cover || ''

  const from = params.get('from')
  const backTo =
    from === 'mix' ? '/mix' : source === 'ebook' ? '/ebooks' : '/audiobooks'
  const backLabel =
    from === 'mix'
      ? 'Back to mix'
      : source === 'ebook'
        ? 'Back to ebooks'
        : 'Back to audiobooks'

  return (
    <FormatChoice
      title={match.audiobook.title}
      author={match.audiobook.author}
      cover={cover}
      audiobook={match.audiobook}
      ebook={match.ebook}
      defaultMode={defaultMode}
      backTo={backTo}
      backLabel={backLabel}
    />
  )
}
