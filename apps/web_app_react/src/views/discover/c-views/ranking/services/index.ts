import { HTTP } from '@/services'

export const getAllRankingTypesApi = () => {
  return HTTP.get({
    url: '/all-ranking-types',
  })
}

export const getRankingDetailApi = (id: string) => {
  return HTTP.get({
    url: '/ranking',
    params: { id },
  })
}
