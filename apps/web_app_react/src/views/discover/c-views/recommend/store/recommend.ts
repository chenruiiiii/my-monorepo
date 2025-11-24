import { PersonalizedWrapper } from './../c-cnps/personalized/style'
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { getHotRecommendApi, getPersonalizedApi, getRecommendApi } from '../service/recommend'
import { BannerItem, HotRecommendItem } from '../types'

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
})

interface IInitialState {
  banners: BannerItem[]
  hotRecommendList: HotRecommendItem[]
  personalizedList: HotRecommendItem[]
}

const initialState: IInitialState = {
  banners: [],
  hotRecommendList: [],
  personalizedList: [],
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

export const { changeBannersAction, changeHotRecommendListAction, changePersonalizedAction } =
  recommendSlice.actions
export default recommendSlice.reducer
