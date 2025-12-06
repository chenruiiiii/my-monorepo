import React, { memo, useState } from 'react'
import type { ReactNode } from 'react'
import { SingerCategoryWrapper } from './style'

interface IProps {
  children?: ReactNode
}

const SingerCategory: React.FC<IProps> = () => {
  // 模拟导航数据
  const menuGroups = [
    { title: '推荐', items: ['推荐歌手', '入驻歌手'] },
    { title: '华语', items: ['华语男歌手', '华语女歌手', '华语组合/乐队'] },
    { title: '欧美', items: ['欧美男歌手', '欧美女歌手', '欧美组合/乐队'] },
    { title: '日本', items: ['日本男歌手', '日本女歌手', '日本组合/乐队'] },
    { title: '韩国', items: ['韩国男歌手', '韩国女歌手', '韩国组合/乐队'] },
    { title: '其他', items: ['其他男歌手', '其他女歌手', '其他组合/乐队'] },
  ]
  // 默认选中第一个
  const [activeItem, setActiveItem] = useState('推荐歌手')
  return (
    <SingerCategoryWrapper>
      {menuGroups.map((group, index) => (
        <div key={index} className="menu-group">
          <h3 className="group-title">{group.title}</h3>
          <ul className="group-list">
            {group.items.map((item) => (
              <li
                key={item}
                className={`list-item ${activeItem === item ? 'active' : ''}`}
                onClick={() => setActiveItem(item)}
              >
                {/* 选中时前面的小红点 (用 CSS 伪元素或者简单的 span 模拟) */}
                <span className="bullet"></span>
                {item}
              </li>
            ))}
          </ul>
          {/* 分割线，最后一项不显示 */}
          {index < menuGroups.length - 1 && <div className="divider"></div>}
        </div>
      ))}
    </SingerCategoryWrapper>
  )
}

export default memo(SingerCategory)
