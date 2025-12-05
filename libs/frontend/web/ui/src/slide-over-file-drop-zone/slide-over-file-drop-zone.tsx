import { ComponentPropsWithRef, forwardRef, useRef } from 'react'

import { assignLocalAndForwardedRefs } from '@frontend/common/utils'
import { useDropzone } from 'react-dropzone'

import { DocumentTextOutline, Trash, Image } from '../icons/icons'

type SlideOverFileDropzoneInheritedProps = Omit<
  ComponentPropsWithRef<'input'>,
  'onChange' | 'value'
>

type SlideOverFileDropzoneOwnProps = {
  label?: string
  value?: File | null
  onChange?: (file: File | null) => void
}

export type SlideOverFileDropzoneProps = SlideOverFileDropzoneOwnProps &
  SlideOverFileDropzoneInheritedProps

export const SlideOverFileDropzone = forwardRef<HTMLInputElement, SlideOverFileDropzoneProps>(
  ({ onChange, value, ...props }, forwardedRef) => {
    const localRef = useRef<HTMLInputElement | null>(null)

    const currentUri = value ? URL.createObjectURL(value) : undefined

    const { getRootProps, getInputProps } = useDropzone({
      maxFiles: 1,
      onDrop: (acceptedFiles) => {
        onChange?.(acceptedFiles[0])
      },
    })

    const clearFile = () => {
      onChange?.(null)
    }

    return currentUri ? (
      <div className="flex w-full justify-center">
        <div className="relative flex  min-w-60 max-w-80 flex-col items-center justify-center rounded-2xl border border-stroke p-6">
          <Trash
            className="absolute right-6 top-6 cursor-pointer text-primary"
            size={24}
            onClick={clearFile}
          />

          <div className="flex w-full flex-col items-center gap-4">
            <DocumentTextOutline size={96} className="text-light-gray" />

            <span className="block w-full max-w-full break-words text-center text-text-light">
              {value?.name}
            </span>
          </div>
        </div>
      </div>
    ) : (
      <div
        {...getRootProps({ className: 'dropzone' })}
        className="flex h-[12.375rem] w-full justify-center rounded-md border border-dashed border-text-light p-6"
        data-cy="dropzone-container"
      >
        <input
          ref={assignLocalAndForwardedRefs(localRef, forwardedRef)}
          aria-label="Selecionar Anexo"
          {...props}
          {...getInputProps()}
        />

        <button
          onClick={() => localRef.current?.click()}
          type="button"
          className="flex cursor-pointer flex-col items-center justify-center"
        >
          <Image className="mb-6 size-12 text-primary" />

          <p className="font-medium">
            <span className="text-primary">Escolha um arquivo </span>

            <span>ou arraste e solte nessa área</span>
          </p>

          <p className="text-sm text-light-gray">JPG, PNG, HEIC, PDF ou PFX</p>
        </button>
      </div>
    )
  }
)
