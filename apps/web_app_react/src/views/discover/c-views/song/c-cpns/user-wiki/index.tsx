import type { ReactNode } from 'react'
import React, { memo } from 'react'
import { UserWikiWrapper } from './style'

interface IProps {
  children?: ReactNode
}

const UserWiki: React.FC<IProps> = () => {
  return (
    <UserWikiWrapper>
      <div className="title">用户wiki</div>
      {/* 这里放用户贡献内容 */}
    </UserWikiWrapper>
  )
}

export default memo(UserWiki)


