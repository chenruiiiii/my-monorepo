import React, { memo } from 'react'
import type { ReactNode } from 'react'
import { ListWrapper } from './style'
import AreaHeaderV4 from '@/components/area-header-v4'

interface IProps {
  children?: ReactNode
}

const ProgramList: React.FC<IProps> = () => {
  // --- 模拟数据：推荐节目 (左侧) ---
  const recommendList = [
    {
      id: 1,
      title: '22年前的这些歌正当红',
      desc: '依听就爱',
      category: '音乐播客',
      cover: 'https://p2.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg',
    },
    {
      id: 2,
      title: 'Beastie Boys《Sabotage》没上榜却改变摇滚...',
      desc: '摇滚群星闪耀时·Ztalk',
      category: '音乐播客',
      cover: 'https://p2.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg',
    },
    {
      id: 3,
      title: '刻进我DNA里的那些动漫旋律',
      desc: '多来听听吧',
      category: '音乐播客',
      cover: 'https://p2.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg',
    },
    // ... 更多数据
  ]

  // --- 模拟数据：节目排行榜 (右侧) ---
  const rankList = [
    {
      rank: 1,
      trend: 'same', // same, up, down
      delta: 0,
      title: '汤令山 Gareth.T 玻璃',
      artist: '汤令山 Gareth.T',
      cover: 'https://p2.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg',
      score: 90, // 进度条长度
    },
    {
      rank: 2,
      trend: 'up',
      delta: 2,
      title: '醒着醉(DJ阿智Remix)',
      artist: 'DJ阿智Remix (单曲集合)',
      cover: 'https://p2.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg',
      score: 80,
    },
    {
      rank: 3,
      trend: 'down',
      delta: 1,
      title: '童话 (neosoul)',
      artist: '梦境里的算法改编合集',
      cover: 'https://p2.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg',
      score: 75,
    },
    {
      rank: 4,
      trend: 'down',
      delta: 1,
      title: '千年等一回 (Cover)',
      artist: '不存在的电台',
      cover: 'https://p2.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg',
      score: 60,
    },
    // ...
  ]

  // 渲染趋势图标
  const renderTrend = (item: any) => {
    if (item.trend === 'up') return <span className="trend up">↑{item.delta}</span>
    if (item.trend === 'down') return <span className="trend down">↓{item.delta}</span>
    return <span className="trend same">-0</span>
  }
  return (
    <ListWrapper>
      <div className="main-content-split">
        <div className="col-left">
          <AreaHeaderV4
            title="推荐节目"
            rightContent={
              <a href="/" className="link-more">
                更多&gt;
              </a>
            }
          />
          <div className="recommend-list">
            {recommendList.map((item, index) => (
              <div key={item.id} className={`rec-item ${index % 2 !== 0 ? 'bg-grey' : ''}`}>
                <img src={item.cover} alt="" className="rec-cover" />
                <div className="rec-info">
                  <h4 className="rec-title" title={item.title}>
                    {item.title}
                  </h4>
                  <p className="rec-desc" title={item.desc}>
                    {item.desc}
                  </p>
                </div>
                <div className="rec-tag">{item.category}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 右栏：节目排行榜 */}
        <div className="col-right">
          <AreaHeaderV4
            title="节目排行榜"
            rightContent={
              <a href="/" className="link-more">
                更多&gt;
              </a>
            }
          />
          <div className="rank-list-dj">
            {rankList.map((item, index) => (
              <div key={item.rank} className={`rank-item-dj ${index % 2 !== 0 ? 'bg-grey' : ''}`}>
                {/* 排名与趋势 */}
                <div className="rank-num-box">
                  <div className={`num ${item.rank <= 3 ? 'top-three' : ''}`}>
                    {item.rank < 10 ? `0${item.rank}` : item.rank}
                  </div>
                  <div className="trend-box">{renderTrend(item)}</div>
                </div>

                {/* 封面 */}
                <img src={item.cover} alt="" className="rank-cover" />

                {/* 文本信息 */}
                <div className="rank-info">
                  <h4 className="rank-title" title={item.title}>
                    {item.title}
                  </h4>
                  <p className="rank-artist" title={item.artist}>
                    {item.artist}
                  </p>
                </div>

                {/* 热度条 (截图右侧的灰色条) */}
                <div className="hot-bar">
                  <div className="hot-bar-inner" style={{ width: `${item.score}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ListWrapper>
  )
}

export default memo(ProgramList)
