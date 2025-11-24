import { useAppDispatch } from '@/stores'
import type { ReactNode } from 'react'
import React, { memo, useEffect } from 'react'
import { fetchRecommendDataAction } from './store/recommend'
import TopBanner from './c-cnps/top-banner'
import { RecommendWrapper } from './style'
import HotRecommend from './c-cnps/hot-recommend'
import Personalized from './c-cnps/personalized'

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
        </div>
        <div className="right">right</div>
      </div>
    </RecommendWrapper>
  )
}

export default memo(Recommend)
