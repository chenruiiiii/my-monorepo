import React, { memo } from "react"
import type { ReactNode } from "React"

interface IProps {
  children?: ReactNode
}

const Download: React.FC<IProps> = () => {
  return (
    <div>
      <div>Download</div>
    </div>
  )
}

export default memo(Download)
