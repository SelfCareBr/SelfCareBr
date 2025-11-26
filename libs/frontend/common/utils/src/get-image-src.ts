export function getImageSrc(src: string | undefined | null | File) {
  if (src instanceof File) {
    return URL.createObjectURL(src)
  }

  return src || undefined
}
