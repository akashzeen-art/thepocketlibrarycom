import { Route, Routes } from 'react-router-dom'
import { Layout } from '@/components/Layout'
import { Home } from '@/pages/Home'
import { Audiobooks } from '@/pages/Audiobooks'
import { AudiobookDetail } from '@/pages/AudiobookDetail'
import { Category } from '@/pages/Category'
import { Ebooks } from '@/pages/Ebooks'
import { EbookReader } from '@/pages/EbookReader'
import { FormatChoicePage } from '@/pages/FormatChoicePage'
import { Favorites } from '@/pages/Favorites'
import { Mix } from '@/pages/Mix'
import { NotFound } from '@/pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="audiobooks" element={<Audiobooks />} />
        <Route path="audiobook/:id" element={<AudiobookDetail />} />
        <Route path="category/:category" element={<Category />} />
        <Route path="ebooks" element={<Ebooks />} />
        <Route path="ebook/:id" element={<EbookReader />} />
        <Route path="favorites" element={<Favorites />} />
        <Route path="mix" element={<Mix />} />
        <Route path="choose/:source/:id" element={<FormatChoicePage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
