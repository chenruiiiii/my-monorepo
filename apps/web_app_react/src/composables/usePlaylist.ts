import { useAppDispatch } from '@/stores'
import { addToPlaylist, setPlaylist } from '@/stores/modules/player'

export interface SongData {
  id: string
  title: string
  artist?: string
  singer?: string
  coverUrl?: string
  cover?: string
  url?: string
  currentProgress?: number
  currentTime?: string
  totalTime?: string
  currentVolume?: number
  lirics:string,
}

export const usePlaylist = () => {
  const dispatch = useAppDispatch()

  const addSongToPlaylist = (item: any) => {
    const songData: SongData = {
      id: item.id,
      title: item.title,
      artist: item.singer || item.artist,
      coverUrl: item.cover || '',
      url: item.url,
      currentProgress: 0,
      currentTime: '00:00',
      totalTime: item.duration || '00:00',
      currentVolume: 60,
      lirics: item.lirics || '<div>暂无歌词</div>',
    }
    dispatch(addToPlaylist(songData))
  }

  const addSongsToPlaylist = (songs: any[]) => {
    if (songs && songs.length > 0) {
      songs.forEach(item => {
        const songData: SongData = {
          id: item.id,
          title: item.title,
          artist: item.singer || item.artist,
          coverUrl: item.cover || '',
          url: item.url,
          currentProgress: 0,
          currentTime: '00:00',
          totalTime: item.duration || '00:00',
          currentVolume: 60,
          lirics: item.lirics || '<div>暂无歌词</div>',
        }
        dispatch(addToPlaylist(songData))
      })
    }
  }

  const replacePlaylist = (songs: any[]) => {
    const songList = songs.map(item => ({
      id: item.id,
      title: item.title,
      artist: item.singer || item.artist,
      coverUrl: item.cover || '',
      url: item.url,
      currentProgress: 0,
      currentTime: '00:00',
      totalTime: item.duration || '00:00',
      currentVolume: 60,
      lirics: item.lirics || '<div>暂无歌词</div>',
    }))
    dispatch(setPlaylist(songList))
  }

  return {
    addSongToPlaylist,
    addSongsToPlaylist,
    replacePlaylist
  }
}
