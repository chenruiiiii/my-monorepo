import React, { memo } from 'react'
import type { ReactNode } from 'react'
import { AreaHeaderV4Wrapper } from './style'

interface IProps {
  children?: ReactNode
  title: string
  leftContent?: any
  rightContent?: any
}

const AreaHeaderV4: React.FC<IProps> = (props) => {
  const { title, leftContent, rightContent } = props
  console.log(leftContent)

  return (
    <AreaHeaderV4Wrapper>
      <div className="header-left-group">
        <h3 className="header-title">{title}</h3>
        {leftContent && <span className="header-sub">{leftContent}</span>}
      </div>
      {rightContent && <div className="header-right-group">{rightContent}</div>}
    </AreaHeaderV4Wrapper>
  )
}

export default memo(AreaHeaderV4)
