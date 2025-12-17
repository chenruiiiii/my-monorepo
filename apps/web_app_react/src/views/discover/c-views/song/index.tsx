import type { ReactNode } from 'react'
import React, { memo } from 'react'
import DownloadPanel from './c-cpns/download-panel/index'
import IncludePlaylist from './c-cpns/include-playlist/index'
import LyricsPanel from './c-cpns/lyrics-panel/index'
import SimilarSong from './c-cpns/similar-song/index'
import SongInfo from './c-cpns/song-info/index'
import UserWiki from './c-cpns/user-wiki/index'
import {
  CommentWrapper,
  SongWrapper,
} from './style'

interface IProps {
  children?: ReactNode
}

const Song: React.FC<IProps> = () => {
  return (
    <div className="wrap-v2">
      <SongWrapper>
        <div className="content">
          <div className="left">
            <div>
              <SongInfo />
              <LyricsPanel />
              <CommentWrapper>
                {/* 评论组件占位，这里只保留容器 */}
              </CommentWrapper>
            </div>
          </div>
          <div className="right">
            <IncludePlaylist />
            <SimilarSong />
            <DownloadPanel />
            <UserWiki />
          </div>
        </div>
      </SongWrapper>
    </div>
  )
}

export default memo(Song)
