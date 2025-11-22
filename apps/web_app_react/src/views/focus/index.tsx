import React, { memo } from "react"
import type { ReactNode } from "React"

interface IProps {
  children?: ReactNode
}

const Focus: React.FC<IProps> = () => {
  return (
    <div>
      <div>Focus</div>
    </div>
  )
}

export default memo(Focus)
