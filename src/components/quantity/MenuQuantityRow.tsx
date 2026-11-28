import type { ReactNode } from 'react'
import { QuantityCounter } from './QuantityCounter'

type Props = {
  name: string
  quantity: number
  max?: number
  variant?: 'menu' | 'individual'
  className?: string
  children: ReactNode
  onChange: (quantity: number) => void
}

export function MenuQuantityRow({
  name,
  quantity,
  max,
  variant,
  className,
  children,
  onChange,
}: Props) {
  return (
    <div className={className}>
      {children}
      <QuantityCounter
        label={name + ' 수량'}
        value={quantity}
        max={max}
        unit="개"
        variant={variant}
        onChange={onChange}
      />
    </div>
  )
}
