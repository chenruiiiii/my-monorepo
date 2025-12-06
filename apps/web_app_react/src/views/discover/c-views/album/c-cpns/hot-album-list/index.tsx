import React, { memo } from 'react'
import type { ReactNode } from 'react'
import AlbumItem from '../album-item'
import AreaHeaderV4 from '@/components/area-header-v4'
import { HotAlbumWrapper } from './style'

interface IProps {
  children?: ReactNode
}

const HotAlbum: React.FC<IProps> = (props) => {
  // --- 模拟数据：热门新碟 (Top Section) ---
  const hotAlbums = [
    {
      id: 1,
      title: 'HEART MAID',
      artist: '宣美',
      cover: 'https://p2.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg',
    },
    {
      id: 2,
      title: 'RECOLLECTION, VOL.1',
      artist: '杨千嬅',
      cover: 'https://p2.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg',
    },
    {
      id: 3,
      title: '生活麻辣烫',
      artist: '王齐铭WatchMe',
      cover: 'https://p2.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg',
    },
    {
      id: 4,
      title: '离开银色荒原',
      artist: '裘德',
      cover: 'https://p2.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg',
    },
    {
      id: 5,
      title: '有且',
      artist: '杨丞琳',
      cover: 'https://p2.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg',
    },
    {
      id: 6,
      title: '自恋是骄傲',
      artist: '新裤子',
      cover: 'https://p2.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg',
    },
    {
      id: 7,
      title: '在没有答案的日子里',
      artist: '傻子与白痴',
      cover: 'https://p2.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg',
    },
    {
      id: 8,
      title: 'TEENAGE RAMBLE',
      artist: '刘柏辛Lexie',
      cover: 'https://p2.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg',
    },
    {
      id: 9,
      title: '乐透人生GT: 即刻入戏',
      artist: '马思唯',
      cover: 'https://p2.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg',
    },
    {
      id: 10,
      title: '在雨后醒来',
      artist: '艾志恒Asen',
      cover: 'https://p2.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg',
    },
  ]

  return (
    <HotAlbumWrapper>
      <AreaHeaderV4 title="热门新碟"></AreaHeaderV4>

      <div className="album-grid">
        {hotAlbums.map((album) => (
          <AlbumItem album={album} key={album.id} />
        ))}
      </div>
    </HotAlbumWrapper>
  )
}

export default memo(HotAlbum)
