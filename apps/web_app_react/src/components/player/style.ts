import styled from 'styled-components'

// 整个底部播放器容器
export const PlayerWrapper = styled.div`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 99;
  height: 50px;
  background: rgba(0, 0, 0, 0.9);
  box-shadow: 0 -1px 4px rgba(0, 0, 0, 0.6);
  color: #ccc;
  font-size: 12px;

  .player-inner {
    max-width: 980px;
    height: 100%;
    margin: 0 auto;
    display: flex;
    align-items: center;
  }

  /* 右上角锁定按钮 */
  .lock {
    position: absolute;
    right: 32px;
    top: -22px;
    width: 60px;
    height: 22px;
    border-radius: 16px 16px 0 0;
    background: rgba(0, 0, 0, 0.9);
    color: #ccc;
    text-align: center;
    line-height: 22px;
    cursor: pointer;
    user-select: none;
    border: 1px solid #000;
    border-bottom: none;
  }
`

// 左侧：控制按钮 + 封面
export const LeftWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 30px;
  width: 192px;

  .control-btns {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .btn {
    width: 26px;
    height: 26px;
    border-radius: 50%;
    border: 1px solid #555;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #eee;
    cursor: pointer;
    background: linear-gradient(#444, #222);

    &:hover {
      border-color: #aaa;
      color: #fff;
    }
  }

  .btn-play {
    width: 32px;
    height: 32px;
    font-size: 14px;
  }

  .cover {
    position: relative;
    width: 34px;
    height: 34px;
    overflow: hidden;
    border-radius: 4px;
    border: 1px solid #111;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
  }
`

// 中间：歌曲信息 + 进度条
export const CenterWrapper = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;

  .song-row {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    color: #fff;
  }

  .song-name {
    max-width: 220px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .artist {
    color: #888;
  }

  .link-icon {
    width: 12px;
    height: 12px;
    border-radius: 2px;
    border: 1px solid #666;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 10px;
  }

  .progress-row {
    display: flex;
    align-items: center;
    gap: 10px;
    color: #888;
    font-size: 11px;
    padding: 0 25px 0 0;
    span{
      display: inline-block;
      }
  }

  .bar {
    position: relative;
    flex: 1;
    height: 6px;
    border-radius: 3px;
    background: #1a1a1a;
    overflow: hidden;
    cursor: pointer;
  }

  .bar-buffer {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 80%;
    background: #333;
  }

  .bar-current {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 30%;
    background: linear-gradient(to right, #c70c0c, #e13434);
  }
`

// 右侧：音量、列表等操作
export const RightWrapper = styled.div`
  width: 290px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  font-size: 12px;

  .icon-btn {
    width: 22px;
    height: 22px;
    border-radius: 2px;
    border: 1px solid #444;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    background: #111;

    &:hover {
      border-color: #aaa;
      color: #fff;
    }
  }

  .volume-bar {
    position: relative;
    width: 70px;
    height: 12px;
    display: flex;
    align-items: center;

    .volume-track {
      flex: 1;
      height: 6px;
      border-radius: 3px;
      background: #1a1a1a;
      position: relative;
      overflow: hidden;
    }

    .volume-current {
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      background: #c70c0c;
    }

    .volume-handle {
      position: absolute;
      top: 50%;
      transform: translate(-50%, -50%);
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #fff;
      box-shadow: 0 0 3px rgba(0, 0, 0, 0.6);
      cursor: pointer;
    }
  }

  .playlist-count {
    padding: 0 6px;
    border-radius: 10px;
    border: 1px solid #444;
    line-height: 18px;
  }
`

// 播放列表弹层
export const PlaylistMask = styled.div`
  position: fixed;
  left: 0;
  right: 0;
  top: 0;
  bottom: 50px;
  background: transparent;
  z-index: 98;
`

export const PlaylistWrapper = styled.div`
  position: fixed;
  left: 50%;
  bottom: 55px;
  transform: translateX(-50%);
  width: 980px;
  height: 300px;
  background: #171717;
  color: #ccc;
  display: flex;
  box-shadow: 0 0 8px rgba(0, 0, 0, 0.7);
  z-index: 99;

  .left-panel {
    width: 540px;
    border-right: 1px solid #000;
    padding: 10px 0;
    font-size: 12px;
  }

  .right-panel {
    flex: 1;
    padding: 10px 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
  }

  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 20px 6px;
    border-bottom: 1px solid #000;
    font-size: 12px;
  }

  .title {
    font-weight: 500;
    color: #fff;
  }

  .close {
    cursor: pointer;
  }

  .song-list {
    height: 240px;
    overflow-y: auto;
    padding: 0 20px;
    margin: auto;
  }

  .song-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 4px 0;
    cursor: pointer;

    &:hover {
      background: #1e1e1e;
    }
  }

  .song-info {
    display: flex;
    gap: 8px;
  }

  .song-main {
    max-width: 220px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .song-artist {
    color: #666;
  }

  .song-time {
    color: #999;
  }
`
