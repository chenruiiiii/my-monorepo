import React, { memo, useState } from 'react'
import type { ReactNode } from 'react'
import { LoginModalWrapper } from './style'
import login_erweima from '../../assets/img/login_erweima.png'
import scan from '../../assets/img/scan.png'

interface IProps {
  children?: ReactNode
  isOpen: boolean
  setIsOpen: (isOpen: boolean) => void
}

const LoginModal: React.FC<IProps> = (props) => {
  const { isOpen, setIsOpen } = props
  const [loginType, setLoginType] = useState('scan')
  if (!isOpen) return null
  const onClose = () => setIsOpen(false)
  const ScanLogin = (
    <div className="login-content-wrapper">
      {/* 左侧：手机示意图 */}
      <div className="login-guide-img">
        {/* 这里通常是一张示意图，展示手机APP界面 */}
        <img src={scan} alt="Mobile Guide" className="guide-img-placeholder" />
      </div>

      {/* 右侧：二维码区域 */}
      <div className="login-qr-section">
        <h3 className="qr-title">扫码登录</h3>

        <div className="qr-box">
          {/* 模拟二维码图片 */}
          <img src={login_erweima} alt="QR Code" className="qr-img" />
        </div>

        <p className="qr-tip">
          使用{' '}
          <a href="/" className="link-blue">
            网易云音乐APP
          </a>{' '}
          扫码登录
        </p>
      </div>
    </div>
  )
  const renderLoginType = () => {
    switch (loginType) {
      case 'scan':
        return ScanLogin
    }
  }

  return (
    <LoginModalWrapper>
      <div className="modal-container">
        {/* 1. 头部标题栏 */}
        <div className="modal-header">
          <span className="header-title">登录</span>
          <span className="close-btn" onClick={onClose}>
            ×
          </span>
        </div>

        {/* 2. 主体内容区 */}
        <div className="modal-body">
          {renderLoginType()}

          {/* 3. 底部按钮区 */}
          <div className="modal-footer">
            <button className="btn-switch-mode">选择其他登录模式</button>
          </div>
        </div>
      </div>
    </LoginModalWrapper>
  )
}

export default memo(LoginModal)
