import { HTTP } from '@/services'

/** 
  @description 获取轮播图数据
 */
export const getRecommendApi = () => {
  return HTTP.get({
    url: '/banners',
  })
}

/** 
  @description 获取热门推荐歌单数据@
*/
export const getHotRecommendApi = () => {
  return HTTP.get({
    url: '/hot-recommend',
  })
}

/** 
  @description 获取个性化推荐数据
*/
export const getPersonalizedApi = () => {
  return HTTP.get({
    url: '/personalized',
  })
}

/**
 * @description 获取新碟上架数据
 * */
export const getNewAlbumListApi = () => {
  return HTTP.get({
    url: '/new-albums',
  })
}

/**
 * @description 获取入驻歌手数据
 * */
export const getResidentSingersApi = () => {
  return HTTP.get({
    url: '/resident-singers',
  })
}

/**
 * @description 获取热门主播
 * */
export const getHotStreamersApi = () => {
  return HTTP.get({
    url: '/hot-streamers',
  })
}

/**
 * @description 获取推荐歌单
 * */
export const getHomeRankingApi = () => {
  return HTTP.get({
    url: '/home-ranking',
  })
}
