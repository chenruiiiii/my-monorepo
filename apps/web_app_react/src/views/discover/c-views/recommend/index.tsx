import { useAppDispatch } from '@/stores'
import type { ReactNode } from 'react'
import React, { memo, useEffect } from 'react'
import { fetchRecommendDataAction } from './store/recommend'
import TopBanner from './c-cnps/top-banner'
import { RecommendWrapper } from './style'
import HotRecommend from './c-cnps/hot-recommend'
import Personalized from './c-cnps/personalized'
import NewAlbum from './c-cnps/new-album'
import Ranking from './c-cnps/ranking'
import ResidentSingers from './c-cnps/resident-singers'
import HotStreamer from './c-cnps/hot-streamer'

interface IProps {
  children?: ReactNode
}

const Recommend: React.FC<IProps> = () => {
  const dispatch = useAppDispatch()
  useEffect(() => {
    // 获取轮播图 / 热门推荐 等首页数据
    dispatch(fetchRecommendDataAction())
  }, [dispatch])
  return (
    <RecommendWrapper>
      <TopBanner />
      <div className="content wrap-v2">
        <div className="left">
          <HotRecommend></HotRecommend>
          <Personalized></Personalized>
          <NewAlbum></NewAlbum>
          <Ranking></Ranking>
        </div>
        <div className="right">
          <ResidentSingers></ResidentSingers>
          <HotStreamer></HotStreamer>
        </div>
      </div>
    </RecommendWrapper>
  )
}

export default memo(Recommend)
