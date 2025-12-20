import React, { memo } from 'react'
import type { ReactNode } from 'react'
import { RankingItemType, TypeItem } from '../../types'
import { RankingItemWrapper } from './style'
import { useNavigate } from 'react-router-dom'

interface IProps {
  children?: ReactNode
  item: TypeItem
}

const RankingItem: React.FC<IProps> = (props) => {
  const { item } = props
  const navigate = useNavigate()
  const getRankingItemDetail = (id: string) => {
    console.log('点击了排行榜：', id)
    navigate({
      pathname: '/discover/ranking',
      search: `?id=${id}`,
    })
  }
  return (
    <RankingItemWrapper>
      <div key={item._id} className="rank-item" onClick={() => getRankingItemDetail(item._id)}>
        {/* 左侧图片容器 */}
        <div className="rank-cover-wrapper">
          <img src={item.cover_url} alt={item.name} className="rank-cover" />
          {/* 这里的蒙层是为了让图片看起来更像封面，可选 */}
          <div className="rank-cover-overlay"></div>
        </div>

        {/* 右侧文字信息 */}
        <div className="rank-info">
          <h3 className="rank-title">{item.name}</h3>
          {/* 截图中有更新频率（如“每周三更新”），因为数据里没有，
                这里用 CSS 样式模拟其位置，实际开发中建议后台加上这个字段 */}
          <p className="rank-update-text">刚刚更新</p>
        </div>
      </div>
    </RankingItemWrapper>
  )
}

export default memo(RankingItem)
