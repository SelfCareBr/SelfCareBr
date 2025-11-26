import { createContext, useContext, useState, ReactNode } from 'react'

// decoupled from establishments domain
type ImageModel = { id: string; url: string }

type ImageModalContextType = {
  isOpen: boolean
  image?: ImageModel
  imageUrl?: string
  imageName?: string
  openModal: (image: ImageModel) => void
  closeModal: () => void
}

const ImageModalContext = createContext({} as ImageModalContextType)

export const ImageModalProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [image, setImage] = useState<ImageModel | undefined>()

  const openModal = (image?: ImageModel) => {
    setImage(image)
    setIsOpen(true)
  }

  const closeModal = () => {
    setIsOpen(false)

    setImage(undefined)
  }

  return (
    <ImageModalContext.Provider value={{ isOpen, image, openModal, closeModal }}>
      {children}
    </ImageModalContext.Provider>
  )
}

export const useImageModal = () => useContext(ImageModalContext)
