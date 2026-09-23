import { Outlet } from 'react-router-dom'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { AudioPlayer } from '@/components/AudioPlayer'
import { ScrollToTop } from '@/components/ScrollToTop'
import { AudiobookPreloader } from '@/components/AudiobookPreloader'
import { useAudioPlayer } from '@/context/AudioPlayerContext'
import { cn } from '@/utils/cn'

export function Layout() {
  const { currentChapter } = useAudioPlayer()
  const playerOpen = Boolean(currentChapter)

  return (
    <div className="flex min-h-svh flex-col" data-testid="app-layout">
      <AudiobookPreloader />
      <ScrollToTop />
      <Header />
      <main
        className={cn('relative z-10 flex-1', playerOpen && 'pb-28 md:pb-32')}
        data-testid="main-content"
      >
        <Outlet />
      </main>
      <Footer />
      <AudioPlayer />
    </div>
  )
}
