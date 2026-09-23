export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="relative z-10 mt-auto border-t border-white/5 bg-navy-950"
      data-testid="site-footer"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-12 text-center sm:px-6 lg:px-8">
        <p
          className="font-playfair text-2xl text-text-heading"
          data-testid="footer-brand"
        >
          Audiobooks
        </p>
        <p
          className="mt-2 max-w-md text-sm leading-relaxed text-text-muted"
          data-testid="footer-tagline"
        >
          Stories that sound alive — a cinematic library of classics and
          favorites you can play anywhere.
        </p>
        <p
          className="mt-8 text-xs text-text-muted/70"
          data-testid="footer-copyright"
        >
          © {year} Audiobooks.
        </p>
      </div>
    </footer>
  )
}
