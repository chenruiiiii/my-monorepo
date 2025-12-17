import React, { memo, use, useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { LoginModalWrapper } from './style'
import login_erweima from '../../assets/img/login_erweima.png'
import scan from '../../assets/img/scan.png'
import { Button, Checkbox } from 'antd'
import { localCache } from '@/utils/cache'

interface IProps {
  children?: ReactNode
  isOpen: boolean
  setIsOpen: (isOpen: boolean) => void
}

const LoginModal: React.FC<IProps> = (props) => {
  const { isOpen, setIsOpen } = props
  const [loginType, setLoginType] = useState('scan')
  const [count, setCount] = useState(0)
  const [isChecked, setIsChecked] = useState(false)
  const [isDisabled, setIsDisabled] = useState(true)
  const timerRef = useRef<number | null>(null)
  const STORAGE_TIMER = 'count'
  // 初始状态
  // useEffect(() => {
  //   const startTime = localCache.getOne(STORAGE_TIMER)
  //   if (startTime > 0) {
  //     setCount(Number(startTime))
  //   }
  // }, [])

  // 计时器启动和清理
  useEffect(() => {
    setIsDisabled(true)
    if (count > 0) {
      timerRef.current = window.setInterval(() => {
        setCount((pre) => {
          const newCount = pre - 1
          if (newCount === 0) {
            setIsDisabled(true)
            localCache.deleteOne(STORAGE_TIMER)
            window.clearInterval(timerRef.current!)
            timerRef.current = null
            return 0
          }
          localCache.setOne(STORAGE_TIMER, newCount)
          return newCount
        })
      }, 1000)
    } else {
      setIsDisabled(false)
      localCache.deleteOne(STORAGE_TIMER)
    }
    // 清理函数，组件卸载时，会执行此函数
    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current)
        timerRef.current = null
      }
    }
  }, [count])
  const getVerification = () => {
    // 启动计时器
    setIsDisabled(true)
    setCount(60)
    // 发送验证码
    // ...
  }

  if (!isOpen) return null

  const onClose = () => setIsOpen(false)
  const onChange = (e: any) => {
    setIsChecked(e.target.checked)
  }
  const handleForgetPassword = () => {
    window.open(
      'https://id.163.com/mail/retrievepassword?pd=music&pkid=KGxdbOk#/verifyAccount',
      '_blank',
    )
  }

  // 扫码登录
  const ScanLogin = (
    <div className="login-content-wrapper">
      <div className="upper">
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
            <a href="#" className="link-blue">
              网易云音乐APP
            </a>{' '}
            扫码登录
          </p>
        </div>
      </div>
      <div className="qr-footer">
        <button className="btn-round-outline" onClick={() => setLoginType('other')}>
          选择其他登录模式
        </button>
      </div>
    </div>
  )
  // 其他方式登录
  const OtherLOgin = (
    <div className="login-main-view">
      <div className="main-left">
        {/* 平台示意图 */}
        <img
          src="https://s2.music.126.net/style/web2/img/platform.png"
          alt="platform"
          className="platform-img"
        />
        <button className="btn-phone-login" onClick={() => setLoginType('phone')}>
          手机号登录/注册
        </button>
        <div className="agree">
          <label htmlFor="agree">
            <Checkbox onChange={() => onChange}>
              <a
                className="agree-link"
                href="https://y.music.163.com/g/yida/6a5be9e3502947a9b794fc01932a83a3"
              >
                同意《服务条款》《隐私政策》《儿童隐私政策》
              </a>
            </Checkbox>
          </label>
        </div>
      </div>

      <div className="main-right">
        <ul className="social-list">
          <li>
            <span className="icon-wx">
              <i className="iconfont icon-weixin"></i>
            </span>
            微信登录
          </li>
          <li>
            <span className="icon-qq">
              <i className="iconfont icon-QQ"></i>
            </span>
            QQ登录
          </li>
          <li>
            <span className="icon-wb">
              <i className="iconfont icon-weibo"></i>
            </span>
            微博登录
          </li>
          <li onClick={() => setLoginType('email')}>
            <span className="icon-mail">
              <i className="iconfont icon-wangyi0"></i>
            </span>
            网易邮箱账号登录
          </li>
        </ul>
      </div>
    </div>
  )
  // 网易邮箱登录
  const EmailLogin = (type: string) => {
    const phoneLogin = (type: string) => {
      return (
        <div className="email-form">
          <div className="input-group">
            <input type="phone" placeholder="请输入手机号码" />
          </div>
          <div className="input-group">
            {type == 'phone' ? (
              <>
                <input type="text" placeholder="请输入短信验证码" />
                <Button
                  danger
                  className="btn-red-block"
                  variant={isDisabled ? 'solid' : 'outlined'}
                  disabled={isDisabled}
                  onClick={() => getVerification()}
                >
                  {count === 0 ? '获取验证码' : `${count}后再次发送`}
                </Button>
              </>
            ) : (
              <input type="text" placeholder="请输入密码" />
            )}
          </div>
          <Button className="btn-red-block" color="danger" variant="solid">
            登 录
          </Button>
        </div>
      )
    }
    const emailLogin = (
      <div className="email-form">
        <div className="input-group">
          <input type="text" placeholder="请输入邮箱地址" />
        </div>
        <div className="input-group">
          <input type="password" placeholder="请输入邮箱登录密码" />
        </div>
        <Button className="btn-red-block" color="danger" variant="solid">
          登 录
        </Button>
      </div>
    )
    const forgetPassword = (
      <span className="link-forget" onClick={() => handleForgetPassword()}>
        忘记密码？
      </span>
    )
    const passwordLogin = (
      <span className="link-forget" onClick={() => setLoginType('password')}>
        密码登录
      </span>
    )
    return (
      <div className="login-email-view">
        {type === 'email' ? emailLogin : phoneLogin(type)}
        <div className="email-footer">
          <span className="link-back" onClick={() => setLoginType('other')}>
            &lt; 其他登录方式
          </span>
          {type === 'email' ? forgetPassword : type != 'password' ? passwordLogin : null}
        </div>
      </div>
    )
  }
  // 切换到扫码模式的右下角角标渲染
  const renderQrCorner = () => {
    if (loginType === 'scan') return null // 已经在扫码页就不显示了
    return (
      <div className="qr-corner-trigger" onClick={() => setLoginType('scan')}>
        {/* 这里是一个示意图，实际是右下角的二维码切角图 */}
        <div className="corner-icon"></div>
        <div className="corner-tip">扫码登录更安全</div>
      </div>
    )
  }

  // 根据loginType更换模态框内容
  const renderLoginType = (type: string) => {
    switch (type) {
      case 'scan':
        return ScanLogin
      case 'other':
        return OtherLOgin
      case 'email':
        return EmailLogin('email')
      case 'phone':
        return EmailLogin('phone')
      case 'password':
        return EmailLogin('password')
      case 'forget':
        return EmailLogin('forget')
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
          {renderLoginType(loginType)}
          {/* 右下角切换角标 (Main 和 Email 模式下显示) */}
          {loginType !== 'scan' && renderQrCorner()}
        </div>
      </div>
    </LoginModalWrapper>
  )
}

export default memo(LoginModal)
