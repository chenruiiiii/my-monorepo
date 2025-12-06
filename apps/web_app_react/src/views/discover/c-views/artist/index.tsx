import React, { memo } from 'react'
import type { ReactNode } from 'React'
import { ArtistWrapper } from './style'
import SingerCategory from './c-cpns/singer-category'
import SingerSortList from './c-cpns/singer-sort-list'

interface IProps {
  children?: ReactNode
}

const Artist: React.FC<IProps> = () => {
  return (
    <div className="wrap-v2">
      <ArtistWrapper>
        <SingerCategory></SingerCategory>
        <SingerSortList />
      </ArtistWrapper>
    </div>
  )
}

export default memo(Artist)
