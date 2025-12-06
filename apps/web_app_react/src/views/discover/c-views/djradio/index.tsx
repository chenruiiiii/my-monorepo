import AreaHeaderV1 from '@/components/area-header-v1'
import React, { memo } from 'react'
import type { ReactNode } from 'React'
import { DjWrapper } from './style'
import ProgramCategory from './c-cpns/program-category'
import ProgramList from './c-cpns/program-list'
import Radios from './c-cpns/radios'
import { RadioItem, RadioList } from './types'
import MyEmpty from '@/components/my-empty'

interface IProps {
  children?: ReactNode
}

const Djradio: React.FC<IProps> = () => {
  const musicRadios: RadioItem[] = []
  const radioList: RadioList[] = [
    {
      id: '1',
      radioName: '华语',
      radios: [
        {
          id: 1,
          authorName: '杨丞琳·有且',
          desc: '跟随@杨丞琳的播客，遇见独一无二的自己',
          picUrl:
            'http://p3.music.126.net/rIi7Qzy2i2Y_1QD7cd0MYA==/109951170048506929.jpg?param=120y120', // 替换为真实图片
        },
        {
          id: 2,
          authorName: '希音海绵',
          desc: '跟着金曲歌后孙盛希，吸纳世界好音乐~',
          picUrl: 'https://p1.music.126.net/DrRIg6CrgDfVLEph9SNh7w==/109951166952686384.jpg',
        },
        {
          id: 3,
          authorName: '音乐默班车',
          desc: '一起乘坐这趟穿越深夜的「默班车」',
          picUrl: 'https://p1.music.126.net/DrRIg6CrgDfVLEph9SNh7w==/109951166952686384.jpg',
        },
        {
          id: 4,
          authorName: '许哲珮的树洞时间',
          desc: '可以听的树洞，邀你一起发现华语新声',
          picUrl: 'https://p1.music.126.net/DrRIg6CrgDfVLEph9SNh7w==/109951166952686384.jpg',
        },
      ],
    },
  ]
  return (
    <DjWrapper>
      <ProgramCategory></ProgramCategory>
      <ProgramList></ProgramList>
      {radioList && radioList.length > 0 ? (
        radioList.map((item: RadioList) => (
          <Radios key={item.id} title={item.radioName} radios={item.radios}></Radios>
        ))
      ) : (
        <MyEmpty />
      )}
    </DjWrapper>
  )
}

export default memo(Djradio)
