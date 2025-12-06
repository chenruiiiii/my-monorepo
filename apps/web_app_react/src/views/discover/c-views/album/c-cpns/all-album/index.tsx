import React, { memo } from 'react'
import type { ReactNode } from 'react'
import AlbumItem from '../album-item'
import { AllAlbumWrapper } from './style'
import AreaHeaderV4 from '@/components/area-header-v4'

interface IProps {
  children?: ReactNode
}

const AllAlbum: React.FC<IProps> = () => {
  // --- 模拟数据：全部新碟 (Bottom Section) ---
  const allAlbums = [
    {
      id: 11,
      title: 'Revolution In Japan',
      artist: '小石原利枝',
      cover: 'https://p2.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg',
    },
    {
      id: 12,
      title: '多维度记忆场',
      artist: '松果龙BMD',
      cover: 'https://p2.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg',
    },
    {
      id: 13,
      title: '一道疤',
      artist: 'DP龙猪',
      cover: 'https://p2.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg',
    },
    {
      id: 14,
      title: '耗',
      artist: '陈柯宇',
      cover: 'https://p2.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg',
    },
    {
      id: 15,
      title: 'Butterfly蝴蝶',
      artist: '陈妍希',
      cover: 'https://p2.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg',
    },
  ]
  const areas = [
    {
      area: '全部',
      id: '4444',
    },
    {
      area: '华语',
      id: '2',
    },
    {
      area: '欧美',
      id: '3',
    },
    {
      area: '韩国',
      id: '5',
    },
    {
      area: '日本',
      id: '7',
    },
  ]
  // 全部新碟地区分类
  const leftContent = (
    <span className="areas">
      {areas.map((item: any, index: number) => (
        <span key={item.id}>
          {item.area} <span>{index !== areas.length - 1 && '|'}</span>
        </span>
      ))}
    </span>
  )
  return (
    <AllAlbumWrapper>
      <AreaHeaderV4 title="全部新碟" leftContent={leftContent}></AreaHeaderV4>
      <div className="album-grid">
        {allAlbums.map((album) => (
          <AlbumItem album={album} key={album.id} />
        ))}
      </div>
    </AllAlbumWrapper>
  )
}

export default memo(AllAlbum)
