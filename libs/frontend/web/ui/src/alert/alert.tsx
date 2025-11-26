import { ComponentPropsWithoutRef } from 'react'

import { IconContext } from 'react-icons'
import { tv } from 'tailwind-variants'

import { Check, Close, XCircle, Info, AlertTriangle } from '../icons/icons'

export type AlertType = 'success' | 'warning' | 'error' | 'info'

export type AlertProps = ComponentPropsWithoutRef<'div'> & {
  message: string
  type: AlertType
  onClose: () => void
}

const alertIconMap = {
  success: <Check />,
  error: <XCircle />,
  warning: <AlertTriangle />,
  info: <Info />,
} as const

export function Alert({ message: messageProp, type, onClose, ...rest }: AlertProps) {
  const { container, icon, message, close } = alertStyles({ type })

  return (
    <div className={container()} {...rest} data-cy="alert-container">
      <div className={icon()}>
        <IconContext.Provider value={{ className: 'text-white' }}>
          {alertIconMap[type]}
        </IconContext.Provider>
      </div>

      <span className={message()}>{messageProp}</span>

      <button
        className="ml-auto"
        onClick={onClose}
        aria-label="Fechar alerta"
        data-cy="close-alert-message"
      >
        <Close className={close()} />
      </button>
    </div>
  )
}

const alertStyles = tv({
  slots: {
    container:
      'flex w-fit min-w-80 max-w-lg items-center gap-4 rounded-lg border-l-4 p-4 shadow-md',
    icon: 'size-min rounded-md p-2',
    message: 'text-base font-medium',
    close: 'size-6 text-base font-semibold',
  },
  variants: {
    type: {
      success: {
        container: 'border-alert-success bg-alert-success-shape',
        icon: 'bg-alert-success',
        message: 'text-alert-success-dark',
        close: 'text-alert-success-dark',
      },
      error: {
        container: 'border-alert-error bg-alert-error-shape',
        icon: 'bg-alert-error',
        message: 'text-alert-error-dark',
        close: 'text-alert-error-dark',
      },
      warning: {
        container: 'border-alert-warning bg-alert-warning-shape',
        icon: 'bg-alert-warning',
        message: 'text-alert-warning-dark',
        close: 'text-alert-warning-dark',
      },
      info: {
        container: 'border-alert-info bg-alert-info-shape',
        icon: 'bg-alert-info',
        message: 'text-alert-info-dark',
        close: 'text-alert-info-dark',
      },
    },
  },
})
