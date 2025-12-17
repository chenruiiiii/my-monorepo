import type { ReactNode } from 'react'
import React, { memo } from 'react'
import { SimilarSongWrapper } from './style'

interface IProps {
  children?: ReactNode
}

const SimilarSong: React.FC<IProps> = () => {
  return (
    <SimilarSongWrapper>
      <div className="title">相似歌曲</div>
      {/* 这里放列表项 */}
    </SimilarSongWrapper>
  )
}

export default memo(SimilarSong)


