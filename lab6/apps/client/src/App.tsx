import { Header } from '@image-host/ui'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'

import AlbumsGate from './components/AlbumsGate'
import AlbumPage from './pages/AlbumPage'
import HomePage from './pages/HomePage'
import ImageViewerPage from './pages/ImageViewerPage'
import NotFoundPage from './pages/NotFoundPage'
import UploadPage from './pages/UploadPage'

function App() {
  const navigate = useNavigate()

  return (
    <div className="app">
      <Header title="Image Hosting" onLogoClick={() => navigate('/')}>
        <Link to="/">Альбомы</Link>
        <Link to="/upload">Загрузить</Link>
      </Header>
      <main className="app__content">
        <AlbumsGate>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/album/:id" element={<AlbumPage />} />
            <Route path="/upload" element={<UploadPage />} />
            <Route path="/image/:id" element={<ImageViewerPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AlbumsGate>
      </main>
    </div>
  )
}

export default App