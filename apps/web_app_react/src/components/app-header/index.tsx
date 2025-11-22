import React, { memo } from "react"
import type { ReactNode } from "react"
import { HeaderLeft, HeaderRight, HeaderWrapper } from "./style"
import { NavLink } from "react-router-dom"
import headerTitles from "../../assets/data/header_title.json"
import Input from "antd/es/input/Input"
import { SearchOutlined } from "@ant-design/icons"

interface IProps {
  children?: ReactNode
}
interface IHeaderTitle {
  title: string;
  link: string;
  type: string;
}

const AppHeader: React.FC<IProps> = () => {
  const showItem = (item: IHeaderTitle) => {
    if (item.type === 'path') {
      return <NavLink to={item.link} className={({ isActive }) => isActive ? 'active' : undefined}>
        {item.title}
        <i className="icon sprite_01"></i>
      </NavLink>
    } else {
      return <a href={item.link} target="_blank">{item.title}</a>
    }
  }
  return (
    <HeaderWrapper>
      <div className="content wrap-v1">
        <HeaderLeft>
          <a href="/" className="logo sprite_01" target="_blank" rel="noreferrer">
            网易云音乐
          </a>
          <div className="title-list">
            {
              headerTitles.map((item:IHeaderTitle) => (
                <div className="item" key={item.title}>
                  {showItem(item)}
                </div>
              ))
            }
          </div>
        </HeaderLeft> 
        <HeaderRight>
          <Input
            className="search"
            placeholder="音乐/视频/电台/用户"
            prefix={<SearchOutlined />}
          />
          <span className="center">创作者中心</span>
          <span className="login">登录</span>
        </HeaderRight>
      </div>
      <div className="divider"></div>
    </HeaderWrapper>
  )
}

export default memo(AppHeader)
