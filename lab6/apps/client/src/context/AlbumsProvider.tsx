import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'

import { AlbumsContext } from './albumsContext'
import { createAlbum, fetchAlbums, uploadImage } from '../api/albums'

import type { Album } from '../types'

export const AlbumsProvider = ({ children }: { children: ReactNode }) => {
  const [albums, setAlbums] = useState<Album[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    fetchAlbums()
      .then(setAlbums)
      .catch(() => setError('Не удалось загрузить альбомы. Проверьте, что сервер запущен.'))
      .finally(() => setLoading(false))
  }, [attempt])

  const reload = () => {
    setError('')
    setLoading(true)
    setAttempt((value) => value + 1)
  }

  const addAlbum = async (title: string) => {
    const album = await createAlbum(title)

    setAlbums((list) => [...list, album])
  }

  const addImage = async (albumId: string, title: string, file: File) => {
    const image = await uploadImage(albumId, title, file)

    setAlbums((list) => list.map((album) => album.id === albumId
      ? { ...album, coverUrl: album.coverUrl || image.src, images: [...album.images, image] }
      : album))
  }

  return (
    <AlbumsContext.Provider value={{ albums, loading, error, reload, addAlbum, addImage }}>
      {children}
    </AlbumsContext.Provider>
  )
}
