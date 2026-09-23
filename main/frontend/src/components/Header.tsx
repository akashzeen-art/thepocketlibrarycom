import { Headphones, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/cn'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'text-sm font-medium transition-colors hover:text-gold-200',
    isActive ? 'text-gold-300' : 'text-text-muted',
  )

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header
      className="sticky top-0 z-40 border-b border-white/5 bg-navy-950/85 backdrop-blur-xl"
      data-testid="site-header"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group flex items-center gap-2.5"
          data-testid="header-home-link"
          aria-label="Audiobooks home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-400/15 text-gold-300 ring-1 ring-gold-400/25 transition-colors group-hover:bg-gold-400/25">
            <Headphones className="h-4 w-4" aria-hidden />
          </span>
          <span className="font-playfair text-xl tracking-wide text-text-heading transition-colors group-hover:text-gold-200">
            Audiobooks
          </span>
        </Link>

        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Primary"
          data-testid="header-desktop-nav"
        >
          <NavLink
            to="/"
            end
            className={navLinkClass}
            data-testid="header-home-nav-link"
          >
            Home
          </NavLink>
          <NavLink
            to="/audiobooks"
            className={navLinkClass}
            data-testid="header-audiobooks-link"
          >
            Library
          </NavLink>
        </nav>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          data-testid="header-mobile-menu-button"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-white/5 px-4 py-4 md:hidden"
          aria-label="Mobile"
          data-testid="header-mobile-nav"
        >
          <div className="flex flex-col gap-3">
            <NavLink
              to="/"
              end
              className={navLinkClass}
              onClick={() => setOpen(false)}
              data-testid="header-mobile-home-link"
            >
              Home
            </NavLink>
            <NavLink
              to="/audiobooks"
              className={navLinkClass}
              onClick={() => setOpen(false)}
              data-testid="header-mobile-audiobooks-link"
            >
              Library
            </NavLink>
          </div>
        </nav>
      ) : null}
    </header>
  )
}
