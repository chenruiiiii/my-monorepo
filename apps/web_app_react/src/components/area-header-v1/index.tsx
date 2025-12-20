import React, { memo } from 'react'
import type { ReactNode } from 'react'
import { HeaderV1Wrapper } from './style'
import { Link, NavLink } from 'react-router-dom'

interface IProps {
  children?: ReactNode
  title: string
  keywords?: any[]
  moreText?: string
  moreLink: string
}

const AreaHeaderV1: React.FC<IProps> = (props) => {
  const { title, moreText, moreLink, keywords } = props

  return (
    <HeaderV1Wrapper className="sprite_02">
      <div className="left">
        <h3 className="title">{title}</h3>
        <div className="keywords">
          {keywords &&
            keywords.map((item) => (
              <div className="item" key={item.id}>
                <span className="link">{item}</span>
                <span className="divider">|</span>
              </div>
            ))}
        </div>
      </div>
      <div className="right">
        <Link className="more" to={moreLink}>
          {moreText || '更多'}
        </Link>
        <i className="sprite_02 icon"></i>
      </div>
    </HeaderV1Wrapper>
  )
}

export default memo(AreaHeaderV1)
