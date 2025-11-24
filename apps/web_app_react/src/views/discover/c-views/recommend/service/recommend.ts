import { HTTP } from '@/services'

/* 
  @description 获取轮播图数据
 */
export const getRecommendApi = () => {
  return HTTP.get({
    url: '/banners',
  })
}

/* 
  @description 获取热门推荐歌单数据@
*/
export const getHotRecommendApi = () => {
  return HTTP.get({
    url: '/hot-recommend',
  })
}

/* 
  @description 获取个性化推荐数据
*/
export const getPersonalizedApi = () => {
  return HTTP.get({
    url: '/personalized',
  })
}
