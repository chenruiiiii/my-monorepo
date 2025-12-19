import React, { memo } from 'react'
import type { ReactNode } from 'react'
import { DetailTitleWrapper } from './style'
import MyEmpty from '@/components/my-empty'
import { Divider } from 'antd'

interface IProps {
  children?: ReactNode
  titleInfo?: any
}

const RankingDetailTitle: React.FC<IProps> = (props) => {
  const data = props.titleInfo
  // const data = {
  //   title: '飙升榜',
  //   updateTime: '12月02日',
  //   updateFrequency: '（刚刚更新）',
  //   coverImg:
  //     'http://p3.music.126.net/rIi7Qzy2i2Y_1QD7cd0MYA==/109951170048506929.jpg?param=150y150', // 飙升榜真实封面示例
  //   stats: {
  //     collection: '4175364',
  //     share: '16833',
  //     comment: '226045',
  //   },
  // }
  return (
    <DetailTitleWrapper>
      {data ? (
        <>
          {/* 左侧封面 */}
          <div className="cover-container">
            <img src={data.coverImg} alt={data.title} className="cover-img" />
            <span className="cover-mask"></span>
          </div>

          {/* 右侧内容 */}
          <div className="content-container">
            {/* 标题 */}
            <h2 className="header-title">{data.title}</h2>

            {/* 更新时间 */}
            <div className="update-info">
              <i className="icon-clock"></i>
              <span className="update-label">最近更新：{data.updateTime}</span>
              <span className="update-freq">{data.updateFrequency}</span>
            </div>

            {/* 按钮工具栏 */}
            <div className="action-toolbar">
              {/* 组合播放按钮 */}
              <div className="btn-group-play">
                <button className="btn btn-blue btn-play-main">
                  <span className="icon-play-white"></span>
                  播放<span className="br"></span>
                </button>
                <button className="btn btn-blue btn-play-add">+</button>
              </div>

              {/* 收藏按钮 */}
              <button className="btn btn-grey">
                <span className="icon-folder"></span>
                <span>({data.stats.collection})</span>
              </button>

              {/* 分享按钮 */}
              <button className="btn btn-grey">
                <span className="icon-share"></span>
                <span>({data.stats.share})</span>
              </button>

              {/* 下载按钮 */}
              <button className="btn btn-grey">
                <span className="icon-download"></span>
                <span style={{ width: '30px' }}>下载</span>
              </button>

              {/* 评论按钮 */}
              <button className="btn btn-grey">
                <span className="icon-comment"></span>
                <span>({data.stats.comment})</span>
              </button>
            </div>
          </div>
        </>
      ) : (
        <>
          <MyEmpty />
        </>
      )}
    </DetailTitleWrapper>
  )
}

export default memo(RankingDetailTitle)
