import { HotRecommendItem } from '@/views/discover/c-views/recommend/types'
import React, { memo } from 'react'
import type { ReactNode } from 'react'
import { MenuItemWrapper } from './style'
import { handleViewCount } from '@/utils/handleViewCount'
import { usePlaySong } from '@/utils/usePlaySong'
import { Avatar, Tag } from 'antd'
import { usePlaylist } from '@/composables/usePlaylist'

interface IProps {
  children?: ReactNode
  IInfo: HotRecommendItem
}

const SongItem: React.FC<IProps> = (props) => {
  const { img, type, viewCount, description, title, songList } = props.IInfo
  const { handlePlaySong } = usePlaySong()
  const { addSongsToPlaylist } = usePlaylist()

  const onPlayClick = () => {
    handlePlaySong(props.IInfo)
    
    // 如果有songList，添加到播放列表
    if (songList && Array.isArray(songList) && songList.length > 0) {
      addSongsToPlaylist(songList)
    }
  }
  return (
    <MenuItemWrapper>
      <div className="top">
        {img ? <img src={img} alt={description} /> : <Avatar size={140} />}
        <div className="cover sprite_cover">
          <div className="info sprite_cover">
            <span>
              <i className="sprite_icon headset"></i>
              <span className="count">{handleViewCount(viewCount)}</span>
            </span>
            <i className="sprite_icon play cursor" onClick={onPlayClick}></i>
          </div>
        </div>
      </div>
      <div className="bottom">{title}</div>
      <div className="bottom">
        {type === '电台节目' ? (
          <Tag color="red" style={{ transform: 'scale(0.8) translateX(-7px)' }}>
            {type}
          </Tag>
        ) : (
          ''
        )}
        {description}
      </div>
    </MenuItemWrapper>
  )
}

export default memo(SongItem)
