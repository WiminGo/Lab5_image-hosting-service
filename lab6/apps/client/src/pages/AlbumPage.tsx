import { Button, ImageCard } from '@image-host/ui'
import { useParams, useNavigate } from 'react-router-dom'

import NotFoundPage from './NotFoundPage'
import { useAlbums } from '../context/albumsContext'

const AlbumPage = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { albums } = useAlbums()
  const album = albums.find((item) => item.id === id)

  if (!album) {
    return <NotFoundPage message="Альбом не найден" />
  }

  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="page-title">{album.title}</h1>
          <p className="page-subtitle">
            {album.images.length} {album.images.length === 1 ? 'изображение' : 'изображений'} в этом альбоме
          </p>
        </div>
        <Button label="Загрузить в этот альбом" onClick={() => navigate(`/upload?albumId=${album.id}`)} />
      </div>
      {album.images.length === 0 && (
        <p className="status">В альбоме пока пусто. Добавьте первое изображение.</p>
      )}
      <div className="images-grid">
        {album.images.map((image) => (
          <ImageCard
            key={image.id}
            src={image.src}
            alt={image.title}
            title={image.title}
            onClick={() => navigate(`/image/${image.id}`)}
          />
        ))}
      </div>
    </>
  )
}

export default AlbumPage