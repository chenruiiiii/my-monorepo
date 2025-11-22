import { shallowEqualApp, useAppSelector } from "@/stores";
import  React, { memo, useRef, useState } from "react";
import type { ReactNode } from 'react';
import { BannerControl, BannerLeft, BannerRight, BannerRightLink, BannerWrapper } from "./style";
import { Carousel } from 'antd';
import classNames from "classnames";
import { CarouselRef } from "antd/es/carousel";

interface IProps{
  children?: ReactNode; 
}

const TopBanner: React.FC<IProps> = () => {
  const { banners } = useAppSelector((state) => ({ banners: state.recommend.banners }), shallowEqualApp)
  // 定义内部数据
  const [currentIndex, setCurrentIndex] = useState(0)
  const bannerRef  = useRef<CarouselRef>(null)
  
  /** 事件处理函数 */
  function handleBeforeChange() {
    setCurrentIndex(-1)
  }
  function handleAfterChange(current: number) {
    setCurrentIndex(current)
  }
  function handlePrevClick() {
    bannerRef.current?.prev()
  }
  function handleNextClick() {
    bannerRef.current?.next()
  }

  /** 获取背景图片 */
  let bgImageUrl
  console.log(banners,useAppSelector(state=>{}));
  
  if (currentIndex >= 0 && (banners && banners.length > 0)) {
    bgImageUrl = banners[currentIndex].img + '?imageView&blur=40x20'
  }
  return (
    <BannerWrapper
      style={{
        background: `url('${bgImageUrl}') center center / 6000px`
      }}
    >
      <BannerLeft>
        <Carousel
          effect="fade"
          autoplay
          dots={false}
          autoplaySpeed={10000}
          ref={bannerRef}
          beforeChange={handleBeforeChange}
          afterChange={handleAfterChange}
        >
        {
          banners.map(item => {
            return (
              <div className="banner-item" key={item.id}>
                <img className="image" src={item.img} alt={item.title} />
              </div>
            )
          })
        }
        </Carousel>
        <ul className="dots">
          {banners.map((item, index) => {
            return (
              <li key={item.imageUrl}>
                <span
                  className={classNames('item', {
                    active: index === currentIndex
                  })}
                ></span>
              </li>
            )
          })}
        </ul>
      </BannerLeft>
      <BannerRight>
        <BannerRightLink></BannerRightLink>
      </BannerRight>
      <div className="control">
        <BannerControl>
        <button className="btn left" onClick={handlePrevClick}></button>
        <button className="btn right" onClick={handleNextClick}></button>
      </BannerControl>
      </div>
    </BannerWrapper>
  )       
}

export default memo(TopBanner)
