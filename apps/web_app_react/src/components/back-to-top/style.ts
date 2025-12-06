import styled from 'styled-components'

// --- 回到顶部按钮样式 ---
export const BackToTopButton = styled.div`
  position: absolute;
  right: -60px; /* 在主内容右侧 */
  bottom: 100px; /* 大概的位置 */
  width: 49px;
  height: 44px;
  background-color: #f5f5f5;
  border: 1px solid #d3d3d3;
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #888;

  &:hover {
    background-color: #ededed;
  }

  .arrow {
    font-size: 16px;
    line-height: 1;
    margin-bottom: -2px;
  }

  .text {
    font-size: 10px;
  }
`
