import styled from 'styled-components'

export const SortListWrapper = styled.div`
  .singer-list-container {
    flex: 1; /* 占满右侧剩余空间 */
    padding: 40px;
    background-color: #fff;
    border: 1px solid #d3d3d3;
    border-left: none; /* 避免与左侧边框重叠 */
  }

  /* --- 红色下划线标题 --- */
  .section-header-red {
    height: 40px;
    border-bottom: 2px solid #c20c0c;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    padding-bottom: 5px;
    margin-bottom: 20px;
  }

  .mt-40 {
    margin-top: 40px;
  }

  .section-title {
    font-size: 24px;
    font-weight: normal;
    color: #333;
    margin: 0;
    font-family: 'Microsoft YaHei', sans-serif;
  }

  .section-more {
    font-size: 12px;
    color: #666;
    text-decoration: none;
  }

  /* --- 图片网格布局 --- */
  .singer-grid {
    display: flex;
    flex-wrap: wrap;
    margin-right: -15px; /* 抵消最右侧间距 */
  }

  .singer-card {
    width: 130px; /* 截图里每行5个，固定宽度比较稳 */
    margin-right: 18px; /* 间距 */
    margin-bottom: 30px;
  }
  /* 每行第5个去掉右边距，防止换行 */
  .singer-card:nth-child(5n) {
    margin-right: 0;
  }

  .card-cover-wrapper {
    width: 130px;
    height: 130px;
    position: relative;
    margin-bottom: 8px;
    cursor: pointer;
  }

  .card-cover {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  /* 模拟图片边缘的遮罩/阴影效果 */
  .card-mask {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    box-shadow: inset 0 0 1px rgba(0, 0, 0, 0.3); /* 轻微内阴影 */
  }

  .card-info {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .singer-name {
    font-size: 14px;
    color: #000;
    cursor: pointer;
  }
  .singer-name:hover {
    text-decoration: underline;
  }

  /* 模拟截图中的红色个人主页小图标 */
  .icon-user-home {
    display: inline-block;
    width: 17px;
    height: 18px;
    background-color: #c20c0c; /* 红色圆 */
    border-radius: 50%;
    /* 这里简化处理，实际上应该用 background-image */
    position: relative;
    cursor: pointer;
  }
  /* 用伪元素画一个小人头模拟图标内容 */
  .icon-user-home::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 8px;
    height: 8px;
    background: #fff;
    border-radius: 50%;
  }

  /* --- 底部文本列表样式 --- */
  .text-list-grid {
    border-top: 1px dotted #ccc; /* 虚线分隔 */
    padding-top: 20px;
    display: flex;
    flex-wrap: wrap;
  }

  .text-item {
    width: 20%; /* 每行5个 */
    height: 30px;
    display: flex;
    align-items: center;
    font-size: 12px;
  }

  .text-name {
    color: #333;
    margin-right: 5px;
    font-weight: bold; /* 截图底部名字似乎有加粗 */
    cursor: pointer;
  }
  .text-name:hover {
    text-decoration: underline;
  }

  /* 小号的图标 */
  .icon-user-home-small {
    display: inline-block;
    width: 14px;
    height: 14px;
    background-color: #c20c0c;
    border-radius: 50%;
    cursor: pointer;
  }
`
