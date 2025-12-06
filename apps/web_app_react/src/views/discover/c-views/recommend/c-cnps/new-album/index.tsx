import AreaHeaderV1 from '@/components/area-header-v1'
import React, { memo } from 'react'
import type { ReactNode } from 'React'
import { AlbumItem, AlbumSection, NewAlbumWrapper } from './style'
import { Col, Empty, Row, Typography } from 'antd'
import Paragraph from 'antd/es/skeleton/Paragraph'
import { useAppSelector } from '@/stores'
import MyEmpty from '@/components/my-empty'

interface IProps {
  children?: ReactNode
}

const NewAlbum: React.FC<IProps> = () => {
  const { Paragraph, Text } = Typography
  const { newAlbumList } = useAppSelector((state) => ({
    newAlbumList: state.recommend.newAlbumList,
  }))

  return (
    <NewAlbumWrapper>
      <AreaHeaderV1 title="新碟上架" moreLink="/discover/newAlbum"></AreaHeaderV1>
      <AlbumSection>
        <div className="album-slider">
          <Row gutter={[20, 0]} justify="space-between">
            {newAlbumList && newAlbumList.length > 0 ? (
              newAlbumList.map((album, idx) => (
                <Col key={idx} flex="118px">
                  <AlbumItem>
                    <div className="cover-wrap">
                      <img src={album.cover} alt={album.title} />
                      {/* 模拟 CD 唱片背景 */}
                      <div className="disk-bg" />
                    </div>
                    <Paragraph ellipsis={{ rows: 1 }} className="album-title">
                      {album.title}
                    </Paragraph>
                    <Paragraph ellipsis={{ rows: 1 }} className="album-artist">
                      {album.artist}
                    </Paragraph>
                  </AlbumItem>
                </Col>
              ))
            ) : (
              <MyEmpty />
            )}
          </Row>
        </div>
      </AlbumSection>
    </NewAlbumWrapper>
  )
}

export default memo(NewAlbum)
