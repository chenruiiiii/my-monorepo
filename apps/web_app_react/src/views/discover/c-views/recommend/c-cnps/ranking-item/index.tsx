import React, { memo } from 'react'
import type { ReactNode } from 'react'
import { RankCard, StyledListItem } from '../ranking/style'
import { List, Space, Typography } from 'antd'
import { FolderAddOutlined, PlayCircleOutlined, PlusSquareOutlined } from '@ant-design/icons'
import Paragraph from 'antd/es/skeleton/Paragraph'
import { RankingItemWrapper } from './style'
import { useAppSelector, useAppDispatch } from '@/stores'
import { setCurrentSong } from '@/stores/modules/player'
import { usePlaylist } from '@/composables/usePlaylist'

interface IProps {
  children?: ReactNode
  title: string
  cover: string
  data: any[]
}

const RankColumn: React.FC<IProps> = (props) => {
  const { Paragraph, Text } = Typography
  const { title, cover, data } = props
  const dispatch = useAppDispatch()
  const { addSongToPlaylist, addSongsToPlaylist } = usePlaylist()

  const handlePlaySong = (item: any) => {
    const songData = {
      id: item.id,
      title: item.title,
      artist: item.singer || item.artist,
      coverUrl: item.cover || '',
      url: item.url,
      currentProgress: 0,
      currentTime: '00:00',
      totalTime: item.duration || '00:00',
      currentVolume: 60
    }
    dispatch(setCurrentSong(songData))
  }

  const handlePlayAll = () => {
    if (data && data.length > 0) {
      handlePlaySong(data[0])
    }
  }

  const handleAddToPlaylist = (item: any) => {
    addSongToPlaylist(item)
  }

  const handleAddAllToPlaylist = () => {
    addSongsToPlaylist(data)
  }

  return (
    <RankingItemWrapper>
      <RankCard>
        {/* 榜单头部：封面 + 按钮 */}
        <div className="rank-header">
          <div className="rank-cover">
            <img src={cover} alt={title} />
            <div className="mask" />
          </div>
          <div className="rank-info">
            <h3 className="cursor">{title}</h3>
            <Space size={8}>
              <PlayCircleOutlined className="icon-btn play" onClick={handlePlayAll} />
              <FolderAddOutlined className="icon-btn fav" onClick={handleAddAllToPlaylist} />
            </Space>
          </div>
        </div>

        {/* 榜单列表 */}
        <List
          size="small"
          dataSource={data}
          split={false}
          renderItem={(item, index) => (
            <StyledListItem $isEven={index % 2 !== 0}>
              <div className="rank-num">
                <span className={item.rank <= 3 ? 'top-three' : ''}>{index+1}.</span>
              </div>
              <div className="song-name">
                <Paragraph ellipsis={{ rows: 1 }} style={{ margin: 0, fontSize: '12px' }}>
                  {item.title}
                </Paragraph>
              </div>
              <div className="hover-actions">
                {/* 鼠标悬浮时显示的操作图标 */}
                <PlayCircleOutlined className="action-icon" onClick={() => handlePlaySong(item)} />
                <PlusSquareOutlined className="action-icon" />
                <FolderAddOutlined className="action-icon" onClick={() => handleAddToPlaylist(item)} />
              </div>
            </StyledListItem>
          )}
        />
        <div className="rank-footer">
          <a href="#!">查看全部 &gt;</a>
        </div>
      </RankCard>
    </RankingItemWrapper>
  )
}

export default memo(RankColumn)
