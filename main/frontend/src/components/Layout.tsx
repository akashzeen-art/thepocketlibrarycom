import { Outlet, useLocation } from 'react-router-dom'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { AudioPlayer } from '@/components/AudioPlayer'
import { MobileBottomDock } from '@/components/MobileBottomDock'
import { ScrollToTop } from '@/components/ScrollToTop'
import { AudiobookPreloader } from '@/components/AudiobookPreloader'
import { useAudioPlayer } from '@/context/AudioPlayerContext'
import { cn } from '@/utils/cn'

export function Layout() {
  const { currentChapter } = useAudioPlayer()
  const { pathname } = useLocation()
  const playerOpen = Boolean(currentChapter)

  // Ebook reader: hide site chrome. Format chooser keeps header + footer in flow.
  const immersive = pathname.startsWith('/ebook/')

  return (
    <div className="flex min-h-svh flex-col" data-testid="app-layout">
      <AudiobookPreloader />
      <ScrollToTop />
      {!immersive ? <Header /> : null}
      <main
        className={cn(
          'relative flex-1',
          // Mobile dock clearance; extra space when the audio player is open.
          !immersive && 'pb-24 md:pb-0',
          playerOpen && !immersive && 'pb-48 md:pb-32',
        )}
        data-testid="main-content"
      >
        <Outlet />
      </main>
      {!immersive ? <Footer /> : null}
      {!immersive ? <MobileBottomDock raised={playerOpen} /> : null}
      {!immersive ? <AudioPlayer /> : null}
    </div>
  )
}
