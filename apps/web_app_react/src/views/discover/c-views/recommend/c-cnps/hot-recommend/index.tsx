import React, { memo } from 'react'
import type { ReactNode } from 'react'
import { RecommendWrapper } from './style'
import AreaHeaderV1 from '@/components/area-header-v1'
import { useAppSelector } from '@/stores'
import SongItem from '@/components/SongItem'
import MyEmpty from '@/components/my-empty'

interface IProps {
  children?: ReactNode
}

const HotRecommend: React.FC<IProps> = () => {
  const { hotRecommendList } = useAppSelector((state) => ({
    hotRecommendList: state.recommend.hotRecommendList,
  }))

  return (
    <RecommendWrapper>
      <AreaHeaderV1
        title="热门推荐"
        moreLink="/discover/songs"
        keywords={['华语', '流行', '摇滚', '民谣', '电子']}
      />
      <div className="recommend-list">
        {hotRecommendList && hotRecommendList.length > 0 ? (
          hotRecommendList.map((item) => {
            return <SongItem IInfo={item} key={item.id}></SongItem>
          })
        ) : (
          <MyEmpty />
        )}
      </div>
    </RecommendWrapper>
  )
}

export default memo(HotRecommend)
