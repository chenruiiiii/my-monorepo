import React, { memo, useEffect, useState } from 'react'
import type { ReactNode } from 'React'
import { SongsWrapper } from './style'
// import AreaHeaderV4 from '@/components/area-header-v4'
// import { Button, Select } from 'antd'
import Category from './c-cpns/category'
import SongItem from '@/components/SongItem'
import { useAppDispatch, useAppSelector } from '@/stores'
import { fetchSongsDataAction } from './store/songs'
import MyEmpty from '@/components/my-empty'

interface IProps {
  children?: ReactNode
}

const Songs: React.FC<IProps> = () => {
  const dispatch = useAppDispatch()
  const { songsList } = useAppSelector((state) => ({
    songsList: state.songs.songsList,
  }))

  useEffect(() => {
    dispatch(fetchSongsDataAction())
  }, [dispatch])
  const [isShowCategory, setIsShowCategory] = useState(false)
  const handlePropagation = (e: React.MouseEvent) => {
    // e.stopPropagation()
    setIsShowCategory(false)
  }
  return (
    <SongsWrapper>
      <div className="playlist-page-container">
        <div className="playlist-header">
          <div className="header-left" onClick={() => handlePropagation}>
            {isShowCategory && <Category />}
            <h2 className="title">全部</h2>
            <button
              className="category-selector"
              onClick={() => setIsShowCategory(!isShowCategory)}
            >
              选择分类 ∨
            </button>
          </div>
          <div className="header-right">
            <a href="#" className="hot-button">
              热门
            </a>
          </div>
        </div>

        <div className="playlist-grid">
          {songsList &&songsList.length>0?
            (songsList.map((item: any, index: number) => (
              <SongItem IInfo={item} key={index}></SongItem>
            ))
          )
            :<MyEmpty/>
          }
        </div>
      </div>
    </SongsWrapper>
  )
}

export default memo(Songs)
