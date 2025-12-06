import React, { memo } from 'react'
import type { ReactNode } from 'React'
import { FocusWrapper } from './style'
import { useAppSelector } from '@/stores'
import LoginReminder from '@/components/login-reminder'

interface IProps {
  children?: ReactNode
}

const Focus: React.FC<IProps> = () => {
  const { loginState } = useAppSelector((state) => ({
    loginState: state.auth.loginState,
  }))
  return (
    <FocusWrapper>
      <div className="wrap-v2">
        {loginState ? <span>Focus</span> : <LoginReminder type="focus" />}
      </div>
    </FocusWrapper>
  )
}

export default memo(Focus)
