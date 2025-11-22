import  React, { memo } from "react";
import type { ReactNode } from 'react';
import { RecommendWrapper } from "../../style";
import AreaHeaderV1 from "@/components/area-header-v1";

interface IProps{
  children?: ReactNode; 
}

const HotRecommend: React.FC<IProps> = () => {
  return (
    <RecommendWrapper>
      <AreaHeaderV1 title="热门推荐" moreLink="/discover/songs" keywords={['华语', '流行', '摇滚', '民谣', '电子']} />
      <div className="recommend-list">
        热推
      </div>
    </RecommendWrapper>
  )
}

export default memo(HotRecommend)
