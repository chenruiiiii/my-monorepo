import React, { memo } from "react"
import type { ReactNode } from "React"

interface IProps {
  children?: ReactNode
}

const Album: React.FC<IProps> = () => {
  return (
    <div>
      <div>Album</div>
    </div>
  )
}

export default memo(Album)
