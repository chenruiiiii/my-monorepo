import React, { memo } from "react"
import type { ReactNode } from "React"

interface IProps {
  children?: ReactNode
}

const Mine: React.FC<IProps> = () => {
  return (
    <div>
      <div>Mine</div>
    </div>
  )
}

export default memo(Mine)
