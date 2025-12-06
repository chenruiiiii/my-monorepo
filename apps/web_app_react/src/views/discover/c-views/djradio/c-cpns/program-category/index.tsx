import React, { memo } from 'react'
import type { ReactNode } from 'react'
import { CategoryWrapper } from './style'

interface IProps {
  children?: ReactNode
}

const ProgramCategory: React.FC<IProps> = () => {
  // --- 模拟数据：分类图标 ---
  const categories = [
    { name: '情感', iconOffset: '-10px -10px' },
    { name: '音乐播客', iconOffset: '-70px -10px' }, // 模拟雪碧图位置
    { name: '有声书', iconOffset: '-130px -10px' },
    { name: '脱口秀', iconOffset: '-190px -10px' },
    { name: '创作翻唱', iconOffset: '-250px -10px' },
    { name: '电音', iconOffset: '-310px -10px' },
    { name: '知识', iconOffset: '-370px -10px' },
    { name: '二次元', iconOffset: '-430px -10px' },
    { name: '明星专区', iconOffset: '-490px -10px' },
    { name: '生活', iconOffset: '-10px -70px' },
    { name: '亲子', iconOffset: '-70px -70px' },
    { name: '资讯', iconOffset: '-130px -70px' },
    { name: '广播剧', iconOffset: '-190px -70px' },
    { name: '故事', iconOffset: '-250px -70px' },
    { name: '人文历史', iconOffset: '-310px -70px' },
    { name: '娱乐', iconOffset: '-370px -70px' },
    { name: '相声曲艺', iconOffset: '-430px -70px' },
    { name: '其他', iconOffset: '-490px -70px' },
  ]

  return (
    <CategoryWrapper>
      <div className="category-section">
        <div className="category-grid">
          {categories.map((cat, index) => (
            <div key={index} className="category-item">
              <div
                className="cat-icon"
                // 实际项目中这里通常是 background-image: url(sprite.png)
                // 这里用 border 模拟或者你需要替换为真实的雪碧图样式
                style={{ backgroundPosition: cat.iconOffset }}
              ></div>
              <div className="cat-name">{cat.name}</div>
            </div>
          ))}
        </div>
        {/* 轮播指示点 */}
        <div className="dots-indicator">
          <span className="dot active"></span>
          <span className="dot"></span>
        </div>
      </div>
    </CategoryWrapper>
  )
}

export default memo(ProgramCategory)
