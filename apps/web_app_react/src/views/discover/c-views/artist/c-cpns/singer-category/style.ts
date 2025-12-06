import styled from 'styled-components'

export const SingerCategoryWrapper = styled.div`
  width: 320px;
  background-color: #f9f9f9;
  border: 1px solid #d3d3d3;
  padding: 0 10px 40px 10px;
  font-family: 'Microsoft YaHei', sans-serif;

  .menu-group {
    margin-top: 15px;
  }

  .group-title {
    font-size: 16px;
    font-weight: bold;
    color: #333;
    margin: 0 0 10px 10px; /* 左对齐缩进 */
    padding-left: 5px;
  }

  .group-list {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .list-item {
    height: 29px;
    line-height: 29px;
    padding-left: 27px;
    font-size: 12px;
    color: #333;
    cursor: pointer;
    background: url('https://s2.music.126.net/style/web2/img/singer.png') no-repeat 0 9999px; /* 预留给雪碧图 */
    margin-bottom: 2px;
  }

  /* 选中状态 */
  .list-item.active {
    color: #c20c0c; /* 网易红 */
    font-weight: bold;
    background-color: #fff; /* 选中时背景变白 */
    border: 1px solid #d3d3d3; /* 选中时的边框 */
    border-right: none; /* 与右侧内容融合 */
  }

  /* 简单的分割线 */
  .divider {
    margin: 10px 0;
    border-bottom: 1px solid #d3d3d3;
    width: 90%;
    margin-left: 5%;
  }

  /* 模拟截图中的正方形小点 (Bullet) */
  .list-item .bullet {
    display: inline-block;
    width: 4px;
    height: 4px;
    background-color: #c20c0c; /* 默认灰色，选中变红? 截图里似乎全是灰点，选中变红字 */
    margin-right: 8px;
    vertical-align: middle;
    display: none; /* 默认隐藏，只有 active 显示，或者看截图风格调整 */
  }
`
