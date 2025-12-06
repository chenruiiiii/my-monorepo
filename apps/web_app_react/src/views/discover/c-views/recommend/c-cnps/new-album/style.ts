import styled from 'styled-components'

export const NewAlbumWrapper = styled.div`
  margin: 0 auto 30px;
`
export const AlbumSection = styled.div`
  position: relative;
  margin: 20px auto 35px;

  .album-slider {
    background: #f5f5f5;
    border: 1px solid #d3d3d3;
    padding: 28px 30px;
  }
`

export const AlbumItem = styled.div`
  width: 118px;

  .cover-wrap {
    width: 100px;
    height: 100px;
    margin-bottom: 7px;
    position: relative;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);

    img {
      width: 100%;
      height: 100%;
      display: block;
    }

    /* 模拟 CD 碟片露出的效果 */
    .disk-bg {
      position: absolute;
      top: 0;
      right: -18px; /* 露出一点 */
      width: 118px;
      height: 100px;
      background: #000; /* 简化，实际是图片 */
      opacity: 0.1;
      border-radius: 50%;
      z-index: -1;
    }
  }

  .album-title {
    font-size: 12px;
    color: #000;
    margin-bottom: 0 !important;
  }
  .album-artist {
    font-size: 12px;
    color: #666;
    margin-bottom: 0 !important;
  }
`
