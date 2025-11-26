import { appConfig } from '@backend/shared/config'
import { RequestHandler, Request, Response, NextFunction } from 'express'
import multer from 'multer'
import crypto from 'node:crypto'

import { ImageFileMimeTypeInvalidError, ImageFileTooLargeError } from './errors'

const MAX_FILE_SIZE_IN_BYTES = 10 * 1000 * 1000 // 10 MB

type Options = {
  singleField?: string
  multipleField?: string
  maxMultiple?: number
}

export function uploadImagesMiddleware(options: Options = {}): RequestHandler {
  const singleField = options.singleField ?? 'singleImage'
  const multipleField = options.multipleField ?? 'images'
  const maxMultiple = options.maxMultiple ?? 20

  const storage = multer.diskStorage({
    destination: appConfig.storage.folders.tmpFolder,
    filename: (_req, file, cb) => {
      const fileHash = crypto.randomBytes(16).toString('hex')
      const sanitized = file.originalname.replace(/\s+/g, '-')
      cb(null, `${fileHash}-${sanitized}`)
    },
  })

  const upload = multer({ storage }).fields([
    { name: singleField, maxCount: 1 },
    { name: multipleField, maxCount: maxMultiple },
  ])

  return (req: Request, res: Response, next: NextFunction) => {
    try {
      upload(req, res, (uploadError) => {
        if (uploadError) return next(uploadError)

        const whitelist = [
          'image/png',
          'image/jpeg',
          'image/jpg',
          'image/webp',
          'image/heic',
          'image/heif',
        ]

        const map = (req.files as Record<string, Express.Multer.File[]>) || {}
        const single = map[singleField]?.[0]
        const multiple = map[multipleField] ?? []

        // validações
        const toValidate = [...(single ? [single] : []), ...multiple]
        for (const file of toValidate) {
          if (!whitelist.includes(file.mimetype)) {
            return res.status(400).json(new ImageFileMimeTypeInvalidError(file.mimetype))
          }
          if (file.size > MAX_FILE_SIZE_IN_BYTES) {
            return res.status(400).json(new ImageFileTooLargeError())
          }
        }

        ;(req as any).file = single ?? undefined
        ;(req as any).files = multiple

        next()
      })
    } catch (error) {
      next(error)
    }
  }
}
