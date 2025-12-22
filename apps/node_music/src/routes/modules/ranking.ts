import mockjs from 'mockjs'
import { getAllRankingTypes } from './../../db/apis/ranking'
import router from '../index'
import { handleDBData, handleSuccessData } from '@/utils/handleDBData'

// 获取全部榜单
router.get('/all-ranking-types', (req, res, next) => {
  // const data = getAllRankings()
  // console.log(data);
  const data = mockjs.mock({
    'list|2': [
      {
        id: '@id',
        name: '@ctitle',
        cover_url: '@image(40x40)',
        update_time: '@datetime',
        'typeList|10-20': [
          {
            _id: '@id',
            name: '@ctitle',
            cover_url: '@image',
            update_time: '@datetime',
          },
        ],
      },
    ],
  })
  res.send(handleSuccessData(data))
})

// 获取排行榜分类
router.get('/rankingTypes', (req, res, next) => {
  const { id } = req.query
  const data = getAllRankingTypes(id as string)
  res.send(handleDBData(data))
})

// 根据id获取某一榜单的具体数据
router.get('/ranking', (req, res, next) => {
  const { id } = req.query
  const data = mockjs.mock({
    id: id,
    title: '@ctitle(3,5)',
    updateTime: '@date("MM月DD日")',
    updateFrequency: '（刚刚更新）',
    coverImg: '@image("150x150")',
    stats: {
      collection: '@integer(1000000, 9999999)',
      share: '@integer(10000, 99999)',
      comment: '@integer(100000, 999999)',
    },
    'songList|100': [
      {
        id: '@id',
        'rank|+1': 1,
        'status|1': ['new', 'up', 'down', 'same'],
        title: '@ctitle(2,6)',
        alias: '@ctitle(3,8)',
        duration: function () {
          const min = mockjs.Random.integer(2, 5)
          const sec = mockjs.Random.integer(0, 59)
          return `0${min}:${sec < 10 ? '0' + sec : sec}`
        },
        singer: '@cname',
        cover: '@image("200x200")',
        delta: '@integer(1, 100)',
      },
    ],
  })
  res.send(handleSuccessData(data))
})

// 获取首页榜单数据
router.get('/home-ranking', (req, res, next) => {
  const data = mockjs.mock({
    'list|3': [
      {
        id: '@id',
        title: '@ctitle(3)',
        coverImg: '@image("150x150")',
        lirics:`<div>天空之城。@id(3,10)</div>
              <div>此刻在你身旁的夜里</div>
              <div>总想著你越来越远</div>`,
        'songList|10': [
                      {
                        id: '@id',
                        title: '@ctitle(2,6)',
                        alias: '@ctitle(3,8)',
                        duration: function () {
                          const min = mockjs.Random.integer(2, 5)
                          const sec = mockjs.Random.integer(0, 59)
                          return `0${min}:${sec < 10 ? '0' + sec : sec}`
                        },
                        singer: '@cname',
                        cover: '@image("200x200")',
                        delta: '@integer(1, 100)',
                                lirics:`<div>天空之城。@id(3,10)</div>
                      <div>此刻在你身旁的夜里</div>
                      <div>总想著你越来越远</div>`,
                      },
                    ],
      },
    ],
  })
  res.send(handleSuccessData(data))
})
