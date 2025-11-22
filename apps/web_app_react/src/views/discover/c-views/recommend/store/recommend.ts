import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getHotRecommendApi, getRecommendApi } from "../service/recommend";

export const fetchRecommendDataAction = createAsyncThunk(
  'fetch-data',
  (_, { dispatch }) => {
    // _  表示传参
    getRecommendApi().then(res => {
      dispatch(changeBannersAction(res))
      console.log(res,0);
      
    })
    getHotRecommendApi().then(res => {
      dispatch(changeHotRecommendListAction(res))
    })
})

interface IInitialState {
  banners: any[];
  hotRecommendList: any[];
}

const initialState:IInitialState = {
  banners: [],
  hotRecommendList: []
}

const recommendSlice = createSlice({
  name: 'recommend',
  initialState,
  reducers: {
    changeBannersAction(state, { payload }) {
      state.banners = payload;
      console.log(2,state.banners);
    },
    changeHotRecommendListAction(state, { payload }) {
      state.hotRecommendList = payload;
      console.log(3,state.hotRecommendList);
    },
  },
  extraReducers: ((builder) => {
    // builder.addCase(fetchRecommendDataAction.pending, (state, { payload }) => {
    //   // loading
    // }).addCase(fetchRecommendDataAction.fulfilled, (state, { payload }) => {
    //   // success  dispatch数据
    //   state.banners = payload
    // }).addCase(fetchRecommendDataAction.rejected, (state, { payload }) => { 
    //   // 处理失败请求
    // })
  })
})

export const { changeBannersAction, changeHotRecommendListAction } = recommendSlice.actions;
export default recommendSlice.reducer;