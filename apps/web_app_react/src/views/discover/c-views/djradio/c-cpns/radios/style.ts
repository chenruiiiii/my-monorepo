import styled from 'styled-components'

export const MusicRadioWrapper = styled.div`
  .podcast-featured-container {
    width: 100%; /* 或固定宽度如 980px */
    background-color: #fff;
    font-family: 'Microsoft YaHei', Arial, Helvetica, sans-serif;
  }

  /* --- 头部样式 --- */
  .section-header {
    height: 40px;
    border-bottom: 2px solid #c20c0c; /* 网易云经典的红色底边框 */
    display: flex;
    justify-content: space-between;
    align-items: flex-end; /* 底部对齐 */
    padding-bottom: 5px; /* 文字与红线的间距 */
    margin-bottom: 20px;
  }

  .header-title {
    font-size: 24px;
    font-weight: normal;
    color: #333;
  }

  .header-more {
    font-size: 12px;
    color: #666;
    text-decoration: none;
    margin-right: 10px;
  }
  .header-more:hover {
    text-decoration: underline;
  }

  /* --- 网格布局样式 --- */
  .featured-grid {
    display: flex;
    flex-wrap: wrap; /* 允许换行 */
    margin-bottom: 20px;
    border-top: none; /* 去掉上边框，因为有红线了 */
  }

  /* 单个卡片项 */
  .featured-item {
    width: 48%; /* 一行两个，占据 50% 宽度 */
    margin: 0 8px;
    box-sizing: border-box; /* 边框计算在宽度内 */
    display: flex;
    padding: 20px 0;
    border-bottom: 1px solid #e2e2e2; /* 底部灰线 */
    background: #fff;
    transition: background-color 0.2s;
  }

  /* 去掉第二列的右边框，防止双重边框 */
  .featured-item:nth-child(n + 3) {
    border-bottom: none;
  }
  /* 去掉最后两个（如果是两行）的底部边框，视具体设计而定，截图似乎有框 */
  /* .featured-item:nth-last-child(-n+2) { border-bottom: none; } */

  .featured-item:hover {
    background-color: #f5f5f5; /* 悬停微灰效果 */
  }

  /* --- 卡片内部细节 --- */
  .item-cover-wrapper {
    width: 120px;
    height: 120px;
    flex-shrink: 0; /* 防止图片被压缩 */
    margin-right: 20px;
    cursor: pointer;
  }

  .item-cover {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .item-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center; /* 文字垂直居中 */
  }

  .item-title {
    font-size: 18px;
    font-weight: bold;
    margin: 0 0 12px 0;
    line-height: 1.2;
  }

  .item-title a {
    color: #333;
    text-decoration: none;
  }
  .item-title a:hover {
    text-decoration: underline;
  }

  .item-desc {
    font-size: 14px;
    color: #999;
    line-height: 1.5;
    margin: 0;

    /* 多行文本溢出省略 (Webkit) */
    display: -webkit-box;
    -webkit-line-clamp: 2; /* 限制显示两行 */
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`
