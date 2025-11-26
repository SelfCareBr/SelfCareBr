export type ImageListItemComponentProps = {
  id: number | string
  photoUrl: string
  openModal: (photoUrl: string, imageName: string) => void
  imageName: string
}

type ImageListProps = {
  items: ImageListItemComponentProps[]
  openModal: (photoUrl: string, imageName: string) => void
}

export function ImageListItemComponent({
  id,
  photoUrl,
  openModal,
  imageName,
}: ImageListItemComponentProps) {
  return (
    <div className="mt-6 flex h-[96px] min-w-[180px] items-center hover:bg-primary/5">
      <div className="flex size-10 items-center border-b border-stroke text-base font-bold text-light-gray">
        <span className="font-serif text-4xl font-normal text-primary">{id}º</span>
      </div>

      <div className="mx-4 h-full w-px bg-light-gray/20" />

      <div className="flex w-full items-center gap-4">
        <img
          src={photoUrl}
          alt={`Prato ${id}`}
          className="h-[96px] w-[154px] cursor-pointer rounded-xl object-cover"
          onClick={() => openModal(photoUrl, imageName)}
        />
      </div>
    </div>
  )
}

export function ImageList({ items, openModal }: ImageListProps) {
  return (
    <div className="flex flex-col gap-2 overflow-x-auto py-4">
      {items.map((photo) => (
        <ImageListItemComponent
          key={photo.id}
          id={photo.id}
          photoUrl={photo.photoUrl}
          openModal={openModal}
          imageName={photo.imageName}
        />
      ))}
    </div>
  )
}
