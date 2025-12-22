import React, { memo, useEffect } from 'react'
import type { ReactNode } from 'React'
import { useSearchParams } from 'react-router-dom'
import { RankingWrapper } from './style'
import RankingList from './c-cpns/RankingList'
import RankingDetail from './c-cpns/RankingDetail'
import { useAppDispatch, useAppSelector } from '@/stores'
import MyEmpty from '@/components/my-empty'
import { fetchRankingDataAction, fetchRankingDetailAction } from './store/ranking'

interface IProps {
  children?: ReactNode
}

const Ranking: React.FC<IProps> = () => {
  const [searchParams] = useSearchParams()
  const { list } = useAppSelector((state) => ({ list: state.ranking.list }))
  const dispatch = useAppDispatch()

  useEffect(() => {
    dispatch(fetchRankingDataAction())
  }, [dispatch])

  useEffect(() => {
    console.log('useEffect 2 - fetchRankingDetailAction called', { searchParams, list })
    let id = searchParams.get('id')

    if (!id && list && list.length > 0 && list[0].typeList && list[0].typeList.length > 0) {
      id = list[0].typeList[0]._id
    }

    if (id) {
      dispatch(fetchRankingDetailAction(id))
    }
  }, [dispatch, searchParams, list])

  return (
    <RankingWrapper>
      <div className="content wrap-v2">
        <div className="left">
          {/* <RankingList title="云音乐特色榜" list={CloudMusic}></RankingList>
          <RankingList title="全球媒体榜" list={GlobalMedia}></RankingList> */}
          {list && list.length > 0 ? (
            list.map((item: any) => (
              <RankingList title={item.name} list={item.typeList} key={item._id}></RankingList>
            ))
          ) : (
            <MyEmpty />
          )}
        </div>
        <div className="right">
          <RankingDetail></RankingDetail>
        </div>
      </div>
    </RankingWrapper>
  )
}

export default memo(Ranking)
