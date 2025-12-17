import type { ReactNode } from 'react'
import React, { memo, useState } from 'react'
import { LyricsWrapper } from './style'

interface IProps {
  children?: ReactNode
}

const mockLyrics = `飞机飞过天空 天空之城
落雨下的黄昏的我们
此刻我在异乡的夜里
想念着你熟悉的笑容

我想回到过去 沉淀这所有
天空之城在哭泣 迷失透明的你
爱情不过是生活的皮
折叠着也好看着你
`

const LyricsPanel: React.FC<IProps> = () => {
  const [expanded, setExpanded] = useState(false)

  return (
    <LyricsWrapper>
      <div className="title">歌词</div>
      <div className="content" style={expanded ? { maxHeight: 'none' } : undefined}>
        {mockLyrics.split('\n').map((line, index) => (
          <div key={index}>{line}</div>
        ))}
      </div>
      <div className="toggle" onClick={() => setExpanded(!expanded)}>
        {expanded ? '收起' : '展开'}
      </div>
    </LyricsWrapper>
  )
}

export default memo(LyricsPanel)


