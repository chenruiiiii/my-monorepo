import type { ReactNode } from "react"
import React, { memo } from "react"

interface IProps {
  children?: ReactNode
}

const AppFooter: React.FC<IProps> = () => {
  return (
    <div>
      <div></div>
    </div>
  )
}

export default memo(AppFooter)
