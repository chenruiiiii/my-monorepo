import type { ReactNode } from 'react'
import React, { memo } from 'react'
import { DownloadWrapper } from './style'

interface IProps {
  children?: ReactNode
}

const DownloadPanel: React.FC<IProps> = () => {
  return (
    <DownloadWrapper>
      <div className="title">网易云音乐多端下载</div>
      {/* 这里放下载图标区域 */}
    </DownloadWrapper>
  )
}

export default memo(DownloadPanel)


