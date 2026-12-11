import type { ReactNode } from 'react'

import { Button } from '@image-host/ui'

import { useAlbums } from '../context/albumsContext'

const AlbumsGate = ({ children }: { children: ReactNode }) => {
  const { loading, error, reload } = useAlbums()

  if (loading) {
    return <p className="status">Загрузка…</p>
  }

  if (error) {
    return (
      <div className="status" role="alert">
        <p>{error}</p>
        <Button label="Повторить" onClick={reload} />
      </div>
    )
  }

  return <>{children}</>
}

export default AlbumsGate
