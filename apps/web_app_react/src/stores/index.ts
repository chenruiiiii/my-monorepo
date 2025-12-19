import { configureStore } from '@reduxjs/toolkit'
import { shallowEqual, TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux'
import counterReducer from './modules/counter'
import authReducer from './modules/auth'
import recommendReducer from '@/views/discover/c-views/recommend/store/recommend'
import playerReducer from './modules/player'
import rankingReducer from '@/views/discover/c-views/ranking/store/ranking'
import songsReducer from '@/views/discover/c-views/songs/store/songs'

const store = configureStore({
  reducer: {
    counter: counterReducer,
    recommend: recommendReducer,
    auth: authReducer,
    player: playerReducer,
    ranking: rankingReducer,
    songs: songsReducer
  },
})

type GetStateFnType = typeof store.getState
type IRootType = ReturnType<GetStateFnType>
type DispatchType = typeof store.dispatch

// 使用函数签名定义项目专属的useSelector
// 使用TypedUseSelectorHook<T> 规定state类型 !!!
// 使用自定义dispatch和shallowEqual 是为了规范，也可以不使用
export const useAppSelector: TypedUseSelectorHook<IRootType> = useSelector
export const useAppDispatch: () => DispatchType = useDispatch
export const shallowEqualApp = shallowEqual

export default store
