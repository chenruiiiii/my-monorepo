import React, { memo } from "react"
import type { ReactNode } from "React"

interface IProps {
  children?: ReactNode
}

const Ranking: React.FC<IProps> = () => {
  return (
    <div>
      <div>Ranking</div>
    </div>
  )
}

export default memo(Ranking)
