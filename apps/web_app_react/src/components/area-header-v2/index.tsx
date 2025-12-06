import React, { memo } from 'react'
import type { ReactNode } from 'react'
import { HeaderV2Wrapper, Title, ViewAllLink } from './style'
import { RightOutlined } from '@ant-design/icons'

interface IProps {
  children?: ReactNode
  title: string
  moreLink: string
}

const AreaHeaderV2: React.FC<IProps> = (props) => {
  const { title, moreLink } = props
  return (
    <HeaderV2Wrapper>
      <Title>{title}</Title>
      <ViewAllLink href={moreLink} className="more-link">
        更多 <RightOutlined style={{ fontSize: '10px' }} />
      </ViewAllLink>
    </HeaderV2Wrapper>
  )
}

export default memo(AreaHeaderV2)
