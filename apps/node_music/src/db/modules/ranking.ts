import mongoose from 'mongoose'

/**
 * @description 推荐排行榜列表数据
 */
const RankingItemSchema = new mongoose.Schema({
  ranking_id: {
    type: mongoose.Schema.Types.ObjectId, // 连接到榜单的id
    ref: 'RankingList', // 必须和Model的名称对应一致
    required: true,
  },
  name: { type: String, required: true },
  img: { type: String, required: true },
  singer_name: { type: String, required: true },
  song_time: { type: String, required: true },
})

/**
 * @description 排行榜榜单
 */
const RankingListSchema = new mongoose.Schema({
  ranking_type_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'RankingListType',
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
/**
 * @description 排行榜列表类别
 */

const RankingListTypeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  list: [RankingListSchema],
})

export const RankingItemModel = mongoose.model('RankingItem', RankingItemSchema)
export const RankingListModel = mongoose.model('RankingList', RankingListSchema)
export const RankingListTypeModel = mongoose.model('RankingListType', RankingListTypeSchema)
