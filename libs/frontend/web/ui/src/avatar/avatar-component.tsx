import { ComponentPropsWithoutRef } from 'react'

import { twMerge } from 'tailwind-merge'
import { tv, VariantProps } from 'tailwind-variants'

export type AvatarProps = Omit<ComponentPropsWithoutRef<'img'>, 'src'> &
  VariantProps<typeof avatarStyles> & {
    name: string | undefined
    src: string | undefined | null | File
  }

export function AvatarComponent({ src, name, size, ...props }: AvatarProps) {
  const { container, nameInitials } = avatarStyles({ size })

  return (
    <div>
      <div className={twMerge(container(), src ? 'bg-transparent' : 'bg-primary')}>
        {!src ? (
          <span title="Avatar initials" className={nameInitials()}>
            {getAvatarInitials(name)}
          </span>
        ) : (
          <img
            src={getImageSrc(src)}
            alt={`Foto perfil de ${name}`}
            className="size-full object-cover"
            {...props}
          />
        )}
      </div>
    </div>
  )
}

const avatarStyles = tv({
  slots: {
    container: 'flex items-center justify-center overflow-hidden rounded-full border-none',
    nameInitials: 'block font-light text-white',
  },
  variants: {
    size: {
      xsmall: {
        container: 'size-6',
        nameInitials: 'text-sm',
      },
      small: { container: 'size-10', nameInitials: 'text-lg' },
      base: { container: 'size-12', nameInitials: 'text-xl' },
      medium: { container: 'size-14', nameInitials: 'text-2xl' },
      large: { container: 'size-20', nameInitials: 'text-4xl' },
      xlarge: { container: 'size-32', nameInitials: 'text-6xl' },
    },
  },
  defaultVariants: {
    size: 'small',
  },
})

export const getAvatarInitials = (name?: string) => {
  if (!name) return ''

  const [firstName, familyName] = name.toUpperCase().replaceAll('-', '').split(' ')

  if (familyName) {
    return firstName[0] + familyName[0]
  }

  return firstName[0] + firstName[1]
}

function getImageSrc(src: string | undefined | null | File) {
  if (src instanceof File) {
    return URL.createObjectURL(src)
  }

  return src || undefined
}
