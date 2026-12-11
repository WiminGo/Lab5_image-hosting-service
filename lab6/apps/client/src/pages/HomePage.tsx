import { useState } from 'react'

import { AlbumCard, Button, Input } from '@image-host/ui'
import { useNavigate } from 'react-router-dom'

import { useAlbums } from '../context/albumsContext'

const NO_COVER = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="4" height="3"%3E%3Crect width="4" height="3" fill="%23e2e8f0"/%3E%3C/svg%3E'

const HomePage = () => {
  const navigate = useNavigate()
  const { albums, addAlbum } = useAlbums()
  const [formError, setFormError] = useState('')
  const [saving, setSaving] = useState(false)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newAlbumTitle, setNewAlbumTitle] = useState('')

  const handleCreateAlbum = async () => {
    const title = newAlbumTitle.trim()

    if (!title) {
      setFormError('Введите название альбома')

      return
    }

    setSaving(true)
    setFormError('')

    try {
      await addAlbum(title)
      setNewAlbumTitle('')
      setShowCreateForm(false)
    } catch (error) {
      setFormError((error as Error).message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <div className="page-head">
        <h1 className="page-title">Мои альбомы</h1>
        <Button
          label={showCreateForm ? 'Отмена' : '+ Создать альбом'}
          onClick={() => setShowCreateForm(!showCreateForm)}
        />
      </div>
      <p className="page-subtitle">
        Организуйте ваши изображения по коллекциям
      </p>

      {showCreateForm && (
        <div className="upload-form" style={{ marginBottom: '32px' }}>
          <Input
            label="Название нового альбома"
            value={newAlbumTitle}
            onChange={setNewAlbumTitle}
            placeholder="Например: Путешествие в горы"
          />
          {formError && <p className="form-error" role="alert">{formError}</p>}
          <div className="upload-form__actions">
            <Button label="Создать" onClick={handleCreateAlbum} disabled={saving} />
          </div>
        </div>
      )}

      {albums.length === 0 && <p className="status">Пока нет ни одного альбома. Создайте первый.</p>}

      <div className="albums-grid">
        {albums.map((album) => (
          <AlbumCard
            key={album.id}
            title={album.title}
            coverUrl={album.coverUrl || NO_COVER}
            imagesCount={album.images.length}
            onClick={() => navigate(`/album/${album.id}`)}
          />
        ))}
      </div>
    </>
  )
}

export default HomePage