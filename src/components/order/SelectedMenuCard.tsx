import type { RoomMenuSelection } from '@/pages/roomMenuSelection'
import type { ReactNode } from 'react'
import { MenuQuantityRow } from '@/components/quantity/MenuQuantityRow'
import styles from './OrderCards.module.css'

type SelectedMenuCardProps = {
  menus: readonly RoomMenuSelection[]
  title: string
  showSummary: boolean
  maxQuantity?: number
  changeControl: ReactNode
  onQuantityChange: (
    menuId: RoomMenuSelection['menuId'],
    quantity: number,
  ) => void
}

export function SelectedMenuCard({
  menus,
  title,
  showSummary,
  maxQuantity,
  changeControl,
  onQuantityChange,
}: SelectedMenuCardProps) {
  return (
    <section aria-label={title} className={styles.card}>
      <div className={styles.heading}>
        <h2>{title}</h2>
        {changeControl}
      </div>
      {menus.map(({ name, price, quantity, menuId, storeName }, index) => (
        <MenuQuantityRow
          key={menuId}
          name={name}
          quantity={quantity}
          max={maxQuantity}
          variant="individual"
          className={styles.row}
          onChange={(value) => onQuantityChange(menuId, value)}
        >
          <div className={styles.menuInfo}>
            {showSummary && index === 0 && (
              <span className={styles.storeName}>{storeName}</span>
            )}
            <strong className={styles.menuName}>{name}</strong>
            <span className={styles.price}>
              {price.toLocaleString('ko-KR')}원
            </span>
          </div>
        </MenuQuantityRow>
      ))}
      {showSummary && (
        <div className={styles.subtotal}>
          <span>총 금액</span>
          <strong>
            {menus
              .reduce((sum, menu) => sum + menu.price * menu.quantity, 0)
              .toLocaleString('ko-KR')}
            원
          </strong>
        </div>
      )}
    </section>
  )
}
