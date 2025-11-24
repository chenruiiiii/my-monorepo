// require('dotenv').config() // 读取dotenv文件
var createError = require('http-errors')
var express = require('express')
/** @type {import('express').Application} */
var path = require('path')
var cookieParser = require('cookie-parser')
var logger = require('morgan')

var indexRouter = require('./src/routes/index.ts')
var usersRouter = require('./src/routes/users.ts')

// 解决跨域
const cors = require('cors')

var app = express()

//设置跨域访问
app.use(cors({ origin: 'http://' + process.env.DB_HOST + ':' + process.env.PORT }))

// view engine setup
app.set('views', path.join(__dirname, 'views'))
app.set('view engine', 'jade')

// 输出日志
app.use(logger('dev'))

// 解析请求体
app.use(express.json())
// 解析表单必备
app.use(express.urlencoded({ extended: false }))
app.use(cookieParser())
app.use(express.static(path.join(__dirname, 'public')))

// 托管静态资源
app.use(express.static(__dirname, 'public'))

// 路由
app.use('/', indexRouter)
app.use('/users', usersRouter)

// 404 处理
app.use(function (req, res, next) {
  next(createError(404))
})

// error 处理
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message
  res.locals.error = req.app.get('env') === 'development' ? err : {}

  // render the error page
  res.status(err.status || 500)
  res.render('error')
})

module.exports = app
