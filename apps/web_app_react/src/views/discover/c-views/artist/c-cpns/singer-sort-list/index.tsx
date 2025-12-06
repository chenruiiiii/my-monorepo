import React, { memo, useState } from 'react'
import type { ReactNode } from 'react'
import { SortListWrapper } from './style'

interface IProps {
  children?: ReactNode
}

const SingerCategory: React.FC<IProps> = () => {
  // --- 模拟数据 1: 入驻歌手 (带图) ---
  const settledSingers = [
    { name: '张惠妹', id: 1 },
    { name: '吴莫愁', id: 2 },
    { name: '孙楠', id: 3 },
    { name: '老狼', id: 4 },
    { name: '陈楚生', id: 5 },
    { name: '陶喆', id: 6 },
    { name: '蔡健雅', id: 7 },
    { name: '黄小琥', id: 8 },
    { name: '胡海泉', id: 9 },
    { name: '杨宗纬', id: 10 },
  ]
  const coverUrl = 'https://p1.music.126.net/DrRIg6CrgDfVLEph9SNh7w==/109951166952686384.jpg' // 占位图

  // --- 模拟数据 2: 底部列表 (纯文字) ---
  const otherSingers = [
    '王力宏',
    '陶喆',
    '许嵩',
    '蔡健雅',
    '张杰',
    'h3R3',
    '五月天',
    '陈粒',
    '毛不易',
    '单依纯',
    'Taylor Swift',
    '梁静茹',
    '初音ミク',
    '王菲',
    '队长',
    'Gareth.T',
    'Justin Bieber',
    '赵雷',
    '徐佳莹',
    '黄丽玲',
  ]

  // 渲染单个图片卡片
  const renderCard = (singer: any) => (
    <div className="singer-card" key={singer.id}>
      <div className="card-cover-wrapper">
        <img src={coverUrl} alt={singer.name} className="card-cover" />
        {/* 图片上的光泽遮罩 (可选) */}
        <div className="card-mask"></div>
      </div>
      <div className="card-info">
        <span className="singer-name">{singer.name}</span>
        {/* 个人主页红色小图标 (SVG) */}
        <i className="icon-user-home"></i>
      </div>
    </div>
  )
  return (
    <SortListWrapper>
      <div className="singer-list-container">
        {/* 区块 1: 入驻歌手 */}
        <div className="section-header-red">
          <h3 className="section-title">入驻歌手</h3>
          <a href="/" className="section-more">
            更多 &gt;
          </a>
        </div>

        <div className="singer-grid">{settledSingers.map((singer) => renderCard(singer))}</div>

        {/* 区块 2: 热门歌手 (截图下半部分) */}
        <div className="section-header-red mt-40">
          <h3 className="section-title">热门歌手</h3>
        </div>

        <div className="singer-grid">
          {/* 复用数据演示布局 */}
          {settledSingers.map((singer) => renderCard(singer))}
        </div>

        {/* 区块 3: 底部纯文本列表 (带虚线分隔) */}
        <div className="text-list-grid">
          {otherSingers.map((name, index) => (
            <div key={index} className="text-item">
              <span className="text-name">{name}</span>
              <i className="icon-user-home-small"></i>
            </div>
          ))}
        </div>
      </div>
    </SortListWrapper>
  )
}

export default memo(SingerCategory)
