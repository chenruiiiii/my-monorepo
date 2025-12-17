import type { ReactNode } from 'react'
import React, { memo } from 'react'
import { SongInfoWrapper } from './style'

interface IProps {
  children?: ReactNode
}

const SongInfo: React.FC<IProps> = () => {
  return (
    <SongInfoWrapper>
      <div className="cover">
        <img
          src="http://p4.music.126.net/5guhqPBTcIrrhLBotgaT6w==/109951170048511751.jpg?param=130y130"
          alt="封面"
        />
      </div>
      <div className="info">
        <div className="title-row">
          <span className="tag">单曲</span>
          <span className="name">天空之城。</span>
        </div>
        <div className="meta">
          <div>
            <span className="label">歌手：</span>
            <span className="artist">耿十三</span>
          </div>
          <div>
            <span className="label">所属专辑：</span>
            <span className="artist">我是南京人耿耿。</span>
          </div>
        </div>
        <div className="actions">
          <button>播放</button>
          <button>收藏</button>
          <button>分享</button>
          <button>下载</button>
        </div>
      </div>
    </SongInfoWrapper>
  )
}

export default memo(SongInfo)


