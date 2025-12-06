import styled from 'styled-components'

export const AreaHeaderV4Wrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end; /* 底部对齐，因为标题字号大，副标题字号小 */
  padding: 0 10px 8px 0; /* 右侧留白，底部留白 */
  border-bottom: 2px solid #c20c0c; /* 网易云经典的红色底边框 */
  margin-bottom: 20px;
  font-family: 'Microsoft YaHei', sans-serif;

  .header-left-group {
    display: flex;
    align-items: flex-end;
  }

  .header-title {
    font-size: 20px;
    line-height: 28px;
    font-weight: normal;
    color: #333;
    margin: 0;
    margin-right: 20px;
  }

  .header-sub {
    font-size: 12px;
    color: #666;
    margin-bottom: 5px; /* 微调以对齐 */
  }

  .header-right-group {
    font-size: 12px;
    color: #666;
    margin-bottom: 5px;
  }

  /* 截图右侧特殊的红色高亮样式 */
  .highlight-count {
    color: #c20c0c;
    font-weight: bold;
  }
`
