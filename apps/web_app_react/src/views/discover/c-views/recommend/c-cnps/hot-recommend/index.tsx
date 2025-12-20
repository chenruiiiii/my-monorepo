import React, { memo } from 'react'
import type { ReactNode } from 'react'
import { RecommendWrapper } from './style'
import AreaHeaderV1 from '@/components/area-header-v1'
import { useAppSelector } from '@/stores'
import SongItem from '@/components/SongItem'
import MyEmpty from '@/components/my-empty'
import { HomeCategory } from '@/assets/data/songs/category'
import { useNavigate } from 'react-router-dom'

interface IProps {
  children?: ReactNode
}

const HotRecommend: React.FC<IProps> = () => {
  const navigate = useNavigate()
  const { hotRecommendList } = useAppSelector((state) => ({
    hotRecommendList: state.recommend.hotRecommendList,
  }))
  const handleToSongs = (id?: string) => {
    if (id) {
      navigate({
        pathname: '/discover/songs',
        search: `?id=${id}`,
      })
    } else {
      navigate('/discover/songs')
    }
  }
  const keywords = HomeCategory.map((item) => (
    <span onClick={() => handleToSongs(item.id)}>{item.value}</span>
  ))

  return (
    <RecommendWrapper>
      <AreaHeaderV1 title="热门推荐" moreLink="/discover/songs" keywords={keywords} />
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
