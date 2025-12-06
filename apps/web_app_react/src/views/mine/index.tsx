import React, { memo } from 'react'
import type { ReactNode } from 'React'
import { MineWrapper } from './style'
import { useAppSelector } from '@/stores'
import LoginReminder from '@/components/login-reminder'

interface IProps {
  children?: ReactNode
}

const Mine: React.FC<IProps> = () => {
  const { loginState } = useAppSelector((state) => ({ loginState: state.auth.loginState }))
  return (
    <MineWrapper>
      <div className="wrap-v2">
        {loginState ? <span>Mine</span> : <LoginReminder type="music" />}
      </div>
    </MineWrapper>
  )
}

export default memo(Mine)
