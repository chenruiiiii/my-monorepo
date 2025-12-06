import type { ReactNode } from 'react'
import React, { memo } from 'react'
import {
  ContentArea,
  IconSection,
  FooterWrapper,
  IconItem,
  IconCircle,
  IconLabel,
  TextSection,
  LinksRow,
  InfoRow,
  CopyrightRow,
} from './style'
import { linkData, iconMenuData } from '../../assets/data/footer_functions'

interface IProps {
  children?: ReactNode
}

const AppFooter: React.FC<IProps> = () => {
  return (
    <FooterWrapper>
      <ContentArea>
        {/* 1. 顶部图标入口区 */}
        <IconSection>
          {iconMenuData.map((item, index) => (
            <IconItem key={index}>
              <IconCircle className="icon-circle">
                {/* 实际项目中这里请替换为 <img src="..." /> 或 <SvgIcon /> */}
                <span>{item.icon}</span>
              </IconCircle>
              <IconLabel>{item.title}</IconLabel>
            </IconItem>
          ))}
        </IconSection>

        {/* 2. 底部文本链接区 */}
        <TextSection>
          <LinksRow>
            {linkData.map((link, index) => (
              <React.Fragment key={index}>
                <a href="#!">{link}</a>
                {index < linkData.length - 1 && <span className="divider">|</span>}
              </React.Fragment>
            ))}
          </LinksRow>

          <InfoRow>
            <span>廉正举报</span>
            <span style={{ margin: '0 10px' }}>不良信息举报邮箱: 51jubao@service.netease.com</span>
            <span>客服热线: 95163298</span>
          </InfoRow>

          <InfoRow>
            互联网宗教信息服务许可证：浙（2022）0000120 增值电信业务经营许可证：浙B2-20150198
            粤B2-20090191-18
            <a href="#!" style={{ marginLeft: '5px' }}>
              浙ICP备15006616号-4
            </a>
          </InfoRow>

          <CopyrightRow>
            <span>网易公司版权所有©1997-2025</span>
            <span style={{ marginLeft: '15px' }}>
              杭州乐读科技有限公司运营：浙网文[2024] 0900-042号
            </span>
            {/* 模拟那个小警徽图标 */}
            <span style={{ marginLeft: '10px' }}>👮 浙公网安备 33010802013307号</span>
          </CopyrightRow>
        </TextSection>
      </ContentArea>
    </FooterWrapper>
  )
}

export default memo(AppFooter)
