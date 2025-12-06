import styled from 'styled-components'

export const RankingItemWrapper = styled.div`
  /* 列表容器 */
  .rank-list-container {
    display: flex;
    flex-direction: column;
    background-color: #fff;
    padding: 0; /* 网易云列表通常没有外边距 */
  }

  /* 单行列表项 */
  .rank-item {
    display: flex;
    align-items: center; /* 垂直居中 */
    padding: 10px 20px; /* 上下 10px，左右 20px 间距 */
    cursor: pointer;
    transition: background-color 0.2s ease;
    border-bottom: 1px solid #f2f2f2; /* 极细的分隔线，可选 */
  }

  /* 鼠标悬停高亮 */
  .rank-item:hover {
    background-color: #f5f5f5;
  }

  /* --- 图片区域 --- */
  .rank-cover-wrapper {
    position: relative;
    width: 40px; /* 截图中的小图大约是 40x40 或 50x50 */
    height: 40px;
    margin-right: 15px; /* 图片与文字的间距 */
    flex-shrink: 0; /* 防止图片被压缩 */
  }

  .rank-cover {
    width: 100%;
    height: 100%;
    border-radius: 4px; /* 轻微圆角 */
    object-fit: cover;
    display: block;
  }

  /* --- 文字区域 --- */
  .rank-info {
    display: flex;
    flex-direction: column;
    justify-content: center;
    flex: 1; /* 占满剩余空间 */
    overflow: hidden; /* 防止文字溢出 */
  }

  /* 标题样式 */
  .rank-title {
    font-size: 14px;
    color: #333333; /* 深黑色 */
    margin: 0 0 4px 0; /* 标题与副标题的间距 */
    font-weight: 400; /* 网易云列表标题通常不加粗，或者是常规粗细 */
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis; /* 文字过长显示省略号 */
  }

  /* 更新频率/副标题样式 */
  .rank-update-text {
    font-size: 12px;
    color: #999999; /* 浅灰色 */
    margin: 0;
    line-height: 1;
  }
`
