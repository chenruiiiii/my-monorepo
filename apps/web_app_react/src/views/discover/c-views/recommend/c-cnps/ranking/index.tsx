import React, { memo } from 'react'
import type { ReactNode } from 'react'
import { RankingWrapper, RankSection } from './style'
import AreaHeaderV1 from '@/components/area-header-v1'
import { Col, Row } from 'antd'
import RankingItem from '../ranking-item'
import { Ranking_Titles } from '@/assets/data/discover/recommend/recommend_ranking_titles'
import { useAppSelector } from '@/stores'

interface IProps {
  children?: ReactNode
}

const Ranking: React.FC<IProps> = () => {
  const createRankData = (prefix: string) =>
    Array.from({ length: 10 }).map((_, i) => ({
      key: i,
      rank: i + 1,
      title: `${prefix}金曲 - 第${i + 1}首好听的歌`,
    }))

  const { homeRanking } = useAppSelector((state) => ({ homeRanking: state.recommend.homeRanking }))

  return (
    <RankingWrapper>
      <AreaHeaderV1 title="榜单" moreLink="/discover/ranking"></AreaHeaderV1>
      <RankSection>
        <Row>
          {/* 这里利用 Antd 的 Col 均分 24 栅格 */}
          {homeRanking.map((item, index) => {
            return (
              <Col span={8} className="rank-col border-r" key={item.title}>
                <RankingItem
                  title={item.title}
                  // 实际开发请换真实图片
                  cover={item.coverImg}
                  data={item.songs}
                />
              </Col>
            )
          })}
        </Row>
      </RankSection>
    </RankingWrapper>
  )
}

export default memo(Ranking)
