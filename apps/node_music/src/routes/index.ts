var express = require('express')
var router = express.Router()
const banners = require('../mock/banners.json')
const Mock = require('mockjs')

/** GET home page. */
router.get('/', function (req, res, next) {
  res.render('index', { title: 'Express' })
})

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

module.exports = router
