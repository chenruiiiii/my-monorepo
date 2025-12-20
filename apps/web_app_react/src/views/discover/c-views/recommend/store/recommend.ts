import { PersonalizedWrapper } from './../c-cnps/personalized/style'
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import {
  getHomeRankingApi,
  getHotRecommendApi,
  getHotStreamersApi,
  getNewAlbumListApi,
  getPersonalizedApi,
  getRecommendApi,
  getResidentSingersApi,
} from '../service/recommend'
import { BannerItem, HotRecommendItem, NewAlbum, HomeRankingItem } from '../types'
import { Singer } from '@/types/modules'

export const fetchRecommendDataAction = createAsyncThunk('fetch-data', (_, { dispatch }) => {
  // _  表示传参
  getRecommendApi().then((res) => {
    dispatch(changeBannersAction(res))
  })
  getHotRecommendApi().then((res) => {
    dispatch(changeHotRecommendListAction(res))
  })
  getPersonalizedApi().then((res) => {
    dispatch(changePersonalizedAction(res))
  })
  getNewAlbumListApi().then((res) => {
    dispatch(changeNewAlbumAction(res))
  })
  getResidentSingersApi().then((res) => {
    dispatch(changeResidentSingersAction(res))
  })
  getHotStreamersApi().then((res) => {
    dispatch(changeHotStreamersAction(res))
  })
  getHomeRankingApi().then((res) => {
    console.log(res.list)

    dispatch(changeHotStreamersAction(res.list))
  })
})

interface IInitialState {
  banners: BannerItem[]
  hotRecommendList: HotRecommendItem[]
  personalizedList: HotRecommendItem[]
  newAlbumList: NewAlbum[]
  residentSingers: Singer[]
  hotStreamers: Singer[]
  homeRanking: HomeRankingItem[]
}

const initialState: IInitialState = {
  banners: [],
  hotRecommendList: [],
  personalizedList: [],
  newAlbumList: [],
  residentSingers: [],
  hotStreamers: [],
  homeRanking: [],
}

const recommendSlice = createSlice({
  name: 'recommend',
  initialState,
  reducers: {
    changeBannersAction(state, { payload }) {
      state.banners = payload
      console.log(2, state.banners)
    },
    changeHotRecommendListAction(state, { payload }) {
      state.hotRecommendList = payload
      console.log(3, state.hotRecommendList)
    },
    changePersonalizedAction(state, { payload }) {
      state.personalizedList = payload
    },
    changeNewAlbumAction(state, { payload }) {
      state.newAlbumList = payload
    },
    changeResidentSingersAction(state, { payload }) {
      state.residentSingers = payload
    },
    changeHotStreamersAction(state, { payload }) {
      state.hotStreamers = payload
    },
    changeHomeRankingAction(state, { payload }) {
      state.homeRanking = payload
    },
  },
  extraReducers: (builder) => {
    // builder.addCase(fetchRecommendDataAction.pending, (state, { payload }) => {
    //   // loading
    // }).addCase(fetchRecommendDataAction.fulfilled, (state, { payload }) => {
    //   // success  dispatch数据
    //   state.banners = payload
    // }).addCase(fetchRecommendDataAction.rejected, (state, { payload }) => {
    //   // 处理失败请求
    // })
  },
})

export const {
  changeNewAlbumAction,
  changeBannersAction,
  changeHotRecommendListAction,
  changePersonalizedAction,
  changeResidentSingersAction,
  changeHotStreamersAction,
} = recommendSlice.actions
export default recommendSlice.reducer
