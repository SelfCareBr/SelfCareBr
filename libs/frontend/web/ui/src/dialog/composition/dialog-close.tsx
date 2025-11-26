import { IconContext } from 'react-icons'

import { Close } from '../../icons/icons'

type DialogCloseProps = {
  onClick: () => void
}

export function DialogClose({ onClick }: DialogCloseProps) {
  return (
    <IconContext.Provider value={{ className: 'h-6 w-6 text-primary' }}>
      <Close onClick={onClick} />
    </IconContext.Provider>
  )
}
