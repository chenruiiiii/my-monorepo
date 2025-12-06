import React, { memo } from 'react'
import type { ReactNode } from 'React'
import HotAlbumList from './c-cpns/hot-album-list'
import AllAlbum from './c-cpns/all-album'
import { AlbumWrapper } from './style'

interface IProps {
  children?: ReactNode
}

const Album: React.FC<IProps> = () => {
  return (
    <div className="wrap-v2">
      <AlbumWrapper>
        <HotAlbumList />
        <AllAlbum />
      </AlbumWrapper>
    </div>
  )
}

export default memo(Album)
