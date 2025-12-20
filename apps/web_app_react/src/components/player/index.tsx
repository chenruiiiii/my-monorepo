import {
  AudioMutedOutlined,
  CustomerServiceOutlined,
  FileTextOutlined,
  LinkOutlined,
  PictureOutlined,
  RetweetOutlined,
  SwapOutlined,
  UnorderedListOutlined,
} from '@ant-design/icons'
import { Tooltip } from 'antd'
import type { ReactNode } from 'react'
import React, { memo, useRef, useState } from 'react'

import { useAppSelector } from '@/stores'
import { changeIsLocked } from '@/stores/modules/player'
import { useNavigate } from 'react-router-dom'
import {
  CenterWrapper,
  LeftWrapper,
  PlayerWrapper,
  PlaylistMask,
  PlaylistWrapper,
  RightWrapper,
} from './style'

interface IProps {
  children?: ReactNode
}

const Player: React.FC<IProps> = () => {
  const [isShow, setIsShow] = useState(true)
  const [showPlaylist, setShowPlaylist] = useState(false)
  const [volume, setVolume] = useState(60)
  const [progress, setProgress] = useState(35)
  const [playMode, setPlayMode] = useState<'order' | 'single' | 'shuffle'>('order')
  const barRef = useRef<HTMLDivElement | null>(null)
  const volumeBarRef = useRef<HTMLDivElement | null>(null)
  const playerRef = useRef<HTMLDivElement | null>(null)
  const { isPlaying, currentSong, isLocked, songList } = useAppSelector((state) => ({
    ...state.player,
  }))
  const navigate = useNavigate()

  const songName = currentSong?.title ?? '天空之城'
  const artistName = currentSong?.artist ?? '佚名'

  const currentTime = currentSong?.currentTime ?? '03:36'
  const totalTime = currentSong?.totalTime ?? '03:44'

  const handleToggleMode = () => {
    setPlayMode((prev) => {
      if (prev === 'order') return 'single'
      if (prev === 'single') return 'shuffle'
      return 'order'
    })
  }

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!barRef.current) return
    const rect = barRef.current.getBoundingClientRect()
    const percent = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1)
    setProgress(percent * 100)
    // TODO: 派发到 store / audio 元素
  }

  const handleVolumeChange = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!volumeBarRef.current) return
    const rect = volumeBarRef.current.getBoundingClientRect()
    const percent = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1)
    setVolume(percent * 100)
    // TODO: 派发到 store / audio 元素
  }
  // 歌词
  const toCheckLyrics = (id: string) => {
    navigate(`/discover/song`)
  }

  return (
    <PlayerWrapper
      ref={playerRef}
      // onMouseEnter={() => setIsShow(true)}
      // onMouseLeave={()=>setIsShow(false)}
    >
      <div className="lock cursor" onClick={() => changeIsLocked(!isLocked)}>
        {isLocked ? '🔒' : '🔓'}
      </div>
      {isShow ? (
        <div className="show player-inner">
          <LeftWrapper>
            <div className="control-btns">
              <div className="btn">{'⏮'}</div>
              <div className="btn btn-play">{isPlaying ? '⏸' : '▶'}</div>
              <div className="btn">{'⏭'}</div>
            </div>
            <div className="cover" onClick={() => toCheckLyrics(currentSong?.id?.toString() ?? '')}>
              {/* 这里可以替换为真实的封面地址 */}
              <img
                src={
                  currentSong?.coverUrl ??
                  'http://p4.music.126.net/5guhqPBTcIrrhLBotgaT6w==/109951170048511751.jpg?param=34y34'
                }
                alt={songName}
              />
            </div>
          </LeftWrapper>

          <CenterWrapper>
            <div className="song-row">
              <span className="song-name">{songName}</span>
              <span className="artist">{artistName}</span>
              <Tooltip title="查看歌曲详情">
                <span className="link-icon">
                  <LinkOutlined />
                </span>
              </Tooltip>
            </div>
            <div className="progress-row">
              <span>{currentTime}</span>
              <div className="bar" ref={barRef} onClick={handleSeek}>
                <div className="bar-buffer" />
                <div className="bar-current" style={{ width: `${progress}%` }} />
              </div>
              <span>{totalTime}</span>
            </div>
          </CenterWrapper>

          <RightWrapper>
            <Tooltip title="歌词">
              <div className="icon-btn">
                <FileTextOutlined />
              </div>
            </Tooltip>
            <Tooltip title="画面">
              <div className="icon-btn">
                <PictureOutlined />
              </div>
            </Tooltip>
            <Tooltip title="音效">
              <div className="icon-btn">
                <CustomerServiceOutlined />
              </div>
            </Tooltip>
            <div className="volume-bar" onClick={handleVolumeChange}>
              <div className="volume-track" ref={volumeBarRef}>
                <div className="volume-current" style={{ width: `${volume}%` }} />
                <div className="volume-handle" style={{ left: `${volume}%` }} />
              </div>
            </div>
            <Tooltip
              title={
                playMode === 'order' ? '顺序播放' : playMode === 'single' ? '单曲循环' : '随机播放'
              }
            >
              <div className="icon-btn" onClick={handleToggleMode}>
                {playMode === 'shuffle' ? <SwapOutlined /> : <RetweetOutlined />}
              </div>
            </Tooltip>
            <Tooltip title={volume === 0 ? '取消静音' : '静音'}>
              <div className="icon-btn">
                <AudioMutedOutlined />
              </div>
            </Tooltip>
            <Tooltip title="打开播放列表">
              <div className="playlist-count" onClick={() => setShowPlaylist(true)}>
                <UnorderedListOutlined style={{ marginRight: 4 }} />
                {songList.length || 19}
              </div>
            </Tooltip>
          </RightWrapper>
        </div>
      ) : (
        <></>
      )}

      {showPlaylist && (
        <>
          <PlaylistMask onClick={() => setShowPlaylist(false)} />
          <PlaylistWrapper>
            <div className="left-panel">
              <div className="header">
                <div className="title">播放列表（{songList.length || 19}）</div>
                <div className="close" onClick={() => setShowPlaylist(false)}>
                  ✕
                </div>
              </div>
              <div className="song-list">
                {(songList.length ? songList : new Array(10).fill(null)).map((song, index) => (
                  <div key={song?.id ?? index} className="song-item">
                    <div className="song-info">
                      <span className="song-main">{song?.title ?? `天空之城`}</span>
                      <span className="song-artist">{song?.artist ?? '取十三'}</span>
                    </div>
                    <div className="song-time">{song?.totalTime ?? '03:44'}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="right-panel">
              <div>天空之城。</div>
              <div>此刻在你身旁的夜里</div>
              <div>总想著你越来越远</div>
            </div>
          </PlaylistWrapper>
        </>
      )}
    </PlayerWrapper>
  )
}

export default memo(Player)
