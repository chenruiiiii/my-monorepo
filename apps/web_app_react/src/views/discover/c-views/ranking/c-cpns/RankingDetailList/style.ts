import styled from 'styled-components'

export const DetailListWrapper = styled.div`
  /* 容器 */
  background: #fff;
  padding: 40px 20px;

  :where(.css-dev-only-do-not-override-198drv2).ant-table-wrapper .ant-table.ant-table-small {
    font-size: 12px;
  }

  /* --- 定制 Ant Design Table 样式以还原截图 --- */

  /* 1. 表头样式 */
  .netease-rank-table .ant-table-thead > tr > th {
    background: linear-gradient(to bottom, #fff 0%, #f0f0f0 100%); /* 渐变背景 */
    border-bottom: 1px solid #ccc;
    color: #666;
    font-weight: normal;
    border-right: 1px solid #e0e0e0; /* 竖线分隔 */
    padding: 0 10px 8px;
  }
  /* 去掉最后一个竖线 */
  .netease-rank-table .ant-table-thead > tr > th:last-child {
    border-right: none;
  }

  /* 2. 单元格通用 */
  .netease-rank-table .ant-table-tbody > tr > td {
    border-bottom: none; /* 网易云列表没有明显的横向分割线，靠斑马纹 */
    padding: 6px 10px;
    color: #333;
  }

  /* 3. 斑马纹背景 (偶数行) */
  .netease-rank-table .ant-table-tbody > tr.bg-grey > td {
    background-color: #f7f7f7;
  }
  /* 鼠标悬停 */
  .netease-rank-table .ant-table-tbody > tr:hover > td {
    background-color: #f2f2f2;
  }

  /* --- 列样式细节 --- */

  /* 排名列 */
  .rank-wrapper {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 60px;
  }
  .rank-num {
    font-size: 13px;
    color: #999;
    width: 25px;
    text-align: center;
  }
  /* 前三名数字不需要特殊高亮，截图里也是灰色的，但如果有需要可以加 */

  /* 状态图标: NEW */
  .icon-new {
    font-size: 8px;
    color: #fff;
    background-color: #2ba245; /* 绿色背景 */
    padding: 0 2px;
    border-radius: 1px;
    transform: scale(0.9);
  }

  /* 状态图标: 趋势 */
  .icon-trend {
    font-size: 10px;
    display: flex;
    align-items: center;
  }
  .icon-trend.up {
    color: #c20c0c;
  }
  .icon-trend.down {
    color: #4abbeb;
  }
  .arrow {
    font-style: normal;
    font-family: Arial, Helvetica, sans-serif;
    margin-right: 2px;
  }

  /* 歌曲信息列 */
  .song-info-wrapper {
    display: flex;
    align-items: center;
  }

  /* 前三名的小封面 */
  .song-cover-small {
    width: 50px;
    height: 50px;
    margin-right: 10px;
    object-fit: cover;
  }

  /* 播放图标 */
  .icon-play-circle {
    font-size: 15px;
    color: #b2b2b2;
    margin-right: 8px;
    cursor: pointer;
  }
  .icon-play-circle:hover {
    color: #666;
  }

  /* 歌名与别名 */
  .song-title-main {
    color: #333;
    margin-right: 4px;
  }
  /* 前三名的歌名通常加粗? 截图里似乎没有明显加粗，保持正常 */

  .song-alias {
    color: #aeaeae; /* 灰色副标题 */
  }

  /* 时长列 */
  .col-duration {
    color: #666;
    font-family: Arial, Helvetica, sans-serif;
  }

  /* 歌手列 */
  .col-singer {
    color: #333;
  }

  /* 前三名行高处理 (如果有图片，行高会自动被图片撑开，无需额外 CSS) */
`
