import { ApiUploadFileService, FileType } from '../../domain/services/api-upload-file.service'
import { makeHttpClientWithRefreshToken } from '../http/make-http-client-with-refresh-token'

export const makeUploadFileService = (url: string, fileType: FileType) =>
  new ApiUploadFileService(url, fileType, makeHttpClientWithRefreshToken())
