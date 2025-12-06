import React, { memo } from 'react'
import type { ReactNode } from 'react'
import { MusicRadioWrapper } from './style'
import AreaHeaderV4 from '@/components/area-header-v4'
import { RadioItem } from '../../types'
import MyEmpty from '@/components/my-empty'

interface IProps {
  children?: ReactNode
  title: string
  radios: RadioItem[]
}

const Template: React.FC<IProps> = (props) => {
  const { title, radios } = props
  const rightContent = () => <a href="#">更多&gt;</a>
  return (
    <MusicRadioWrapper>
      <AreaHeaderV4 title={title + '·电台'} rightContent={() => rightContent}></AreaHeaderV4>
      {/* 内容区域：2x2 网格 */}
      <div className="featured-grid">
        {radios && radios.length > 0 ? (
          radios.map((item: RadioItem) => (
            <div key={item.id} className="featured-item">
              {/* 左侧封面 */}
              <div className="item-cover-wrapper">
                <img src={item.picUrl} alt={item.authorName} className="item-cover" />
              </div>

              {/* 右侧文字 */}
              <div className="item-info">
                <h3 className="item-title">
                  <a href={`/program/${item.id}`}>{item.authorName}</a>
                </h3>
                <p className="item-desc">{item.desc}</p>
              </div>
            </div>
          ))
        ) : (
          <MyEmpty />
        )}
      </div>
    </MusicRadioWrapper>
  )
}

export default memo(Template)
