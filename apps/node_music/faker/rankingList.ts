const mongoose = require('mongoose')
const { faker } = require('@faker-js/faker')

// ================= 配置区域 =================
const DB_NAME = 'react_music'
const DB_URL = `mongodb://127.0.0.1:27017/${DB_NAME}`
const SONGS_PER_LIST = 100 // 每个榜单生成的歌曲数量

// ================= Schema 定义 =================

const RankingListTypeSchema = new mongoose.Schema({
  name: { type: String, required: true },
})

const RankingListSchema = new mongoose.Schema({
  ranking_type_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'RankingListType',
    required: true,
  },
  name: { type: String, required: true },
  img: { type: String, required: true },
  singer_name: { type: String, required: true },
  song_time: { type: String, required: true },
  update_time: { type: Date, required: true },
  add_account: { type: Number, required: true },
  share_account: { type: Number, required: true },
  download_link: { type: String, required: true },
  comments_account: { type: Number, required: true },
})

const RankingItemSchema = new mongoose.Schema({
  ranking_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'RankingList',
    required: true,
  },
  name: { type: String, required: true },
  img: { type: String, required: true },
  singer_name: { type: String, required: true },
  song_time: { type: String, required: true },
})

// ================= Model 创建 =================
const RankingListType = mongoose.model('RankingListType', RankingListTypeSchema)
const RankingList = mongoose.model('RankingList', RankingListSchema)
const RankingItem = mongoose.model('RankingItem', RankingItemSchema)

// ================= 辅助函数 =================

function getRandomTime() {
  const min = Math.floor(Math.random() * 5) + 2
  const sec = Math.floor(Math.random() * 60)
    .toString()
    .padStart(2, '0')
  return `0${min}:${sec}`
}

// ================= 主逻辑脚本 =================

async function seed() {
  try {
    // 1. 连接数据库
    await mongoose.connect(DB_URL)
    console.log(`✅ 成功连接到数据库: ${DB_NAME}`)

    // 2. 清空旧数据
    await RankingListType.deleteMany({})
    await RankingList.deleteMany({})
    await RankingItem.deleteMany({})
    console.log('🗑  旧数据已清空')

    // 3. 创建分类 (RankingListType)
    console.log('🔨 创建榜单分类...')
    const typeCloud = await RankingListType.create({ name: '云音乐特色榜' })
    const typeGlobal = await RankingListType.create({ name: '全球媒体榜' })

    // 4. 生成榜单数据 (RankingList)
    const listDocs = []

    // --- 4.1 云音乐特色榜 (固定 4 个) ---
    const cloudNames = ['云音乐飙升榜', '云音乐新歌榜', '网易原创歌曲榜', '云音乐热歌榜']
    for (const name of cloudNames) {
      listDocs.push({
        ranking_type_id: typeCloud._id,
        name: name,
        img: faker.image.urlLoremFlickr({ category: 'abstract', width: 300, height: 300 }),
        singer_name: '群星',
        song_time: '00:00',
        update_time: faker.date.recent(),
        add_account: faker.number.int({ min: 1000, max: 99999 }),
        share_account: faker.number.int({ min: 100, max: 5000 }),
        download_link: faker.internet.url(),
        comments_account: faker.number.int({ min: 50, max: 2000 }),
      })
    }

    // --- 4.2 全球媒体榜 (修改为 60 个) ---
    console.log('🔨 正在生成 60 个全球媒体榜单...')
    for (let i = 1; i <= 60; i++) {
      listDocs.push({
        ranking_type_id: typeGlobal._id,
        name: `全球媒体榜 Vol.${i} (${faker.location.country()})`,
        img: faker.image.urlLoremFlickr({ category: 'music', width: 300, height: 300 }),
        singer_name: 'Various Artists',
        song_time: '00:00',
        update_time: faker.date.recent(),
        add_account: faker.number.int({ min: 500, max: 50000 }),
        share_account: faker.number.int({ min: 10, max: 1000 }),
        download_link: faker.internet.url(),
        comments_account: faker.number.int({ min: 10, max: 500 }),
      })
    }

    // 批量插入所有榜单 (4 + 60 = 64)
    const createdLists = await RankingList.insertMany(listDocs)
    console.log(`✅ 已生成 ${createdLists.length} 个榜单`)

    // 5. 生成歌曲数据 (RankingItem)
    // 64 榜单 * 100 歌曲 = 6400 条数据
    console.log(
      `🎵 正在为每个榜单生成 ${SONGS_PER_LIST} 首歌曲 (总计 ${createdLists.length * SONGS_PER_LIST} 条)...`,
    )

    const allSongs = []
    for (const list of createdLists) {
      for (let i = 0; i < SONGS_PER_LIST; i++) {
        allSongs.push({
          ranking_id: list._id,
          name: faker.music.songName(),
          img: faker.image.urlLoremFlickr({ category: 'singer', width: 200, height: 200 }),
          singer_name: faker.person.fullName(),
          song_time: getRandomTime(),
        })
      }
    }

    // 6. 批量插入歌曲 (分批插入避免内存压力)
    const CHUNK_SIZE = 1000
    for (let i = 0; i < allSongs.length; i += CHUNK_SIZE) {
      const chunk = allSongs.slice(i, i + CHUNK_SIZE)
      await RankingItem.insertMany(chunk)
      console.log(
        `⏳ 已写入 ${Math.min(i + CHUNK_SIZE, allSongs.length)} / ${allSongs.length} 首歌曲...`,
      )
    }

    console.log(`\n🎉 脚本执行完毕！`)
    console.log(`📊 统计报告:`)
    console.log(`- 榜单分类: 2 (云音乐特色榜 & 全球媒体榜)`)
    console.log(`- 榜单总数: ${createdLists.length} (4 + 60)`)
    console.log(`- 歌曲总数: ${allSongs.length} (每个榜单 100 首)`)
  } catch (error) {
    console.error('❌ 发生错误:', error)
  } finally {
    await mongoose.disconnect()
    console.log('👋 数据库连接已断开')
  }
}

seed()
