import React, { memo } from 'react'
import type { ReactNode } from 'react'
import { RankingItemType, TypeItem } from '../../types'
import { RankingListWrapper } from './style'
import AreaHeaderV3 from '@/components/area-header-v3'
import RankingItem from '../RankingItem'

interface IProps {
  children?: ReactNode
  list: TypeItem[]
  title: string
}

const RankingList: React.FC<IProps> = (props) => {
  const { list, title } = props
  return (
    <RankingListWrapper>
      <AreaHeaderV3 title={title}></AreaHeaderV3>
      <div className="list">
        {list && list.map((item) => <RankingItem key={item._id} item={item}></RankingItem>)}
      </div>
    </RankingListWrapper>
  )
}

export default memo(RankingList)
