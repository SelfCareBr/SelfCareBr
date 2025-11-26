import { appConfig } from '@backend/shared/config'
import { RequestHandler, Request, Response, NextFunction } from 'express'
import multer from 'multer'
import crypto from 'node:crypto'

import { DocumentFileMimeTypeInvalidError, DocumentFileTooLargeError } from './errors'

const MAX_FILE_SIZE_IN_BYTES = 10 * 1000 * 1000 // 10 MB
const FILE_PROPERTY_NAME = 'document'

export function uploadDocumentMiddleware(): RequestHandler {
  const uploadDocument = multer({
    storage: multer.diskStorage({
      destination: appConfig.storage.folders.tmpFolder,
      filename: (_request: any, file: any, callback: any) => {
        const fileHash = crypto.randomBytes(16).toString('hex')
        const filename = `${fileHash}-${file.originalname.replace(/\s+/g, '-')}`

        return callback(null, filename)
      },
    }),
  }).single(FILE_PROPERTY_NAME)

  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      uploadDocument(req, res, async (uploadError) => {
        if (uploadError) {
          return next(uploadError)
        }

        const whitelist = [
          'application/pdf',
          'image/png',
          'image/jpeg',
          'image/jpg',
          'image/webp',
          'image/heic',
          'image/heif',
        ]

        const file = req.file

        if (file) {
          if (!whitelist.includes(file.mimetype)) {
            return res.status(400).json(new DocumentFileMimeTypeInvalidError(file.mimetype))
          }

          if (file.size > MAX_FILE_SIZE_IN_BYTES) {
            return res.status(400).json(new DocumentFileTooLargeError())
          }
        }

        next()
      })
    } catch (error) {
      next(error)
    }
  }
}
