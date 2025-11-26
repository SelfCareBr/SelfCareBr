import { Dropdown } from '../dropdown/dropdown'
import { IconButtonComponent } from '../icon-button/icon-button'
import { Close, Ellipsis, Pencil, Trash } from '../icons/icons'

type ImageModalProps = {
  isOpen: boolean
  onClose: () => void
  imageUrl: string
  imageName?: string
}

export function ImageModal({ imageName, imageUrl, isOpen, onClose }: ImageModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="relative w-[90%] max-w-3xl rounded-lg bg-white p-4">
        <div className="flex items-center justify-between">
          <span>{imageName}</span>

          <div className="flex items-center gap-2">
            <Dropdown className="ml-auto" onClick={(e) => e.stopPropagation()}>
              <IconButtonComponent mode="transparent" onClick={(e) => e.stopPropagation()} asChild>
                <Dropdown.Button className="bg-primary">
                  <Ellipsis className="text-background" data-cy={`city-menu-item`} />
                </Dropdown.Button>
              </IconButtonComponent>

              <Dropdown.Items>
                <Dropdown.Item icon={<Pencil data-cy={`city-menu-item-update`} />}>
                  Editar
                </Dropdown.Item>

                <Dropdown.Item icon={<Trash data-cy={`city-menu-item-remove`} />}>
                  Remover
                </Dropdown.Item>
              </Dropdown.Items>
            </Dropdown>

            <IconButtonComponent mode="outlined" size="lg">
              <Close onClick={onClose} />
            </IconButtonComponent>
          </div>
        </div>

        <img src={imageUrl} alt={imageName} className="mt-6 max-h-[80vh] w-full object-contain" />
      </div>
    </div>
  )
}
