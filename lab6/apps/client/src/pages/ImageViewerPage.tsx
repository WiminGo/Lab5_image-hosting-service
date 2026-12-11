import { Button } from '@image-host/ui'
import { useParams, useNavigate } from 'react-router-dom'

import NotFoundPage from './NotFoundPage'
import { useAlbums } from '../context/albumsContext'

const ImageViewerPage = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { albums } = useAlbums()
  const image = albums.flatMap((album) => album.images).find((item) => item.id === id)

  if (!image) {
    return <NotFoundPage message="Изображение не найдено" />
  }

  return (
    <>
      <h1 className="page-title">{image.title}</h1>
      <div className="image-viewer">
        <img src={image.src} alt={image.title} />
        <div style={{ marginTop: '20px' }}>
          <Button label="Назад к альбому" onClick={() => navigate(`/album/${image.albumId}`)} />
        </div>
      </div>
    </>
  )
}

export default ImageViewerPage
