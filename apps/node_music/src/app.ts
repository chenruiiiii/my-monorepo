import express, { Application } from 'express'
import cookieParser from 'cookie-parser'
import logger from 'morgan'
import path from 'path'
import cors from 'cors'

import indexRouter from './routes/index'
import usersRouter from './routes/modules/users'
import { notFound, errorHandler } from './middlewares/error-handlers'

const app: Application = express()

app.use(cors({ origin: 'http://localhost:3000' }))

app.use(logger('dev'))
app.use(express.json())
app.use(express.urlencoded({ extended: false }))
app.use(cookieParser())

app.use(express.static(path.join(__dirname, '../public')))

app.use('/', indexRouter)
app.use('/users', usersRouter)

app.use(notFound)
app.use(errorHandler)

export default app
