import { ComponentPropsWithRef, forwardRef, SVGProps } from 'react'

import { tv } from 'tailwind-variants'

import { CheckMark, Close } from '../icons/icons'

export type CheckboxInheritedProps = Omit<ComponentPropsWithRef<'input'>, 'type'>

export type CheckboxOwnProps = {
  mode?: 'regular' | 'blocked'
}

const modeIndicatorMap: Record<
  Required<CheckboxOwnProps>['mode'],
  (props: SVGProps<SVGSVGElement>) => JSX.Element
> = {
  regular: (props) => <CheckMark {...props} />,
  blocked: (props) => <Close {...props} />,
}

export type CheckboxProps = CheckboxOwnProps & CheckboxInheritedProps

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ mode = 'regular', children: _children, ...props }, ref) => {
    const { checkbox, iconContainer, icon } = getStyles({ mode })

    const Indicator = modeIndicatorMap[mode]

    const isDisabled = props.disabled || mode === 'blocked'

    return (
      <div className="relative size-6">
        <input ref={ref} type="checkbox" className={checkbox()} disabled={isDisabled} {...props} />

        <span className={iconContainer()}>
          <Indicator className={icon()}></Indicator>
        </span>
      </div>
    )
  }
)

const getStyles = tv({
  slots: {
    checkbox:
      'peer size-6 appearance-none rounded border border-stroke outline-offset-1 focus:outline-primary checked:focus:outline-primary/10',
    iconContainer:
      'pointer-events-none absolute inset-y-0 block text-white *:invisible peer-checked:*:visible',
    icon: 'size-6',
  },
  variants: {
    mode: {
      regular: {
        checkbox: 'checked:border-primary checked:bg-primary',
      },
      blocked: {
        checkbox: 'cursor-not-allowed border-main bg-main',
        iconContainer: '*:visible',
      },
    },
  },
})
