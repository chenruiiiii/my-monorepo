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
import { Divider, Tooltip } from 'antd'
import type { ReactNode } from 'react'
import React, { memo, useRef, useState, useEffect } from 'react'

import { useAppSelector, useAppDispatch } from '@/stores'
import { changeIsLocked, setCurrentSong, togglePlay, setVolume, toggleMute, setProgress, setCurrentTime, setTotalTime, nextSong, prevSong, setPlayMode, addToPlaylist, removeFromPlaylist, setLoading, setError } from '@/stores/modules/player'
import { useNavigate } from 'react-router-dom'
import {
  CenterWrapper,
  LeftWrapper,
  PlayerWrapper,
  PlaylistMask,
  PlaylistWrapper,
  RightWrapper,
} from './style'
import MyEmpty from '../my-empty'

interface IProps {
  children?: ReactNode
}

const Player: React.FC<IProps> = () => {
  const [isShow, setIsShow] = useState(true)
  const [showPlaylist, setShowPlaylist] = useState(false)
  const barRef = useRef<HTMLDivElement | null>(null)
  const volumeBarRef = useRef<HTMLDivElement | null>(null)
  const playerRef = useRef<HTMLDivElement | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const dispatch = useAppDispatch()
  const { isPlaying, currentSong, isLocked, songList, volume, isMuted, isLoading, error, playMode } = useAppSelector((state) => ({
    ...state.player,
  }))
  const navigate = useNavigate()

  const songName = currentSong?.title ?? '---'
  const artistName = currentSong?.artist ?? '--'

  const currentTime = currentSong?.currentTime ?? '00:00'
  const totalTime = currentSong?.totalTime ?? '00:00'
  const currentProgress = currentSong?.currentProgress ?? 0

  // Handle audio playback based on isPlaying state
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(error => {
          console.error('Audio play failed:', error)
          dispatch(setError('播放失败'))
        })
      } else {
        audioRef.current.pause()
      }
    }
  }, [isPlaying, dispatch])

  // Handle audio source change when currentSong updates
  useEffect(() => {
    if (audioRef.current && currentSong?.id) {
      dispatch(setLoading(true))
      // For demo purposes, using a placeholder audio URL
      // In real app, you would use actual song URL from currentSong
      audioRef.current.src = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
      audioRef.current.load()
      
      audioRef.current.onloadeddata = () => {
        dispatch(setLoading(false))
        if (isPlaying) {
          audioRef.current?.play().catch(error => {
            console.error('Audio play failed:', error)
            dispatch(setError('播放失败'))
          })
        }
      }
      
      audioRef.current.onerror = () => {
        dispatch(setLoading(false))
        dispatch(setError('音频加载失败'))
      }
    }
  }, [currentSong?.id, isPlaying, dispatch])

  // Update progress and time based on audio element
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateTime = () => {
      const current = audio.currentTime
      const duration = audio.duration || 0
      const progressPercent = duration > 0 ? (current / duration) * 100 : 0
      
      dispatch(setProgress(progressPercent))
      dispatch(setCurrentTime(formatTime(current)))
      dispatch(setTotalTime(formatTime(duration)))
    }

    const handleEnded = () => {
      dispatch(nextSong())
    }

    audio.addEventListener('timeupdate', updateTime)
    audio.addEventListener('ended', handleEnded)

    return () => {
      audio.removeEventListener('timeupdate', updateTime)
      audio.removeEventListener('ended', handleEnded)
    }
  }, [dispatch])

  // Handle volume changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume / 100
    }
  }, [volume, isMuted])

  // Format time helper
  const formatTime = (seconds: number): string => {
    if (isNaN(seconds)) return '00:00'
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handleToggleMode = () => {
    const modes: ('order' | 'single' | 'shuffle')[] = ['order', 'single', 'shuffle']
    const currentIndex = modes.indexOf(playMode)
    const nextMode = modes[(currentIndex + 1) % modes.length]
    dispatch(setPlayMode(nextMode))
  }

  const handlePlayPause = () => {
    dispatch(togglePlay())
  }

  const handlePrevSong = () => {
    dispatch(prevSong())
  }

  const handleNextSong = () => {
    dispatch(nextSong())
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
    <>
      <audio ref={audioRef} />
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
                <div className="bar-current" style={{ width: `${currentProgress}%` }} />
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
                {songList.length || 0}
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
                <div className="title">播放列表（{songList.length || 0}）</div>
                <div className="close" onClick={() => setShowPlaylist(false)}>
                  ✕
                </div>
              </div>
              <div className="song-list">
                {songList && songList.length>0 ?songList.map((song, index) => (
                  <div key={song?.id ?? index} className="song-item">
                    <div className="song-info">
                      <span className="song-main">{song?.title ?? `---`}</span>
                      <span className="song-artist">{song?.artist ?? '---'}</span>
                    </div>
                    <div className="song-time">{song?.totalTime ?? '00:00'}</div>
                  </div>
                )):<MyEmpty/>}

              </div>
            </div>
            <div className="right-panel">
              {currentSong?.lirics ? (
                <div dangerouslySetInnerHTML={{ __html: currentSong.lirics }} />
              ) : (
                <div>
                  <div>暂无歌词</div>
                </div>
              )}
            </div>
          </PlaylistWrapper>
        </>
      )}
    </PlayerWrapper>
    </>
  )
}

export default memo(Player)
