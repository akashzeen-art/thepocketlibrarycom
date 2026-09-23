import { Link, useSearchParams } from 'react-router-dom'
import { cn } from '@/utils/cn'

interface CategoryFilterProps {
  categories: string[]
  activeCategory?: string | null
  className?: string
  basePath?: 'query' | 'route'
}

export function CategoryFilter({
  categories,
  activeCategory = null,
  className,
  basePath = 'route',
}: CategoryFilterProps) {
  const [searchParams] = useSearchParams()
  const q = searchParams.get('q')

  const allTo =
    basePath === 'query'
      ? q
        ? `/audiobooks?q=${encodeURIComponent(q)}`
        : '/audiobooks'
      : '/audiobooks'

  return (
    <nav
      aria-label="Filter by category"
      className={cn(
        'flex flex-wrap gap-2',
        className,
      )}
      data-testid="category-filter"
    >
      <Link
        to={allTo}
        data-testid="category-filter-all"
        className={cn(
          'rounded-full border px-4 py-1.5 text-sm transition-colors',
          !activeCategory
            ? 'border-gold-400/60 bg-amber-soft text-gold-200'
            : 'border-white/10 text-text-muted hover:border-gold-400/40 hover:text-gold-200',
        )}
      >
        All
      </Link>
      {categories.map((category) => {
        const isActive =
          activeCategory?.toLowerCase() === category.toLowerCase()
        let to: string
        if (basePath === 'route') {
          to = `/category/${encodeURIComponent(category.toLowerCase())}`
        } else {
          const params = new URLSearchParams()
          if (q) params.set('q', q)
          params.set('category', category)
          to = `/audiobooks?${params.toString()}`
        }

        return (
          <Link
            key={category}
            to={to}
            data-testid={`category-filter-${category.toLowerCase().replace(/\s+/g, '-')}`}
            className={cn(
              'rounded-full border px-4 py-1.5 text-sm transition-colors',
              isActive
                ? 'border-gold-400/60 bg-amber-soft text-gold-200'
                : 'border-white/10 text-text-muted hover:border-gold-400/40 hover:text-gold-200',
            )}
          >
            {category}
          </Link>
        )
      })}
    </nav>
  )
}
