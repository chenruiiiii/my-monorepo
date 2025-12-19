import { RankingListModel, RankingListTypeModel } from '../modules/ranking'

// 获取全部榜单分类
export const getRankingClassification = async () => {
  const classifications = await RankingListTypeModel.find()
  return classifications
}

// 获取某一分类下的全部榜单
export const getRankingTypes = async (id: string) => {
  const types = await RankingListModel.find({ ranking_type_id: id }).select('name img update_time')
  return types
}

// 获取某一榜单的具体数据
export const getAllRankingTypes = async (id: string) => {
  const rankingTypes = await RankingListTypeModel.find({ _id: id })
  return rankingTypes
}

// 获取全部榜单
export const getAllRankings = async () => {
  const classifications = await getRankingClassification()
  const data = classifications.map((item) => {
    const { _id } = item
    const types = getRankingTypes(_id.toString())
    return { ...item, typeList: types }
  })
  return { code: 0, data, message: 'success' }
}
