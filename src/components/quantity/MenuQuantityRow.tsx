import type { ReactNode } from 'react'
import { QuantityCounter } from './QuantityCounter'
import styles from './MenuQuantityRow.module.css'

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
  className = '',
  children,
  onChange,
}: Props) {
  return (
    <div className={`${styles.row} ${className}`}>
      <button
        type="button"
        className={styles.add}
        aria-label={`${name} 추가`}
        disabled={max !== undefined && quantity >= max}
        onClick={() => onChange(quantity + 1)}
      />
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
