import { useDispatch } from 'react-redux'
import { setCurrentSong } from '@/stores/modules/player'
import type { HotRecommendItem } from '@/views/discover/c-views/recommend/types'

export const usePlaySong = () => {
  const dispatch = useDispatch()

  const handlePlaySong = (songData: HotRecommendItem) => {
    const song = {
      id: songData.id,
      currentProgress: 0,
      currentTime: '00:00',
      totalTime: '03:00',
      currentVolume: 0,
      coverUrl: songData.img || '',
      title: songData.title || songData.description,
      artist: songData.type || 'Unknown Artist'
    }
    
    dispatch(setCurrentSong(song))
  }

  return { handlePlaySong }
}
