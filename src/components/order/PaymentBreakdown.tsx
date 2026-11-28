import styles from './PaymentBreakdown.module.css'

type Line = { id: number; name: string; amount: string }

type Props = {
  personal: Line[]
  sharedMenu?: { name: string; amount: string }
  deliveryLabel: string
  deliveryAmount: string
  remainder?: string
  portionFee?: string | null
  totalLabel: string
  totalAmount: string
}

export function PaymentBreakdown({
  personal,
  sharedMenu,
  deliveryLabel,
  deliveryAmount,
  remainder,
  portionFee,
  totalLabel,
  totalAmount,
}: Props) {
  return (
    <div className={styles.breakdown}>
      {personal.length > 0 && (
        <div className={styles.group}>
          {sharedMenu && <h3>개별 주문 메뉴</h3>}
          <dl className={styles.items}>
            {personal.map((item) => (
              <div className={styles.menuRow} key={item.id}>
                <dt>{item.name}</dt>
                <dd>{item.amount}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      {sharedMenu && (
        <div className={styles.group}>
          <h3>함께 나눌 메뉴</h3>
          <dl className={styles.items}>
            <div className={styles.menuRow}>
              <dt>{sharedMenu.name}</dt>
              <dd>{sharedMenu.amount}</dd>
            </div>
          </dl>
        </div>
      )}
      <dl className={styles.items}>
        <div>
          <dt>{deliveryLabel}</dt>
          <dd>{deliveryAmount}</dd>
        </div>
        {remainder && (
          <div>
            <dt>통통이 부담하는 잔액 (방 전체)</dt>
            <dd>{remainder}</dd>
          </div>
        )}
        {portionFee !== undefined && (
          <div>
            <dt>소분 수수료</dt>
            <dd>{portionFee ?? '확인 전'}</dd>
          </div>
        )}
      </dl>
      {portionFee && (
        <p className={styles.note}>
          *수수료 {portionFee}은 개별 용기 제공 및 소분 작업 비용입니다.
        </p>
      )}
      <dl className={styles.total}>
        <dt>{totalLabel}</dt>
        <dd>{totalAmount}</dd>
      </dl>
    </div>
  )
}
