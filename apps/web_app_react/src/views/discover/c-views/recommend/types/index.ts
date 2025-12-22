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
  songList?: any[]
}

export interface NewAlbum {
  id: string
  artist: string
  cover: string
  title: string
}

export interface Song {
  id: string
  title: string
}

export interface HomeRankingItem {
  id: string
  title: string
  coverImg: string
  songs: Song[]
}
