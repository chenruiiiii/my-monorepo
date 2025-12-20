import React from 'react'
import {
  GlobalOutlined,
  FormatPainterOutlined,
  CoffeeOutlined,
  SmileOutlined,
  AppstoreOutlined,
} from '@ant-design/icons'

export interface CategoryItem {
  id: string 
  value: string
}

export interface Category {
  title: string
  type: string
  icon: React.ReactElement
  items: CategoryItem[]
}

export const category: Category[] = [
  {
    title: '语种',
    type: 'language',
    icon: <GlobalOutlined />,
    items: [
      { id: '1', value: '华语' },
      { id: '2', value: '欧美' },
      { id: '3', value: '日语' },
      { id: '4', value: '韩语' },
      { id: '5', value: '粤语' }
    ]
  },
  {
    title: '风格',
    type: 'style',
    icon: <FormatPainterOutlined />,
    items: [
      { id: '6', value: '流行' },
      { id: '7', value: '摇滚' },
      { id: '8', value: '民谣' },
      { id: '9', value: '电子' },
      { id: '10', value: '舞曲' },
      { id: '11', value: '说唱' },
      { id: '12', value: '轻音乐' },
      { id: '13', value: '爵士' },
      { id: '14', value: '乡村' },
      { id: '15', value: 'R&B/Soul' },
      { id: '16', value: '古典' },
      { id: '17', value: '民族' },
      { id: '18', value: '英伦' },
      { id: '19', value: '金属' },
      { id: '20', value: '朋克' },
      { id: '21', value: '蓝调' }
    ]
  },
  {
    title: '场景',
    type: 'scene',
    icon: <CoffeeOutlined />,
    items: [
      { id: '22', value: '清晨' },
      { id: '23', value: '夜晚' },
      { id: '24', value: '学习' },
      { id: '25', value: '工作' },
      { id: '26', value: '午休' },
      { id: '27', value: '下午茶' },
      { id: '28', value: '地铁' },
      { id: '29', value: '驾车' },
      { id: '30', value: '运动' },
      { id: '31', value: '旅行' },
      { id: '32', value: '散步' },
      { id: '33', value: '酒吧' }
    ]
  },
  {
    title: '情感',
    type: 'emotion',
    icon: <SmileOutlined />,
    items: [
      { id: '34', value: '怀旧' },
      { id: '35', value: '清新' },
      { id: '36', value: '浪漫' },
      { id: '37', value: '伤感' },
      { id: '38', value: '治愈' },
      { id: '39', value: '放松' },
      { id: '40', value: '孤独' },
      { id: '41', value: '感动' },
      { id: '42', value: '兴奋' },
      { id: '43', value: '快乐' },
      { id: '44', value: '安静' },
      { id: '45', value: '思念' }
    ]
  },
  {
    title: '主题',
    type: 'theme',
    icon: <AppstoreOutlined />,
    items: [
      { id: '46', value: '综艺' },
      { id: '47', value: '影视原声' },
      { id: '48', value: 'ACG' },
      { id: '49', value: '儿童' },
      { id: '50', value: '校园' },
      { id: '51', value: '游戏' },
      { id: '52', value: '70后' },
      { id: '53', value: '80后' },
      { id: '54', value: '90后' },
      { id: '55', value: '网络歌曲' },
      { id: '56', value: 'KTV' },
      { id: '57', value: '经典' },
      { id: '58', value: '翻唱' },
      { id: '59', value: '吉他' },
      { id: '60', value: '钢琴' }
    ]
  }
]

export const HomeCategory: CategoryItem[] = [
  { id: '1', value: '华语' },
  { id: '6', value: '流行' },
  { id: '7', value: '摇滚' },
  { id: '8', value: '民谣' },
  { id: '9', value: '电子' }
]