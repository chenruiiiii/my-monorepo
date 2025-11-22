import React, { memo } from "react"
import type { ReactNode } from "React"

interface IProps {
  children?: ReactNode
}

const Artist: React.FC<IProps> = () => {
  return (
    <div>
      <div>Artist</div>
    </div>
  )
}

export default memo(Artist)
