import { HTTP } from '@/services'

export const getSongsModule = (id?: string) => {
  const url = !id ? '/songs' : '/songs?id=' + id
  return HTTP.get({
    url: url,
  })
}
