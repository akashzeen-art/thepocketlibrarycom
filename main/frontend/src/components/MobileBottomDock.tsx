import { BookOpen, Headphones, Home } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { cn } from '@/utils/cn'

const items = [
  {
    to: '/',
    label: 'Home',
    Icon: Home,
    end: true,
    testId: 'mobile-dock-home',
  },
  {
    to: '/ebooks',
    label: 'Read Anywhere',
    Icon: BookOpen,
    end: false,
    testId: 'mobile-dock-read',
  },
  {
    to: '/audiobooks',
    label: 'Listen On the Go',
    Icon: Headphones,
    end: false,
    testId: 'mobile-dock-listen',
  },
] as const

interface MobileBottomDockProps {
  /** Lift above the fixed audio player when a chapter is playing */
  raised?: boolean
}

export function MobileBottomDock({ raised = false }: MobileBottomDockProps) {
  return (
    <nav
      aria-label="Quick access"
      data-testid="mobile-bottom-dock"
      className={cn(
        'fixed inset-x-0 z-40 border-t border-white/10 bg-navy-900/95 shadow-[0_-8px_28px_rgba(0,0,0,0.45)] backdrop-blur-xl md:hidden',
        'rounded-t-2xl pb-[max(0.5rem,env(safe-area-inset-bottom))]',
        raised ? 'bottom-24' : 'bottom-0',
      )}
    >
      <div className="mx-auto flex w-full items-stretch justify-between gap-2 px-4 pt-2">
        {items.map(({ to, label, Icon, end, testId }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            data-testid={testId}
            className={({ isActive }) =>
              cn(
                'group flex min-w-0 flex-1 flex-col items-center gap-1 rounded-lg px-1.5 py-1.5 transition-colors',
                isActive
                  ? 'bg-gold-400/10'
                  : 'hover:bg-white/[0.03] active:bg-white/5',
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className={cn(
                    'h-5 w-5 stroke-[1.75] text-gold-400 transition-transform group-active:scale-95',
                    isActive && 'drop-shadow-[0_0_8px_rgba(212,168,75,0.4)]',
                  )}
                  aria-hidden
                />
                <span className="text-center text-[10px] font-medium leading-tight text-text-heading">
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
