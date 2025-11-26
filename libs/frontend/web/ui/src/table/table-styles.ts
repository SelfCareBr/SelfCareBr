import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

export const getStyles = tv({
  slots: {
    container: 'w-full',
    head: 'bg-shape',
    th: 'p-6 text-center font-medium',
    row: 'border-b border-b-stroke even:bg-shape',
    data: 'relative max-w-80 whitespace-nowrap border-primary px-4 py-6 text-center text-text-light',
    dContent: 'flex flex-wrap justify-center gap-4',
    dLink: 'hover:text-primary hover:underline',
    dText: 'text-wrap text-lg',
    dTextInput: 'border-none bg-transparent text-center text-lg outline-none',
    sortIndicator:
      'text-primary transition-all duration-150 ease-in-out group-data-[sorting=desc]/th-container:rotate-180 group-data-[sorting=false]/th-container:text-text-light/50',
  },
})

export const getEditableDataStyles = tv({
  base: twMerge(getStyles.slots.data, 'hover:bg-text-light/5 focus-within:border border-primary'),
  variants: {
    isEdited: {
      true: 'bg-primary/5 hover:bg-primary/10',
    },
  },
})

export const getRowSelectionStyles = tv({
  ...getStyles,
  variants: {
    status: {
      froze: {},
      default: {
        row: 'default-list-item-hover cursor-pointer hover:bg-text-light/10 even:hover:bg-text-light/5',
      },
      selectable: {
        row: 'default-list-item-hover hover:bg-text-light/10 even:hover:bg-text-light/5',
      },
      blocked: {
        row: 'cursor-not-allowed  bg-warning/10 even:bg-warning/10',
        data: 'cursor-not-allowed opacity-40 ',
      },
      selected: {
        row: 'bg-primary/5 even:bg-primary/5 hover:bg-primary/5 even:hover:bg-primary/5',
      },
    },
  },
})
