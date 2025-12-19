import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { getSongsModule } from '../service/songs'

export interface SongsItem {
  id: string
  img: string
  type: string
  viewCount: string
  description: string
  title: string
}

interface IState {
  songsList: SongsItem[]
}

const initialState: IState = {
  songsList: [],
}

export const fetchSongsDataAction = createAsyncThunk(
  'fetch-songs',
  (_, { dispatch }) => {
    getSongsModule().then((res) => {
      dispatch(changeSongsListAction(res))
    })
  }
)

const SongsStore = createSlice({
  name: 'songs',
  initialState,
  reducers: {
    changeSongsListAction(state, { payload }) {
      state.songsList = payload
    },
  },
  extraReducers: (builder) => {
    // builder.addCase(fetchSongsDataAction.fulfilled, (state, { payload }) => {
    //   state.songsList = payload
    // })
  },
})

export const { changeSongsListAction } = SongsStore.actions
export default SongsStore.reducer
