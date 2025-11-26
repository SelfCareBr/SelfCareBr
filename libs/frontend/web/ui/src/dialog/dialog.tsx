import { ButtonComponent } from '../button/button-component'
import { DialogActions } from './composition/dialog-actions'
import { DialogClose } from './composition/dialog-close'
import { DialogMessage } from './composition/dialog-message'
import { DialogRoot, DialogRootProps } from './composition/dialog-root'
import { DialogTitle } from './composition/dialog-title'

const Dialog = (props: DialogRootProps) => <DialogRoot {...props} />

Dialog.Message = DialogMessage
Dialog.Button = ButtonComponent
Dialog.Actions = DialogActions
Dialog.Title = DialogTitle
Dialog.Close = DialogClose

export { Dialog }
