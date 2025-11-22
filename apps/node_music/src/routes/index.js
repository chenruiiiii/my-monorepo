var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function (req, res, next) {
  res.render('index', { title: 'Express' });
});

/* 
  @description 获取轮播图数据
*/
router.get('/banners', function (req, res, next) {
  res.send({
    code: 200,
    data: [
      {
        id: 1,
        img: 'https://p5.music.126.net/obj/wonDlsKUwrLClGjCm8Kx/76467493112/dd53/a2d9/0bc0/5612a17d230af205382f9d9508976bc6.jpg',
        title: 'Banner 1'
      },
      {
        id: 2,
        img: 'https://p5.music.126.net/obj/wonDlsKUwrLClGjCm8Kx/76472392693/6aa7/75b7/1def/5ae4d2637635ec5dd050ccd81e8f261e.jpg',
        title: 'Banner 2'
      },
      {
        id: 3,
        img: 'https://p5.music.126.net/obj/wonDlsKUwrLClGjCm8Kx/76505406359/1fb1/cda8/e4a2/0ceb580c699a338481cbae09eac2da5b.jpg'
      },
      {
        id: 3,
        img: 'https://p5.music.126.net/obj/wonDlsKUwrLClGjCm8Kx/76548005866/a8f0/ea59/b103/6bd37e1042f82ffa89bde3ea61a2f92f.jpg'
      },
      {
        id: 3,
        img: 'https://p5.music.126.net/obj/wonDlsKUwrLClGjCm8Kx/76471514378/578d/f2f4/d55d/8feda669bb0f1b8250ae3238ca0530ce.jpg'
      },
      {
        id: 3,
        img: 'https://p5.music.126.net/obj/wonDlsKUwrLClGjCm8Kx/76510377273/cd85/14d2/d652/0ace85a3e892ec968ee83ae775925e36.jpg'
      },
      {
        id: 3,
        img: 'https://p5.music.126.net/obj/wonDlsKUwrLClGjCm8Kx/76529152991/2338/7aa3/3e2d/f326de221a76f453ee8316e3b96a0385.jpg'
      }
    ],
    message: 'success'
  });
});

/* 
  @description 获取热门推荐歌单
*/
router.get('/hot-recommend', (req, res, next) => {
  res.send({
    code: 200,
    data: [
      {
        id: '1',
        description: '一周日语上新 | 日本人气制作人DECO*27撕裂感节拍演绎爱意消逝',
        img: 'https://p2.music.126.net/3YJbJ4Ud8YI6Z7M9LTB1eg==/109951167572208501.jpg',
        viewCount: '1.2万',
        type: '歌单'
      }, {
        id: '1',
        description: '华语速爆新歌 | 薛之谦：《平庸》温暖来袭，诚挚歌声告别遗憾学会释怀',
        img: 'https://p2.music.126.net/3YJbJ4Ud8YI6Z7M9LTB1eg==/109951167572208501.jpg',
        viewCount: '1.2万',
        type: '电台节目'
      }, {
        id: '1',
        description: '不得了！这些英文歌的热评信息量好大……',
        img: 'https://p2.music.126.net/3YJbJ4Ud8YI6Z7M9LTB1eg==/109951167572208501.jpg',
        viewCount: '1.2万',
        type: '歌单'
      }, {
        id: '1',
        description: ' 《红楼梦》｜上嫁吞针？看看凭借婚姻升咖的女人，婚后...',
        img: 'https://p2.music.126.net/3YJbJ4Ud8YI6Z7M9LTB1eg==/109951167572208501.jpg',
        viewCount: '1.2万',
        type: '歌单'
      }, {
        id: '1',
        description: '一周日语上新 | 日本人气制作人DECO*27撕裂感节拍演绎爱意消逝',
        img: 'https://p2.music.126.net/3YJbJ4Ud8YI6Z7M9LTB1eg==/109951167572208501.jpg',
        viewCount: '1.2万',
        type: '歌单'
      }, {
        id: '1',
        description: 'KTV麦霸必点歌曲',
        img: 'https://p2.music.126.net/3YJbJ4Ud8YI6Z7M9LTB1eg==/109951167572208501.jpg',
        viewCount: '1.2万',
        type: '歌单'
      }, {
        id: '1',
        description: '「破罐不摔」聊《箭术与禅心》：在充满不确定的世界里...',
        img: 'https://p2.music.126.net/3YJbJ4Ud8YI6Z7M9LTB1eg==/109951167572208501.jpg',
        viewCount: '1.2万',
        type: '电台节目'
      }, {
        id: '1',
        description: '〖纯音乐〗轻旋淡律，也可以抓住你的耳朵',
        img: 'https://p2.music.126.net/3YJbJ4Ud8YI6Z7M9LTB1eg==/109951167572208501.jpg',
        viewCount: '1.2万',
        type: '歌单'
      }, {
        id: '1',
        description: ' 戒不掉+春娇与志明',
        img: 'https://p2.music.126.net/3YJbJ4Ud8YI6Z7M9LTB1eg==/109951167572208501.jpg',
        viewCount: '1.2万',
        type: '歌单'
      }
    ],
    message: 'success'
  })
})

module.exports = router;
