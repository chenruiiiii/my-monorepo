import styled from 'styled-components'

export const AlbumItemWrapper = styled.div`
  /* --- 专辑卡片核心样式 --- */
  .album-card {
    width: 153px; /* 包含唱片露出的总宽度 */
    margin-bottom: 30px;
    margin-left: 15px; /* 列间距，截图看起来比较宽 */
    /* 如果一行放不下5个，可以调整 margin-left 或者 width */
  }

  /* 封面容器: 130px 封面 + 23px 唱片露出 */
  .album-cover-wrapper {
    position: relative;
    width: 130px;
    height: 130px;
    margin-bottom: 8px;
    cursor: pointer;
  }

  /* 1. 模拟露出的黑胶唱片 */
  .album-disc-bg {
    position: absolute;
    top: 0;
    right: -23px; /* 向右移出 */
    width: 130px;
    height: 130px;
    background-color: #333; /* 深色唱片 */
    border-radius: 50%;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
    /* 使用 radial-gradient 模拟唱片纹路 */
    background: repeating-radial-gradient(#333, #333 2px, #111 3px, #111 4px);
    z-index: 1; /* 在底层 */
  }

  /* 2. 封面图片 */
  .album-img {
    position: relative;
    width: 100%;
    height: 100%;
    display: block;
    z-index: 2; /* 在唱片上面 */
    box-shadow: 0 0 2px rgba(0, 0, 0, 0.2); /* 封面轻微阴影 */
  }

  /* 3. 高光遮罩/边框效果 (模拟 CD 盒) */
  .album-mask {
    position: absolute;
    top: 0;
    left: 0;
    width: 153px; /* 覆盖整个区域包括唱片 */
    height: 130px;
    z-index: 3;
    /* 网易云通常用一张透明 PNG 做遮罩，这里用 CSS 渐变模拟玻璃反光 */
    background: linear-gradient(
      to bottom right,
      rgba(255, 255, 255, 0.15) 0%,
      transparent 40%,
      transparent 100%
    );
    /* 可以加一个 background-image: url(...) 引用网易真实的 coverall.png */
  }

  /* 文本信息 */
  .album-info {
    width: 130px; /* 文字宽度只跟封面图对齐，不管唱片部分 */
  }

  .album-title {
    font-size: 14px;
    color: #000;
    margin: 0 0 3px 0;
    font-weight: normal;
    /* 单行省略 */
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    cursor: pointer;
  }
  .album-title:hover {
    text-decoration: underline;
  }

  .album-artist {
    font-size: 12px;
    color: #666;
    margin: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    cursor: pointer;
  }
  .album-artist:hover {
    text-decoration: underline;
  }
`
