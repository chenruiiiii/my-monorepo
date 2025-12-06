import React, { memo } from 'react'
import type { ReactNode } from 'react'
import { RankingDetailWrapper } from './style'
import RankingDetailTitle from '../RankingDetailTitle'
import RankingDetailList from '../RankingDetailList'
import MyCommentArea from '@/components/my-comment-input'

interface IProps {
  children?: ReactNode
}

const RankingDetail: React.FC<IProps> = () => {
  return (
    <RankingDetailWrapper>
      <RankingDetailTitle></RankingDetailTitle>
      <RankingDetailList></RankingDetailList>
      <MyCommentArea></MyCommentArea>
    </RankingDetailWrapper>
  )
}

export default memo(RankingDetail)
