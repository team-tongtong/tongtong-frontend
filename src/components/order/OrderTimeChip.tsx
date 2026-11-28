import { RecruitDeadline } from '@/components/group-order/RecruitDeadline'
import { displayStatus, type OrderSummary } from '@/features/orders/api'

export function OrderTimeChip({
  order,
  orderedAt,
  className,
}: {
  order: Pick<
    OrderSummary,
    'status' | 'orderStatus' | 'recruitDeadline' | 'estimatedArrivalAt'
  >
  orderedAt?: string
  className?: string
}) {
  const status = displayStatus(order)
  if (status === '모집중') {
    return (
      <RecruitDeadline value={order.recruitDeadline} className={className} />
    )
  }
  if (status === '모집 완료') {
    const arrival = order.estimatedArrivalAt
    return arrival ? (
      <time className={className} dateTime={arrival}>
        {arrival.slice(11, 16)} 도착 예정
      </time>
    ) : null
  }
  const date = orderedAt?.slice(0, 10)
  return date ? (
    <time className={className} dateTime={date}>
      {date.replaceAll('-', '.')}
    </time>
  ) : null
}
