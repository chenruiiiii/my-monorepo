import React, { memo } from 'react'
import type { ReactNode } from 'react'
import { DetailListWrapper } from './style'
import AreaHeaderV4 from '@/components/area-header-v4'
import { PlayCircleOutlined } from '@ant-design/icons'
import { Table } from 'antd'
import MyEmpty from '@/components/my-empty'

interface IProps {
  children?: ReactNode
  songs?: any
  highlightCount?: string
}

const RankingDetailList: React.FC<IProps> = (props) => {
  const data = props.songs
  const { highlightCount } = props
  // const data = [
  //   {
  //     key: '1',
  //     rank: 1,
  //     status: 'new', // new, up, down, same
  //     title: '爱情的索嗨',
  //     alias: '',
  //     duration: '02:22',
  //     singer: '广东烂仔Zaage炸鸡/广东...',
  //     cover: 'https://p2.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg', // 仅前三名需要
  //   },
  //   {
  //     key: '2',
  //     rank: 2,
  //     status: 'new',
  //     title: '起舞吧 - (Dance now!)',
  //     alias: '',
  //     duration: '03:18',
  //     singer: '十个勤天',
  //     cover: 'https://p2.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg',
  //   },
  //   {
  //     key: '3',
  //     rank: 3,
  //     status: 'new',
  //     title: '帧帧瞬间',
  //     alias: '(2024网易云音乐年度...)',
  //     duration: '02:30',
  //     singer: 'Youzee Music',
  //     cover: 'https://p2.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg',
  //   },
  //   {
  //     key: '4',
  //     rank: 4,
  //     status: 'down',
  //     delta: 3,
  //     title: 'Shower',
  //     alias: '(小黄)',
  //     duration: '03:31',
  //     singer: 'Rapeter',
  //   },
  //   {
  //     key: '11',
  //     rank: 11,
  //     status: 'up',
  //     delta: 68,
  //     title: '桃子',
  //     alias: '',
  //     duration: '03:30',
  //     singer: '吴琳珂Moske',
  //   },
  //   // ... 更多数据可以按需添加
  // ]

  // --- 渲染辅助函数：状态图标 (NEW/箭头) ---
  const renderStatus = (record: any) => {
    if (record.status === 'new') {
      return <span className="icon-new">NEW</span>
    }
    if (record.status === 'up') {
      return (
        <span className="icon-trend up">
          <i className="arrow">↑</i>
          {record.delta}
        </span>
      )
    }
    if (record.status === 'down') {
      return (
        <span className="icon-trend down">
          <i className="arrow">↓</i>
          {record.delta}
        </span>
      )
    }
    return <span className="icon-trend same">-0</span>
  }
  console.log('data', data)

  const columns = [
    {
      title: '',
      dataIndex: 'rank',
      key: 'rank',
      width: 80,
      className: 'col-rank',
      render: (text: string, record: any) => (
        <div className="rank-wrapper">
          <span className="rank-num">{text}</span>
          <div className="rank-status">{renderStatus(record)}</div>
        </div>
      ),
    },
    {
      title: '标题',
      dataIndex: 'title',
      key: 'title',
      className: 'col-title',
      render: (text: string, record: any) => (
        <div className="song-info-wrapper">
          {/* 前三名显示封面图 */}
          {record.rank <= 3 && record.cover && (
            <img src={record.cover} alt="cover" className="song-cover-small" />
          )}

          <PlayCircleOutlined className="icon-play-circle" />

          <div className="song-text">
            <span className="song-title-main">{text}</span>
            {record.alias && <span className="song-alias">{record.alias}</span>}
          </div>
        </div>
      ),
    },
    {
      title: '时长',
      dataIndex: 'duration',
      key: 'duration',
      width: 55,
      className: 'col-duration',
    },
    {
      title: '歌手',
      dataIndex: 'singer',
      key: 'singer',
      width: 165,
      className: 'col-singer',
    },
  ]
  return (
    <DetailListWrapper>
      {data ? (
        <>
          <AreaHeaderV4
            title="歌曲列表"
            leftContent="100首歌"
            rightContent={
              <span>
                播放：<span className="highlight-count">{highlightCount}</span>次
              </span>
            }
          ></AreaHeaderV4>
          <Table
            dataSource={data}
            columns={columns}
            pagination={false} // 榜单通常不分页或底部加载
            size="small"
            rowClassName={(record, index) => {
              // 模拟斑马纹：前三名特殊高度，后面偶数行灰色背景
              let className = index % 2 !== 0 ? 'bg-grey' : ''
              if (record.rank <= 3) className += ' row-top-three'
              return className
            }}
            className="netease-rank-table"
          />
        </>
      ) : (
        <MyEmpty />
      )}
    </DetailListWrapper>
  )
}

export default memo(RankingDetailList)
