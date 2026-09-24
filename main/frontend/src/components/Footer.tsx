import { Link } from 'react-router-dom'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="relative z-30 mt-auto border-t border-white/5 bg-navy-950"
      data-testid="site-footer"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-12 text-center sm:px-6 lg:px-8">
        <p
          className="font-playfair text-2xl text-text-heading"
          data-testid="footer-brand"
        >
          Audiobooks <span className="text-gold-300/60">&amp;</span> Ebooks
        </p>
        <p
          className="mt-2 max-w-md text-sm leading-relaxed text-text-muted"
          data-testid="footer-tagline"
        >
          Stories that sound alive — and pages you can open anytime. Classics to
          listen to or read, wherever you are.
        </p>
        <nav
          className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-text-muted"
          aria-label="Footer"
        >
          <Link to="/audiobooks" className="transition-colors hover:text-gold-200">
            Audiobooks
          </Link>
          <Link to="/ebooks" className="transition-colors hover:text-gold-200">
            Ebooks
          </Link>
          <Link to="/mix" className="transition-colors hover:text-gold-200">
            Mix
          </Link>
        </nav>
        <p
          className="mt-8 text-xs text-text-muted/70"
          data-testid="footer-copyright"
        >
          © {year} Audiobooks &amp; Ebooks.
        </p>
      </div>
    </footer>
  )
}
