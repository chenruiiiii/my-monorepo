import React, { memo } from 'react'
import type { ReactNode } from 'react'
import { CommentAreaWrapper } from './style'

interface IProps {
  children?: ReactNode
}

const CommentArea: React.FC<IProps> = () => {
  return (
    <CommentAreaWrapper>
      <div>CommentArea</div>
    </CommentAreaWrapper>
  )
}

export default memo(CommentArea)
