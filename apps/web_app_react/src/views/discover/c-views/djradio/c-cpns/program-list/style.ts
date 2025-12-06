import styled from 'styled-components'

export const ListWrapper = styled.div`
  /* --- 左右分栏布局 --- */
  .main-content-split {
    display: flex;
    justify-content: space-between;
  }

  .col-left,
  .col-right {
    width: 48%; /* 左右各占一半左右，中间留空 */
  }

  .link-more {
    font-size: 12px;
    color: #666;
    text-decoration: none;
  }
  .link-more:hover {
    text-decoration: underline;
  }

  /* --- 左侧：推荐节目列表 --- */
  .recommend-list {
    border: 1px solid #e2e2e2;
    border-top: none; /* 顶部有 Header 的红线，所以去掉上边框 */
  }

  .rec-item {
    display: flex;
    align-items: center;
    padding: 10px;
    cursor: pointer;
  }
  .rec-item:hover {
    background-color: #eee;
  }
  .rec-item.bg-grey {
    background-color: #f7f7f7;
  }

  .rec-cover {
    width: 40px;
    height: 40px;
    margin-right: 10px;
    cursor: pointer;
  }

  .rec-info {
    flex: 1; /* 占满剩余中间空间 */
    overflow: hidden;
    margin-right: 10px;
  }

  .rec-title {
    font-size: 12px;
    color: #333;
    margin: 0 0 4px 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .rec-title:hover {
    text-decoration: underline;
  }

  .rec-desc {
    font-size: 12px;
    color: #999;
    margin: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .rec-tag {
    border: 1px solid #999;
    color: #999;
    font-size: 12px;
    padding: 0 6px;
    height: 20px;
    line-height: 18px; /* 垂直居中 */
    cursor: pointer;
  }
  .rec-tag:hover {
    border-color: #666;
    color: #666;
  }

  /* --- 右侧：节目排行榜 --- */
  .rank-list-dj {
    border: 1px solid #e2e2e2;
    border-top: none;
  }

  .rank-item-dj {
    display: flex;
    align-items: center;
    padding: 10px;
    position: relative;
  }
  .rank-item-dj:hover {
    background-color: #eee;
  }
  .rank-item-dj.bg-grey {
    background-color: #f7f7f7;
  }

  /* 排名区域 */
  .rank-num-box {
    width: 30px;
    text-align: center;
    margin-right: 10px;
  }
  .num {
    font-size: 14px;
    color: #666;
    line-height: 1.2;
  }
  .num.top-three {
    color: #da4545; /* 前三名红色 */
    font-weight: bold;
  }

  /* 趋势图标 */
  .trend {
    font-size: 10px;
    color: #999;
  }
  .trend.up {
    color: #ba2226;
  }
  .trend.down {
    color: #4abbeb;
  }
  .trend-box {
    line-height: 1;
  }

  .rank-cover {
    width: 40px;
    height: 40px;
    margin-right: 10px;
  }

  .rank-info {
    flex: 1;
    width: 0; /* 配合 flex:1 实现文字截断的关键 */
    margin-right: 10px;
  }

  .rank-title {
    font-size: 12px;
    color: #333;
    margin: 0 0 4px 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .rank-artist {
    font-size: 12px;
    color: #999;
    margin: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* 热度进度条 */
  .hot-bar {
    width: 80px;
    height: 6px;
    background-color: #e8e8e8; /* 底色灰色 */
    border-radius: 3px;
    overflow: hidden;
  }

  .hot-bar-inner {
    height: 100%;
    background-color: #c7c7c7; /* 进度条深灰色 */
  }
`
