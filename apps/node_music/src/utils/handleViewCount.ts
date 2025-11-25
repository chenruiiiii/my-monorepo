export const handleViewCount = (viewCount: string) => {
  const viewCountNum = Number(viewCount)
  if (viewCountNum < 10000) {
    return viewCountNum
  } else if (viewCountNum < 100000000) {
    return (viewCountNum / 10000).toFixed(1) + '万'
  } else {
    return (viewCountNum / 100000000).toFixed(1) + '亿'
  }
}
