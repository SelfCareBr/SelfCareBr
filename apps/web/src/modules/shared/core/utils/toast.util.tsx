import { Alert, AlertProps } from '@frontend/web/ui'
import { toast as sonner, ExternalToast } from 'sonner'

export const toast = Object.assign(
  (props: Pick<AlertProps, 'message' | 'type'>, options?: ExternalToast) => {
    return sonner.custom((t) => <Alert {...props} onClose={() => sonner.dismiss(t)} />, {
      position: 'bottom-left',
      unstyled: true,
      ...options,
    })
  },
  {
    success: (message: string, options?: ExternalToast) =>
      toast({ message, type: 'success' }, options),

    error: (message: string, options?: ExternalToast) => toast({ message, type: 'error' }, options),

    warn: (message: string, options?: ExternalToast) =>
      toast({ message, type: 'warning' }, options),

    info: (message: string, options?: ExternalToast) => toast({ message, type: 'info' }, options),
  }
)
