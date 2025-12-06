import styled from 'styled-components'

export const SongsWrapper = styled.div`
  /* 页面整体容器 */
  .playlist-page-container {
    max-width: 980px; /* 网易云音乐常见的页面宽度 */
    margin: 0 auto; /* 页面居中 */
    padding: 40px; /* 整体内边距 */
    background-color: #fff;
  }

  /* --- 标题行样式 Start --- */
  .playlist-header {
    display: flex;
    justify-content: space-between; /* 左右两侧内容分开对齐 */
    align-items: flex-end; /* 底部对齐，配合红线 */
    padding-bottom: 10px;
    margin-bottom: 20px;
    border-bottom: 2px solid #c20c0c; /* 底部的红色横线 */
    font-family: 'Microsoft Yahei', Arial, Helvetica, sans-serif;
  }

  /* 左侧：标题和分类选择器 */
  .header-left {
    display: flex;
    align-items: center;
    position: relative;
  }

  .header-left .title {
    font-size: 24px;
    font-weight: normal;
    color: #333;
    margin: 0;
    margin-right: 20px;
  }

  .category-selector {
    display: flex;
    align-items: center;
    padding: 0 10px;
    height: 31px;
    line-height: 31px;
    border: 1px solid #c4c4c4;
    border-radius: 3px;
    color: #0c73c2;
    text-decoration: none;
    font-size: 12px;
    background: #fff;
    /* 简单的背景渐变模拟 */
    background: linear-gradient(to bottom, #fff 0%, #f8f8f8 100%);
  }

  .category-selector:hover {
    background: #f8f8f8;
  }

  /* 右侧：热门按钮 */
  .header-right .hot-button {
    display: inline-block;
    width: 46px;
    height: 29px;
    line-height: 29px;
    text-align: center;
    background-color: #c20c0c;
    color: #fff;
    text-decoration: none;
    font-size: 12px;
    border-radius: 3px;
  }
  .header-right .hot-button:hover {
    background-color: #a40a0a;
  }
  /* --- 标题行样式 End --- */

  /* --- 歌单列表网格样式 Start --- */
  .playlist-grid {
    display: grid;
    /* 核心：创建5列，每列宽度相等 */
    grid-template-columns: repeat(5, 1fr);
    /* 设置网格项之间的间距：垂直间距30px，水平间距20px */
    gap: 30px 20px;
  }

  /* 注意：你只需要将你写好的单个 item 组件放在 .playlist-grid 容器内即可。
  Grid 布局会自动将它们按顺序排列成 5 列。
*/
  /* --- 歌单列表网格样式 End --- */
`
