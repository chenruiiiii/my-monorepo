import React, { memo } from "react"
import type { ReactNode } from "React"

interface IProps {
  children?: ReactNode
}

const Songs: React.FC<IProps> = () => {
  return (
    <div>
      <div>Songs</div>
    </div>
  )
}

export default memo(Songs)
