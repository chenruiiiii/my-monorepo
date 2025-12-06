import styled from 'styled-components'

export const DetailTitleWrapper = styled.div`
  /* --- 整体容器 --- */
  display: flex;
  padding: 10px 40px;
  background-color: #fff;
  font-family: 'Microsoft YaHei', Arial, Helvetica, sans-serif;

  /* --- 左侧封面区域 (相框效果) --- */
  .cover-container {
    position: relative;
    width: 150px;
    height: 150px;
    padding: 3px; /* 关键：封面与边框的白色间距 */
    border: 1px solid #ccc; /* 灰色外边框 */
    margin-right: 30px;
  }

  .cover-img {
    width: 100%;
    height: 100%;
    display: block;
  }

  /* 封面上的高光遮罩（模拟质感，可选） */
  .cover-mask {
    position: absolute;
    top: 3px;
    left: 3px;
    width: 150px;
    height: 150px;
    background: url('https://s2.music.126.net/style/web2/img/coverall.png?666ba8a268875560647c219665796b42')
      no-repeat;
    background-position: -230px -380px; /* 如果没有这个图片资源，可以忽略此属性 */
  }

  /* --- 右侧内容区域 --- */
  .content-container {
    flex: 1;
  }

  .header-title {
    margin: 10px 0 5px 0;
    font-size: 20px;
    font-weight: normal;
    color: #333;
    line-height: 24px;
  }

  /* 更新时间行 */
  .update-info {
    display: flex;
    align-items: center;
    margin-bottom: 30px;
    font-size: 12px;
    color: #666;
  }

  .icon-clock {
    width: 13px;
    height: 13px;
    margin-right: 5px;
    background: url('https://s2.music.126.net/style/web2/img/icon.png?f6390760461c2834076395567584f706')
      no-repeat;
    background-position: -18px -682px;
    /* 如果没有雪碧图，可以用 border-radius 模拟一个小圆圈或者使用 SVG */
    /* background: #ccc; border-radius: 50%; */
  }

  .update-label {
    margin-right: 5px;
  }

  .update-freq {
    color: #999;
  }

  /* --- 按钮工具栏 --- */
  .action-toolbar {
    display: flex;
    align-items: center;
  }

  .btn {
    display: inline-flex;
    align-items: center;
    height: 31px;
    line-height: 31px;
    padding: 0 10px; /* 默认内边距 */
    margin-right: 6px;
    border-radius: 3px;
    font-size: 12px;
    cursor: pointer;
    outline: none;
  }

  /* 蓝色播放按钮组 */
  .btn-group-play {
    display: flex;
    margin-right: 6px;
  }

  .btn-blue {
    background: #3988d8; /* 降级背景 */
    background: linear-gradient(to bottom, #5d9cdb, #3380ce); /* 蓝色渐变 */
    border: 1px solid #3984c7;
    color: #fff;
    font-size: 12px;
  }

  .btn-blue:hover {
    background: #3e8ddf;
  }

  .btn-play-main {
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
    padding-left: 8px;
    padding-right: 8px;
    margin-right: 0;
    width: 58px;
  }

  .btn-play-add::before {
    content: '';
    border: 0.5px solid rgba(0, 0, 0, 0.05);
    height: 28px;
    transform: translateX(-8px);
  }
  .btn-play-add {
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
    padding: 0 8px;
    width: 32px;
    margin-right: 0;
    font-size: 18px; /* 加号大一点 */
    border-left: 1px solid rgba(255, 255, 255, 0.2); /* 分隔线 */
  }

  /* 灰色通用按钮 */
  .btn-grey {
    padding: 0 10px;
    background: #f7f7f7;
    background: linear-gradient(to bottom, #fbfbfb, #f0f0f0);
    border: 1px solid #c4c4c4;
    color: #333;
  }

  .btn-grey:hover {
    background: #fdfdfd;
  }

  /* --- 简单的纯 CSS 图标模拟 (为了不依赖外部图标库) --- */
  /* 这里的样式是为了让图标位置占位，实际项目中建议替换为真实的 SVG 或 IconFont */
  .icon-play-white {
    width: 0;
    height: 0;
    border-top: 5px solid transparent;
    border-bottom: 5px solid transparent;
    border-left: 8px solid #fff;
    margin-right: 4px;
  }
  .br {
    width: 1px;
    border-right: 1px solid rgba(0, 0, 0, 0.2);
  }

  .icon-folder,
  .icon-share,
  .icon-download,
  .icon-comment {
    width: 14px;
    height: 14px;
    margin-right: 4px;
    background-color: #ccc; /* 占位色 */
    mask-size: contain;
    -webkit-mask-size: contain;
    -webkit-mask-repeat: no-repeat;
    background-color: #666; /* 图标颜色 */
  }

  /* 使用 CSS Mask 引入 SVG 形状 (现代浏览器支持) */
  /* 收藏文件夹图标 */
  .icon-folder {
    -webkit-mask-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 6h-8l-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm0 12H4V8h16v10z'/%3E%3C/svg%3E");
  }
  /* 分享图标 */
  .icon-share {
    -webkit-mask-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z'/%3E%3C/svg%3E");
  }
  /* 下载图标 */
  .icon-download {
    -webkit-mask-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z'/%3E%3C/svg%3E");
  }
  /* 评论图标 */
  .icon-comment {
    -webkit-mask-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18zM18 14H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z'/%3E%3C/svg%3E");
  }
`
