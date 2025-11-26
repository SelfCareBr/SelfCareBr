import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

export type UploadFileServiceOutputError = Error

export type UploadFileServiceOutputSuccess = undefined

export type UploadFileServiceInput = {
  params: Record<string, unknown>
  file: File | null
}

export interface UploadFileServiceInterface {
  execute(
    input: UploadFileServiceInput
  ): Promise<Either<UploadFileServiceOutputError, UploadFileServiceOutputSuccess>>
}

export enum FileType {
  DOCUMENT = 'document',
  IMAGE = 'image',
}

export class ApiUploadFileService implements UploadFileServiceInterface {
  constructor(
    private readonly url: string,
    private readonly fileType: FileType,
    private readonly httpClient: HttpClient
  ) {}

  execute = async ({
    params,
    file,
  }: UploadFileServiceInput): Promise<
    Either<UploadFileServiceOutputError, UploadFileServiceOutputSuccess>
  > => {
    const bodyObject = ApiUploadFileService.getInputAsFormData(file, this.fileType)

    const response = await this.httpClient.request<
      ApiSuccess<UploadFileServiceOutputSuccess>,
      ApiError<UploadFileServiceOutputError>
    >({
      method: 'patch',
      url: this.url,
      params,
      body: bodyObject,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })

    return handleApiResponse(response)
  }

  static getInputAsFormData(file: File | null, fileType: FileType) {
    const formData = new FormData()

    if (file) formData.append(fileType, file)

    return formData
  }
}
