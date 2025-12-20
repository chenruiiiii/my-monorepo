import React, { Component, memo } from 'react'
import type { ReactNode } from 'react'
import { CategoryPopoverWrapper } from './style'
import { category } from '@/assets/data/songs/category'
import { Button } from 'antd'
import { useNavigate } from 'react-router-dom'

interface IProps {
  children?: ReactNode
  handleShow: Function
}

const Category: React.FC<IProps> = (props) => {
  const { handleShow } = props
  const navigate = useNavigate()
  // const categories = [
  //   {
  //     title: '语种',
  //     icon: <GlobalOutlined />,
  //     items: ['华语', '欧美', '日语', '韩语', '粤语'],
  //   },
  //   {
  //     title: '风格',
  //     icon: <FormatPainterOutlined />,
  //     items: [
  //       '流行',
  //       '摇滚',
  //       '民谣',
  //       '电子',
  //       '舞曲',
  //       '说唱',
  //       '轻音乐',
  //       '爵士',
  //       '乡村',
  //       'R&B/Soul',
  //       '古典',
  //       '民族',
  //       '英伦',
  //       '金属',
  //       '朋克',
  //       '蓝调',
  //     ],
  //   },
  //   {
  //     title: '场景',
  //     icon: <CoffeeOutlined />,
  //     items: [
  //       '清晨',
  //       '夜晚',
  //       '学习',
  //       '工作',
  //       '午休',
  //       '下午茶',
  //       '地铁',
  //       '驾车',
  //       '运动',
  //       '旅行',
  //       '散步',
  //       '酒吧',
  //     ],
  //   },
  //   {
  //     title: '情感',
  //     icon: <SmileOutlined />,
  //     items: [
  //       '怀旧',
  //       '清新',
  //       '浪漫',
  //       '伤感',
  //       '治愈',
  //       '放松',
  //       '孤独',
  //       '感动',
  //       '兴奋',
  //       '快乐',
  //       '安静',
  //       '思念',
  //     ],
  //   },
  //   {
  //     title: '主题',
  //     icon: <AppstoreOutlined />,
  //     items: [
  //       '综艺',
  //       '影视原声',
  //       'ACG',
  //       '儿童',
  //       '校园',
  //       '游戏',
  //       '70后',
  //       '80后',
  //       '90后',
  //       '网络歌曲',
  //       'KTV',
  //       '经典',
  //       '翻唱',
  //       '吉他',
  //       '钢琴',
  //     ],
  //   },
  // ]
  const categories = category

  const showPopover = true

  // 处理ant-design 的图标
  // const handleToDOM = (icon: string) => {
  //   return (

  //   )
  // }
  const handleToAllSongs = (id?: string) => {
    if (id) {
      navigate({
        pathname: '/discover/songs',
        search: `?id=${id}`,
      })
    } else {
      navigate('/discover/songs')
    }
    handleShow(false)
  }
  return (
    <CategoryPopoverWrapper>
      {showPopover && (
        <div>
          <div className="popover-header">
            <Button variant="link" color="primary" onClick={() => handleToAllSongs()}>
              全部风格
            </Button>
          </div>
          <div className="category-list">
            {categories.map((cat, index) => (
              <div className="row" key={cat.title}>
                <div className="row-label">
                  <div className="icon-wrap">{cat.icon}</div>
                  <span>{cat.title}</span>
                </div>
                <div className="row-content">
                  {cat.items.map((item, idx) => (
                    <React.Fragment key={item.id}>
                      <span className="item-link" onClick={() => handleToAllSongs(item.id)}>
                        {item.value}
                      </span>
                      {/* 最后一项不显示分割线 */}
                      {idx !== cat.items.length - 1 && <span className="divider">|</span>}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </CategoryPopoverWrapper>
  )
}

export default memo(Category)
