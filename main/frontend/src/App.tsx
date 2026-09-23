import { Route, Routes } from 'react-router-dom'
import { Layout } from '@/components/Layout'
import { Home } from '@/pages/Home'
import { Audiobooks } from '@/pages/Audiobooks'
import { AudiobookDetail } from '@/pages/AudiobookDetail'
import { Category } from '@/pages/Category'
import { NotFound } from '@/pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="audiobooks" element={<Audiobooks />} />
        <Route path="audiobook/:id" element={<AudiobookDetail />} />
        <Route path="category/:category" element={<Category />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
