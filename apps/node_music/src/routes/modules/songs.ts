import mockjs from 'mockjs'
import router from '..'
import { handleSuccessData } from '@/utils/handleDBData'

router.get('/songs', (req, res, next) => {
  const { id } = req.query
  const data = mockjs.mock({
    'list|50': [
      {
        id: '@id',
        img: '@image(250x250)',
        type: '@pick(["电台节目","单曲","专辑","歌单"])',
        viewCount: '@integer(1000, 999999)',
        description: '@ctitle(10,30)',
        title: '@ctitle(3,10)',
      },
    ],
  })
  res.send(handleSuccessData(data.list))
})
