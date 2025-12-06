import React, { memo } from 'react'
import type { ReactNode } from 'react'
import { BackToTopButton } from './style'

interface IProps {
  children?: ReactNode
}

const ToTop: React.FC<IProps> = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  return (
    <BackToTopButton onClick={scrollToTop}>
      <span className="arrow">^</span>
      <span className="text">TOP</span>
    </BackToTopButton>
  )
}

export default memo(ToTop)
