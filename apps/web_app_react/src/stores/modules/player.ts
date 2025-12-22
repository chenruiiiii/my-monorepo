import { createSlice } from '@reduxjs/toolkit'
import { localCache } from '@/utils/cache'
interface IInitialState {
  isPlaying: boolean
  currentSong: Song | null
  songList: Song[]
  isLocked: boolean
  currentIndex: number
  volume: number
  isMuted: boolean
  isLoading: boolean
  error: string | null
  playMode: 'order' | 'single' | 'shuffle'
  currentProgress: number
  currentTime: string
  totalTime: string
  currentVolume: number
}
interface Song {
  id: string
  currentProgress: number
  currentTime: string
  totalTime: string
  currentVolume: number
  coverUrl: string
  title: string
  artist: string
  url?: string
  lirics?: string
}

const initialState: IInitialState = {
  isPlaying: false,
  currentSong: null,
  songList: [],
  isLocked: false,
  currentIndex: 0,
  volume: 60,
  isMuted: false,
  isLoading: false,
  error: null,
  playMode: 'order',
  currentProgress: 0,
  currentTime: '00:00',
  totalTime: '00:00',
  currentVolume: 60,
}

const PlayerStore = createSlice({
  name: 'player',
  initialState,
  reducers: {
    changeIsLocked(state, { payload }) {
      state.isLocked = payload
    },
    setCurrentSong(state, { payload }) {
      state.currentSong = payload
      state.isPlaying = true
      state.error = null
    },
    togglePlay(state) {
      state.isPlaying = !state.isPlaying
    },
    setVolume(state, { payload }) {
      state.volume = payload
      state.currentVolume = payload
    },
    toggleMute(state) {
      state.isMuted = !state.isMuted
    },
    setProgress(state, { payload }) {
      state.currentProgress = payload
    },
    setCurrentTime(state, { payload }) {
      state.currentTime = payload
    },
    setTotalTime(state, { payload }) {
      state.totalTime = payload
    },
    nextSong(state) {
      if (state.songList.length === 0) return
      
      if (state.playMode === 'shuffle') {
        state.currentIndex = Math.floor(Math.random() * state.songList.length)
      } else {
        state.currentIndex = (state.currentIndex + 1) % state.songList.length
      }
      
      state.currentSong = state.songList[state.currentIndex]
      state.currentProgress = 0
      state.currentTime = '00:00'
    },
    prevSong(state) {
      if (state.songList.length === 0) return
      
      state.currentIndex = state.currentIndex === 0 
        ? state.songList.length - 1 
        : state.currentIndex - 1
      
      state.currentSong = state.songList[state.currentIndex]
      state.currentProgress = 0
      state.currentTime = '00:00'
    },
    setPlayMode(state, { payload }) {
      state.playMode = payload
    },
    addToPlaylist(state, { payload }) {
      state.songList.push(payload)
      localCache.setOne('player_songList', state.songList)
    },
    removeFromPlaylist(state, { payload }) {
      state.songList = state.songList.filter(song => song.id !== payload)
      localCache.setOne('player_songList', state.songList)
    },
    setLoading(state, { payload }) {
      state.isLoading = payload
    },
    setError(state, { payload }) {
      state.error = payload
    },
    setPlaylist(state, { payload }) {
      state.songList = payload
      localCache.setOne('player_songList', state.songList)
    },
  },
})

export default PlayerStore.reducer
export const { 
  changeIsLocked, 
  setCurrentSong, 
  togglePlay,
  setVolume,
  toggleMute,
  setProgress,
  setCurrentTime,
  setTotalTime,
  nextSong,
  prevSong,
  setPlayMode,
  addToPlaylist,
  removeFromPlaylist,
  setLoading,
  setError,
  setPlaylist
} = PlayerStore.actions
