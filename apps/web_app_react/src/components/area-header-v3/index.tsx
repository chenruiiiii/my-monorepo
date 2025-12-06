import React, { memo } from 'react'
import type { ReactNode } from 'react'
import { AreaHeaderV3Wrapper } from './style'

interface IProps {
  children?: ReactNode
  title: string
}

const AreaHeaderV3: React.FC<IProps> = (props) => {
  return (
    <AreaHeaderV3Wrapper>
      <div>{props.title}</div>
    </AreaHeaderV3Wrapper>
  )
}

export default memo(AreaHeaderV3)
