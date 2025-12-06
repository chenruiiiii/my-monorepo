import React, { memo, useState } from 'react'
import type { ReactNode } from 'react'
import { ReminderWrapper } from './style'
import { createPortal } from 'react-dom'
import LoginModal from '../login-modal'

interface IProps {
  children?: ReactNode
  type: string
}

const LoginReminderWrapper: React.FC<IProps> = (props) => {
  const { type } = props
  const bgClass = ['login-reminder', 'cursor', type === 'music' ? 'my_music' : 'not-login']
  const [isOpen, setIsOpen] = useState(false)
  const login = () => {
    setIsOpen(true)
  }
  return (
    <ReminderWrapper>
      <div className={bgClass.join(' ')} onClick={() => login()}></div>
      <LoginModal isOpen={isOpen} setIsOpen={setIsOpen}></LoginModal>
    </ReminderWrapper>
  )
}

export default memo(LoginReminderWrapper)
