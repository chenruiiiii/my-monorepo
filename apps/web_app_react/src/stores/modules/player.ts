import { createSlice } from '@reduxjs/toolkit'
interface IInitialState {
  isPlaying: boolean
  currentSong: Song | null
  songList: Song[]
  isLocked: boolean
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
}

const initialState: IInitialState = {
  isPlaying: false,
  currentSong: {
    id: '1',
    currentProgress: 0,
    currentTime: '00:00',
    totalTime: '00:00',
    currentVolume: 0,
    coverUrl: '',
    title: '',
    artist: '',
  },
  songList: [],
  isLocked: false,
}

const PlayerStore = createSlice({
  name: 'player',
  initialState,
  reducers: {
    changeIsLocked(state, { payload }) {
      console.log(1)

      state.isLocked = payload
    },
  },
})

export default PlayerStore.reducer
export const { changeIsLocked } = PlayerStore.actions
