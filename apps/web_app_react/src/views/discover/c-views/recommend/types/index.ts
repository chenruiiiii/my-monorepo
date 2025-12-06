export interface BannerItem {
  id: string
  img: string
  title: string
}

export interface HotRecommendItem {
  id: string
  img: string
  description: string
  type: string
  viewCount: string
  title?: string
}

export interface NewAlbum {
  id: string
  artist: string
  cover: string
  title: string
}
