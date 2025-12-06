import React, { memo } from 'react'
import type { ReactNode } from 'react'
import { PersonalizedWrapper } from './style'
import AreaHeaderV1 from '@/components/area-header-v1'
import { useAppSelector } from '@/stores'
import SongItem from '@/components/SongItem'
import { Empty } from 'antd'
import MyEmpty from '@/components/my-empty'

interface IProps {
  children?: ReactNode
}

const PersonalizedRecommend: React.FC<IProps> = () => {
  const personalizedCalender = {
    title: '每日歌曲推荐',
    description: '根据你的口味生成，每天6:00更新',
  }
  const { personalizedList } = useAppSelector((state) => {
    console.log(state.recommend.personalizedList, 0)

    return {
      personalizedList: state.recommend.personalizedList,
    }
  })
  return (
    <PersonalizedWrapper>
      <AreaHeaderV1 title="个性化推荐" moreLink="/discover"></AreaHeaderV1>
      <div className="personalized-list">
        <div className="left">
          <div className="upper">
            <div className="week">星期一</div>
            <div className="day">24</div>
          </div>
          <div className="down">
            <div className="title">{personalizedCalender.title}</div>
            <div className="desc">{personalizedCalender.description}</div>
          </div>
        </div>
        <div className="right">
          {personalizedList && personalizedList.length > 0 ? (
            personalizedList.map((item) => {
              return <SongItem IInfo={item} key={item.id}></SongItem>
            })
          ) : (
            <MyEmpty />
          )}
        </div>
      </div>
    </PersonalizedWrapper>
  )
}

export default memo(PersonalizedRecommend)
