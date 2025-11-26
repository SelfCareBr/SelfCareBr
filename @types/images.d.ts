// images.d.ts
declare module '*.png' {
  const content: number // React Native returns a number (require('...'))
  export default content
}

declare module '*.jpg' {
  const content: number // React Native returns a number (require('...'))
  export default content
}
