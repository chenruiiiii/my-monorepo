import styled from 'styled-components'

export const StreamerWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  .list {
    width: 100%;
    max-width: 400px; /* 限制宽度以模拟侧边栏或手机效果 */
    background-color: #fff;
    padding: 10px 0;
  }

  /* 单个列表项 */
  .user-item {
    display: flex; /* 使用 Flex 布局 */
    align-items: center; /* 垂直居中 */
    padding: 12px 0; /* 上下内边距 */
    cursor: pointer; /* 鼠标悬停变手型 */
    transition: background-color 0.2s;
  }

  /* 鼠标悬停效果 (可选) */
  .user-item:hover {
    background-color: #f9f9f9;
  }

  /* 左侧头像区域 */
  .avatar-wrapper {
    margin-right: 12px; /* 头像和文字的间距 */
    flex-shrink: 0; /* 防止头像被压缩 */
  }

  .avatar {
    width: 48px; /* 根据图片估算的尺寸 */
    height: 48px;
    object-fit: cover; /* 保持图片比例填充 */
    display: block; /* 消除图片底部默认间隙 */
    border-radius: 2px; /* 图片中的头像是方形的，几乎没有圆角 */
  }

  /* 右侧内容区域 */
  .content-wrapper {
    display: flex;
    flex-direction: column; /* 文字垂直排列 */
    justify-content: center;
    overflow: hidden; /* 防止文字溢出 */
  }

  /* 名字样式 */
  .user-name {
    font-size: 15px;
    color: #333; /* 深黑色 */
    font-weight: 500; /* 中等粗细 */
    margin: 0 0 6px 0; /* 名字和描述之间的间距 */
    line-height: 1.2;
  }

  /* 描述样式 */
  .user-desc {
    font-size: 13px;
    color: #888; /* 浅灰色 */
    margin: 0;
    white-space: nowrap; /* 强制一行显示 */
    overflow: hidden; /* 超出隐藏 */
    text-overflow: ellipsis; /* 超出显示省略号... */
  }
`
