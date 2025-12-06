import React, { memo } from 'react'
import type { ReactNode } from 'react'
import { AlbumItemWrapper } from './style'

interface IProps {
  children?: ReactNode
  album: any
}

const AlbumItem: React.FC<IProps> = (props) => {
  const { album } = props
  return (
    <AlbumItemWrapper>
      <div className="album-card" key={album.id}>
        <div className="album-cover-wrapper">
          {/* 1. 露出来的黑胶唱片背景 */}
          <div className="album-disc-bg"></div>

          {/* 2. 专辑封面图 */}
          <img src={album.cover} alt={album.title} className="album-img" />

          {/* 3. 高光遮罩 (模拟CD盒质感) */}
          <div className="album-mask"></div>

          {/* 4. 播放按钮 (悬停显示，可选) */}
          <div className="icon-play-overlay"></div>
        </div>

        <div className="album-info">
          <h4 className="album-title" title={album.title}>
            {album.title}
          </h4>
          <p className="album-artist" title={album.artist}>
            {album.artist}
          </p>
        </div>
      </div>
    </AlbumItemWrapper>
  )
}

export default memo(AlbumItem)
