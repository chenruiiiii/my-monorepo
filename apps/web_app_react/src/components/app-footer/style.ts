import styled from 'styled-components'

export const FooterWrapper = styled.footer`
  width: 100%;
  background-color: #f2f2f2;
  border-top: 1px solid #d3d3d3;
  padding: 40px 0 60px;
  font-family: Arial, Helvetica, sans-serif;
  color: #666;
  position: relative;
`

export const ContentArea = styled.div`
  width: 980px; /* 网易云经典宽度 */
  margin: 0 auto;
  position: relative;
`

// --- 图标区域样式 ---
export const IconSection = styled.div`
  display: flex;
  justify-content: center;
  gap: 60px; /* 图标之间的间距 */
  margin-bottom: 60px;
`

export const IconItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;

  &:hover .icon-circle {
    border-color: #333; /* hover 变色效果 */
  }
`

export const IconCircle = styled.div`
  width: 48px;
  height: 48px;
  border: 1px solid #d9d9d9; // 浅灰边框
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: #c20c0c; // 网易红
  background: #fff;
  transition: all 0.3s;
  margin-bottom: 12px;
`

export const IconLabel = styled.span`
  font-size: 12px;
  color: #999;
`

// --- 文本区域样式 ---
export const TextSection = styled.div`
  text-align: center;
  font-size: 12px;
  line-height: 24px;

  a {
    color: #666;
    text-decoration: none;
    &:hover {
      text-decoration: underline;
    }
  }
`

export const LinksRow = styled.div`
  margin-bottom: 10px;

  .divider {
    margin: 0 8px;
    color: #c2c2c2;
  }
`

export const InfoRow = styled.div`
  color: #666;
  margin-bottom: 5px;
`

export const CopyrightRow = styled.div`
  margin-top: 5px;
  color: #666;
`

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
