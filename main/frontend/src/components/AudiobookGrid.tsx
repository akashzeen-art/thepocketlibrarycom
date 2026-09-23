import type { Audiobook } from '@/data/audiobooks'
import { AudiobookCard } from '@/components/AudiobookCard'
import { EmptyState } from '@/components/EmptyState'
import { cn } from '@/utils/cn'

interface AudiobookGridProps {
  audiobooks: Audiobook[]
  className?: string
  emptyTitle?: string
  emptyDescription?: string
  emptyTestId?: string
}

export function AudiobookGrid({
  audiobooks,
  className,
  emptyTitle = 'No audiobooks found',
  emptyDescription = 'Try a different search or category.',
  emptyTestId = 'no-audiobooks-found-message',
}: AudiobookGridProps) {
  if (audiobooks.length === 0) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
        data-testid={emptyTestId}
      />
    )
  }

  return (
    <div
      className={cn(
        'grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6',
        className,
      )}
      data-testid="audiobook-grid"
    >
      {audiobooks.map((book) => (
        <AudiobookCard key={book.id} audiobook={book} />
      ))}
    </div>
  )
}
