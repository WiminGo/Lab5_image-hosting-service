export interface Image {
  id: string
  albumId: string
  title: string
  src: string
}

export interface Album {
  id: string
  title: string
  coverUrl: string
  images: Image[]
}
