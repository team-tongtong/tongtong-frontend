import { PaymentBreakdown } from '@/components/order/PaymentBreakdown'
import type { RoomMenuSelection } from './roomMenuSelection'
import { splitRoomCost } from './roomShare'
import styles from './CreateRoomPage.module.css'

const portionFeePerPerson = 500

function won(value: number) {
  return value.toLocaleString('ko-KR') + '원'
}

export function RoomPaymentSummary({
  menus,
  people,
  shared,
  individualMenus,
}: {
  menus: RoomMenuSelection[]
  people: number
  shared: boolean
  individualMenus: RoomMenuSelection[]
}) {
  const menu = menus[0]
  if (!menu) return null
  const personal = shared ? individualMenus : menus
  const personalTotal = personal.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  )
  const delivery = menu.deliveryFeeTotal
  const share = splitRoomCost(shared ? menu.price : 0, delivery ?? 0, people)
  const fee = shared ? portionFeePerPerson : 0
  const total =
    delivery == null ? undefined : share.perPerson + personalTotal + fee
  return (
    <section className={styles.panel} aria-labelledby="payment-summary-title">
      <div className={styles.paymentHeading}>
        <h2 id="payment-summary-title">내 결제 금액</h2>
        <small>{people}명이 모였을 때 기준이에요</small>
      </div>
      <PaymentBreakdown
        personal={personal.map((item) => ({
          id: item.menuId,
          name:
            item.quantity > 1 ? `${item.name} × ${item.quantity}` : item.name,
          amount: won(item.price * item.quantity),
        }))}
        sharedMenu={
          shared
            ? { name: menu.name, amount: won(share.foodPerPerson) }
            : undefined
        }
        deliveryLabel="배달비"
        deliveryAmount={
          delivery == null ? '배달비 확인 전' : won(share.deliveryPerPerson)
        }
        remainder={
          delivery != null && share.coveredByTongtong > 0
            ? won(share.coveredByTongtong)
            : undefined
        }
        portionFee={shared ? won(fee) : undefined}
        totalLabel="결제 금액"
        totalAmount={total == null ? '정산 금액 확인 후 안내' : won(total)}
      />
    </section>
  )
}
