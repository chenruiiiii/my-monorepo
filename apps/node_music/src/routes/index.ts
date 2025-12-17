import { Router } from 'express'

const router = Router()
import banners from '../mock/banners.json'
import Mock from 'mockjs'
import { getData } from '../db/utils'
import { RankingListModel } from '../db/modules/ranking'

/*** 
  @description 获取轮播图数据
*/
router.get('/banners', function (req, res, next) {
  res.send({
    code: 200,
    data: banners,
    message: 'success',
  })
})

/** 
  @description 获取热门推荐歌单
*/
router.get('/hot-recommend', (req, res, next) => {
  const data = Mock.mock({
    code: 200,
    'data|8': [
      {
        id: '@id',
        img: "@image('140x140', '#50B347', '#FFF', 'png')",
        'type|1': ['歌单', '电台节目'],
        viewCount: '@integer(100000,5000000)',
        description: '@csentence(5,20)',
      },
    ],
    message: 'success',
  })
  res.send(data)
})

/** 
  @description 获取个性化歌单
*/
router.get('/personalized', (req, res, next) => {
  const data = Mock.mock({
    code: 200,
    'data|3': [
      {
        id: '@id',
        name: '@ctitle',
        img: '@image("140x140", "#50B347", "#FFF", "png")',
        author: '@cname',
        description: '@csentence(5,20)',
        viewCount: '@integer(100000,5000000)',
      },
    ],
  })
  res.send(data)
})

/**
 *  @description 新碟上架数据
 * */
router.get('/new-albums', (req, res, next) => {
  const data = Mock.mock({
    code: '200',
    'data|4': [
      {
        id: '@id',
        title: '@ctitle',
        artist: '@name',
        cover: '@image("100x100", "#C10D0C", "#FFF", "png")',
      },
    ],
    message: 'success',
  })
  res.send(data)
})

/**
 * @description 获取入驻歌手信息
 */
router.get('/resident-singers', (req, res, next) => {
  const data = Mock.mock({
    code: '200',
    'data|5': [
      {
        id: '@id',
        name: '@cname',
        avatar: '@image("62x62", "#97989C", "#FFF", "png")',
        desc: '@ctitle',
      },
    ],
    message: 'success',
  })
  res.send(data)
})

/**
 * @description 获取热门主播
 */
router.get('/hot-streamers', (req, res, next) => {
  const data = Mock.mock({
    code: '200',
    'data|5': [
      {
        id: '@id',
        name: '@cname',
        avatar: '@image("40x40", "#B4382C", "#FFF", "png")',
        desc: '@ctitle',
      },
    ],
    message: 'success',
  })
  res.send(data)
})

/**
 * @description 获取推荐歌单
 * @param {string} id
 */
router.get('/ranking-list-all', (req, res, next) => {
  // 先获取全部列表类型
  const listTypes = router.get('/ranking-list-all', (req, res, next) => {
    const data = getData(RankingListModel, 'get-all')
    return data
  })
  const data = getData(RankingListModel, 'get-all', listTypes)
  return res.send(data)
})

/**
 * @description 获取排行榜榜单歌曲列表
 * @param {string} id
 */
router.get('/ranking-list-data', (req, res, next) => {
  const data = getData(RankingListModel, 'get-all', { id: req.query.id })
  return res.send(data)
})

export default router
