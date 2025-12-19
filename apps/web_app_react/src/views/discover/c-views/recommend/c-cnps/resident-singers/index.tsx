import React, { memo } from 'react'
import type { ReactNode } from 'react'
import {
  Avatar,
  ItemContent,
  ItemDescription,
  ItemName,
  SingerButton,
  SingerWrapper,
} from './style'
import AreaHeaderV2 from '@/components/area-header-v2'
import { useAppSelector } from '@/stores'
import { Button, Empty } from 'antd'
import { useNavigate } from 'react-router-dom'
import MyEmpty from '@/components/my-empty'

interface IProps {
  children?: ReactNode
}

const ResidentSinger: React.FC<IProps> = () => {
  const { residentSingers } = useAppSelector((state) => ({
    residentSingers: state.recommend.residentSingers,
  }))
  const navigate = useNavigate()

  const becomeSinger = () => {
    navigate('/singer')
  }

  return (
    <SingerWrapper>
      <AreaHeaderV2 title="入驻歌手" moreLink="#" />
      <div className="list">
        {residentSingers && residentSingers.length > 0 ? (
          residentSingers.map((item) => (
            <div className="item" key={item.id}>
              <Avatar src={item.avatar} alt={item.name} />
              <ItemContent>
                <ItemName>{item.name}</ItemName>
                <ItemDescription>{item.desc}</ItemDescription>
              </ItemContent>
            </div>
          ))
        ) : (
          <MyEmpty />
        )}
      </div>
      <SingerButton>
        <Button variant="filled" color="danger" disabled={false}>
          {/* onClick={becomeSinger} */}
          申请成为网易音乐人
        </Button>
      </SingerButton>
    </SingerWrapper>
  )
}

export default memo(ResidentSinger)
