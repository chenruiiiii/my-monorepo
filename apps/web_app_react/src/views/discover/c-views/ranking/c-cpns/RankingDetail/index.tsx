import React, { memo } from 'react'
import type { ReactNode } from 'react'
import { RankingDetailWrapper } from './style'
import RankingDetailTitle from '../RankingDetailTitle'
import RankingDetailList from '../RankingDetailList'
import { useAppSelector } from '@/stores'

interface IProps {
  children?: ReactNode
}

const RankingDetail: React.FC<IProps> = () => {
  const { rankingDetail } = useAppSelector((state) => {
    return {
      rankingDetail: state.ranking.rankingDetail,
    }
  })

  return (
    <RankingDetailWrapper>
      <RankingDetailTitle titleInfo={rankingDetail}></RankingDetailTitle>
      <RankingDetailList
        highlightCount={rankingDetail?.stats.collection}
        songs={rankingDetail?.songList}
      ></RankingDetailList>
      {/* <MyCommentArea></MyCommentArea> */}
    </RankingDetailWrapper>
  )
}

export default memo(RankingDetail)
