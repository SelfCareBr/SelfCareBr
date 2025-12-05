import React, { ComponentPropsWithRef, forwardRef, useRef, useState } from 'react'

import { assignLocalAndForwardedRefs } from '@frontend/common/utils'

import { AvatarComponent } from '../avatar/avatar-component'
import { Pencil } from '../icons/icons'

export type ImagePickerChangeData = {
  uri: string
  file: File
}

export type ImagePickerProps = Omit<ComponentPropsWithRef<'input'>, 'onChange' | 'value'> & {
  error?: string
  uri: string | undefined
  onChange?: (file: File) => void
  value?: File | null
}

export const ImagePicker = forwardRef<HTMLInputElement, ImagePickerProps>(
  ({ error, uri, onChange, value: _value, ...rest }, forwardedRef) => {
    const localRef = useRef<HTMLInputElement | null>(null)

    const hasError = !!error

    const [currentUri, setCurrentUri] = useState(uri)

    const onImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (event.target.files && event.target.files[0]) {
        setCurrentUri(URL.createObjectURL(event.target.files[0]))

        if (onChange) onChange(event.target.files[0])
      }
    }

    return (
      <div className="flex flex-col items-center">
        <div className="relative size-20 rounded-full">
          {currentUri && (
            <AvatarComponent src={currentUri} name={undefined} alt="Foto Perfil" size="large" />
          )}

          <input
            aria-label="Selecionar imagem"
            type="file"
            className="hidden"
            ref={assignLocalAndForwardedRefs(localRef, forwardedRef)}
            accept="image/png, image/jpeg, image/gif"
            {...rest}
            onChange={onImageChange}
          />

          <button
            onClick={() => localRef.current?.click()}
            type="button"
            className={`absolute left-0 top-0 flex size-20 items-center justify-center rounded-full bg-primary ${
              currentUri ? 'opacity-0' : 'opacity-100'
            } `}
          >
            <Pencil className="size-8 text-shape" />
          </button>
        </div>

        {hasError && <span className="mt-4 text-xs text-warning">{error}</span>}
      </div>
    )
  }
)

export default ImagePicker
