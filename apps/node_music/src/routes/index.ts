import { Router } from 'express'

const router = Router()

export default router

require('./modules/recommend')
require('./modules/ranking')
require('./modules/songs')
