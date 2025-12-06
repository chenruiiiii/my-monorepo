import { Empty, Typography } from 'antd'
import React, { memo } from 'react'
import type { ReactNode } from 'react'

interface IProps {
  children?: ReactNode
}

const MyEmpty: React.FC<IProps> = () => {
  return (
    <Empty
      style={{ margin: '20px auto' }}
      description={<Typography.Text>暂无数据</Typography.Text>}
    />
  )
}

export default memo(MyEmpty)
