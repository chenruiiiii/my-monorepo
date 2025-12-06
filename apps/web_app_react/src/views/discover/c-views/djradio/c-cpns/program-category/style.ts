import styled from 'styled-components'

export const CategoryWrapper = styled.div`
  /* --- 顶部分类图标 --- */
  .category-section {
    margin-bottom: 20px;
  }

  .category-grid {
    display: flex;
    flex-wrap: wrap;
  }

  .category-item {
    width: 11%; /* 一行大约 9 个 */
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 20px;
    cursor: pointer;
  }

  .category-item:hover .cat-name {
    color: #c20c0c;
  }

  .cat-icon {
    width: 48px;
    height: 48px;
    /* 占位背景，实际请替换为网易云的 sprite 图片 URL */
    background-image: url('https://s2.music.126.net/style/web2/img/radio_bg.png');
    background-repeat: no-repeat;
    margin-bottom: 5px;
    /* 如果背景图加载失败，显示一个灰色圆圈占位 */
    background-color: #f7f7f7;
    border-radius: 50%;
  }

  .cat-name {
    font-size: 12px;
    color: #888;
  }

  /* 轮播点 */
  .dots-indicator {
    text-align: center;
    height: 20px;
  }
  .dot {
    display: inline-block;
    width: 20px;
    height: 20px;
    background: #ddd;
    border-radius: 50%;
    transform: scale(0.4);
    margin: 0 2px;
    cursor: pointer;
  }
  .dot.active {
    background: #c20c0c;
  }
`
