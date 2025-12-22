import mockjs from 'mockjs'
import router from '..'
import { handleSuccessData } from '@/utils/handleDBData'

router.get('/songs', (req, res, next) => {
  const { id } = req.query
  const data = mockjs.mock({
    'list|50': [
      {
        id: id,
        img: '@image(250x250)',
        type: '@pick(["电台节目","单曲","专辑","歌单"])',
        viewCount: '@integer(1000, 999999)',
        description: '@ctitle(10,30)',
        title: '@ctitle(3,10)',
        lirics:`<div>天空之城。@id(3,10)</div>
              <div>此刻在你身旁的夜里</div>
              <div>总想著你越来越远</div>`,
        'songList|20': [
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
  res.send(handleSuccessData(data.list))
})
