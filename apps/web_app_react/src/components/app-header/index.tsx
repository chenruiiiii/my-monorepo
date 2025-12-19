import React, { memo } from 'react'
import type { ReactNode } from 'react'
import { HeaderLeft, HeaderRight, HeaderWrapper } from './style'
import { NavLink } from 'react-router-dom'
import headerTitles from '../../assets/data/header_title.json'
import Input from 'antd/es/input/Input'
import { SearchOutlined } from '@ant-design/icons'
import { log } from 'console'

interface IProps {
  children?: ReactNode
}
interface IHeaderTitle {
  title: string
  link: string
  type: string
}

const AppHeader: React.FC<IProps> = () => {
  const showItem = (item: IHeaderTitle) => {
    if (item.type === 'path') {
      return (
        <NavLink to={item.link} className={({ isActive }) => (isActive ? 'active' : undefined)}>
          {item.title}
          <div className="triangle "></div>
        </NavLink>
      )
    } else {
      return (
        <a href={item.link} target="_blank">
          {item.title}
        </a>
      )
    }
  }
  const toCreatorCenter = () => {
    window.open('https://music.163.com/#/creatorcenter', '_blank')
  }
  return (
    <HeaderWrapper>
      <div className="content wrap-v1">
        <HeaderLeft>
          <a href="/" className="logo sprite_01" target="_blank" rel="noreferrer">
            网易云音乐
          </a>
          <div className="title-list">
            {headerTitles.map((item: IHeaderTitle) => (
              <div className="item" key={item.title}>
                {showItem(item)}
              </div>
            ))}
          </div>
        </HeaderLeft>
        <HeaderRight>
          {/* <Input
            className="search"
            placeholder="音乐/视频/电台/用户"
            style={{ fontSize: '12px' }}
            prefix={<SearchOutlined />}
          /> */}
          <span className="center" onClick={() => toCreatorCenter()}>
            创作者中心
          </span>
          <span className="login">登录</span>
        </HeaderRight>
      </div>
      <div className="divider"></div>
    </HeaderWrapper>
  )
}

export default memo(AppHeader)
