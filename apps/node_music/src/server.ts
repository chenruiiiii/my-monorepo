import * as dotenv from 'dotenv'
dotenv.config()

import app from './app'

const PORT = process.env.PORT || 8080

app.listen(PORT, () => {
  console.log(`🚀 服务已启动在： http://localhost:${PORT}`)
})
