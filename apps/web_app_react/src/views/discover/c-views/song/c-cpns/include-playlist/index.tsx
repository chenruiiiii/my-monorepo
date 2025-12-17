import type { ReactNode } from 'react'
import React, { memo } from 'react'
import { IncludePlaylistWrapper } from './style'

interface IProps {
  children?: ReactNode
}

const IncludePlaylist: React.FC<IProps> = () => {
  return (
    <IncludePlaylistWrapper>
      <div className="title">包含这首歌的歌单</div>
      {/* 这里放列表项 */}
    </IncludePlaylistWrapper>
  )
}

export default memo(IncludePlaylist)


