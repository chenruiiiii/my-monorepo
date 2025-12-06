import React, { memo } from 'react'
import type { ReactNode } from 'react'
import { StreamerWrapper } from './style'
import AreaHeaderV2 from '@/components/area-header-v2'
import { useAppSelector } from '@/stores'
import { useNavigate } from 'react-router-dom'
import { Empty } from 'antd'
import MyEmpty from '@/components/my-empty'

interface IProps {
  children?: ReactNode
}

const HotStreamer: React.FC<IProps> = () => {
  const { hotStreamers } = useAppSelector((state) => ({
    hotStreamers: state.recommend.hotStreamers,
  }))

  const navigate = useNavigate()
  // 查看主播个人信息
  const toStreamerDetail = (id: string) => {
    console.log('toStreamerDetail', id)
    navigate(`/discover/streamer/${id}`)
  }
  return (
    <StreamerWrapper>
      <AreaHeaderV2 title="热门主播" moreLink="#" />
      <div className="list">
        {hotStreamers && hotStreamers.length > 0 ? (
          hotStreamers.map((user) => (
            <div key={user.id} className="user-item" onClick={() => toStreamerDetail(user.id)}>
              {/* 左侧头像 */}
              <div className="avatar-wrapper">
                <img src={user.avatar} alt={user.name} className="avatar" />
              </div>

              {/* 右侧文本 */}
              <div className="content-wrapper">
                <h3 className="user-name">{user.name}</h3>
                <p className="user-desc">{user.desc}</p>
              </div>
            </div>
          ))
        ) : (
          <MyEmpty />
        )}
      </div>
    </StreamerWrapper>
  )
}

export default memo(HotStreamer)
