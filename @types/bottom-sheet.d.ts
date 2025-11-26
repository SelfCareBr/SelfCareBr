import { BottomSheetProps as GorhomBottomSheetProps } from '@gorhom/bottom-sheet'

declare module '@gorhom/bottom-sheet' {
  interface BottomSheetProps extends GorhomBottomSheetProps {
    backgroundClassName?: string
  }
}
