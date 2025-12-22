import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { getAllRankingTypesApi, getRankingDetailApi } from '../services'
import { TypeItem } from '../types'

interface Types {
  _id: string
  name: string
  typeList: TypeItem[]
}

interface IState {
  list: Types[]
  rankingDetail: {
    id: string
    title: string
    updateTime: string
    updateFrequency: string
    coverImg: string
    stats: {
      collection: string
      share: string
      comment: string
    }
    songList: Array<{
      id: string
      rank: number
      status: string
      title: string
      alias: string
      duration: string
      singer: string
      cover: string
      delta?: number
    }>
  } | null
}

const initialState: IState = {
  list: [],
  rankingDetail: null,
}

export const fetchRankingDataAction = createAsyncThunk('fetch-ranking', (_, { dispatch }) => {
  
  getAllRankingTypesApi().then((res) => {
    dispatch(changeListAction(res.list))
  })
})

export const fetchRankingDetailAction = createAsyncThunk(
  'fetch-ranking-detail',
  (id: string, { dispatch }) => {
  console.log(2);
    getRankingDetailApi(id).then((res) => {
      dispatch(changeRankingDetailAction(res))
    })
  },
)

const RankingStore = createSlice({
  name: 'ranking',
  initialState,
  reducers: {
    changeListAction(state, { payload }) {
      state.list = payload
    },
    changeRankingDetailAction(state, { payload }) {
      state.rankingDetail = payload
    },
  },
  extraReducers: (builder) => {
    // builder.addCase(fetchRankingTypesAction.fulfilled, (state, { payload }) => {
    //   state.list = payload
    // })
  },
})

export const { changeListAction, changeRankingDetailAction } = RankingStore.actions
export default RankingStore.reducer
