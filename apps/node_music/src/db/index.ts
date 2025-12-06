import mongoose from 'mongoose'

const DB_URL = process.env.DB_URL as string

mongoose.connect(DB_URL)

// 取得默认连接
const db = mongoose.connection

// 将连接与错误事件绑定（以获得连接错误的提示）
db.on('error', console.error.bind(console, 'MongoDB 连接错误：'))
