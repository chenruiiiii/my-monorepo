import React, { memo } from 'react'
import type { ReactNode } from 'react'
import { TagWrapper } from './style'
import { Tag } from 'antd'

interface IProps {
  children?: ReactNode
}

const MyTag: React.FC<IProps> = () => {
  return (
    <TagWrapper>
      <Tag></Tag>
    </TagWrapper>
  )
}

export default memo(MyTag)
