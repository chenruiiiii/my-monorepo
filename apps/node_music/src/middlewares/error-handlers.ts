import { Request, Response, NextFunction } from 'express'
import createError from 'http-errors'

export const notFound = (req: Request, res: Response, next: NextFunction) => {
  next(createError(404))
}

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  res.status(err.status || 500).json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  })
}
