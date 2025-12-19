export const handleDBData = async (res: any) => {
  if (res) {
    return res
  } else {
    return { code: 500, message: '服务器错误' }
  }
}

export const handleSuccessData = (data: any) => ({ code: 0, data, message: 'success' })
