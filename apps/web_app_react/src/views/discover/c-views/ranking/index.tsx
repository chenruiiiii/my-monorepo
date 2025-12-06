import React, { memo } from 'react'
import type { ReactNode } from 'React'
import { RankingWrapper } from './style'
import RankingList from './c-cpns/RankingList'
import { CloudMusic, GlobalMedia } from '@/assets/data/discover/ranking'
import RankingDetail from './c-cpns/RankingDetail'

interface IProps {
  children?: ReactNode
}

const Ranking: React.FC<IProps> = () => {
  return (
    <RankingWrapper>
      <div className="content wrap-v2">
        <div className="left">
          <RankingList title="云音乐特色榜" list={CloudMusic}></RankingList>
          <RankingList title="全球媒体榜" list={GlobalMedia}></RankingList>
        </div>
        <div className="right">
          <RankingDetail></RankingDetail>
        </div>
      </div>
    </RankingWrapper>
  )
}

export default memo(Ranking)
