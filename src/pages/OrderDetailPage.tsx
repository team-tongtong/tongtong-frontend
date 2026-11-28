import { useRef } from 'react'
import { BackButton } from '@/components/layout/BackButton'
import { useLocation, useNavigate, useParams } from 'react-router'
import { AppHeader } from '@/components/layout/AppHeader'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  cancelOrder,
  displayStatus,
  orderDetailQuery,
  orderListQuery,
} from '@/features/orders/api'
import { refreshRoomsAndOrders } from '@/features/rooms/api'
import { useToast } from '@/components/toast/useToast'
import { ApiError } from '@/api/client'
import { LoadingSpinner } from '@/components/loading/LoadingSpinner'
import {
  formatGroupOrderTitle,
  trackLabels,
} from '@/components/group-order/orderMethod'
import { paymentMethodLabels } from '@/components/order/paymentMethods'
import { OrderTimeChip } from '@/components/order/OrderTimeChip'
import cat from '@/assets/order/recruitment-cat.png'
import cancelCat from '@/assets/order/cancel-cat.png'
import closeIcon from '@/assets/order/close.svg'
import { PrimaryButton } from '@/components/button/PrimaryButton'
import styles from './OrderDetailPage.module.css'

export function OrderDetailPage() {
  const { orderId } = useParams()
  const cancelDialog = useRef<HTMLDialogElement>(null)
  const { state } = useLocation()
  const navigate = useNavigate()
  const client = useQueryClient()
  const showToast = useToast()
  const detail = orderDetailQuery(orderId ?? '')
  const query = useQuery(detail)
  const cancelKey = ['orders', 'cancel', orderId]
  const cancellation = useMutation({
    mutationKey: cancelKey,
    networkMode: 'always',
    mutationFn: cancelOrder,
    onSuccess: () => {
      client.setQueryData(
        detail.queryKey,
        (previous) =>
          previous && {
            ...previous,
            orderStatus: 'CANCELED' as const,
            cancelable: false,
          },
      )
      refreshRoomsAndOrders(client)
    },
    onError: (error) => {
      if (error instanceof ApiError) showToast(error.message, 'error')
      return client.invalidateQueries({ queryKey: detail.queryKey })
    },
  })
  const missing = query.error instanceof ApiError && query.error.status === 404
  const order = missing ? undefined : query.data
  const current = order && displayStatus(order)
  const ordersForDate = useQuery({
    ...orderListQuery(current ?? '전체'),
    enabled:
      (current === '배달 완료' || current === '취소') && !order?.orderedAt,
  })
  const backLabel = state?.fromHome
    ? '홈으로 돌아가기'
    : '주문 내역으로 돌아가기'
  const back = () =>
    state?.fromHome || state?.fromOrders
      ? navigate(-1)
      : navigate('/orders', { replace: true })
  if (!order)
    return (
      <main>
        <AppHeader title="주문 상세" onBack={back} backLabel={backLabel} />
        {query.isPending ? (
          <LoadingSpinner label="주문 상세를 불러오는 중" />
        ) : missing ? (
          <p>주문을 찾을 수 없어요.</p>
        ) : (
          <section>
            <p role="alert">주문 상세를 불러오지 못했어요.</p>
            <button type="button" onClick={() => void query.refetch()}>
              다시 시도
            </button>
          </section>
        )}
      </main>
    )

  const orderedAt =
    order.orderedAt ??
    ordersForDate.data?.find((summary) => summary.orderId === order.orderId)
      ?.orderedAt
  const sharedMenu = order.items.find((item) => item.shared)
  const isCanceled = current === '취소'
  const steps = ['모집중', '모집 완료', '배달 완료']
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <BackButton label={backLabel} onClick={back} />
        <OrderTimeChip
          order={order}
          orderedAt={orderedAt}
          className={styles.time}
        />
        <h1>{formatGroupOrderTitle(order, sharedMenu?.name)}</h1>
        {isCanceled ? (
          <p>
            {order.status === 'CANCELED'
              ? '모집 인원이 모이지 않아 모집방이 자동으로 취소됐어요.'
              : '직접 취소한 주문이에요.'}
          </p>
        ) : (
          <ol className={styles.progress} aria-label="주문 상태">
            {steps.map((step) => (
              <li
                key={step}
                aria-current={step === current ? 'step' : undefined}
              >
                <span>{step}</span>
              </li>
            ))}
          </ol>
        )}
      </header>
      <div className={styles.body}>
        <img className={styles.cat} src={cat} alt="" />
        <section className={styles.card} aria-label="주문 내역">
          <h2>주문 내역</h2>
          {order.orderStatus === 'PICKED_UP' && (
            <div className={styles.row}>
              <span>수령 상태</span>
              <span>픽업 완료</span>
            </div>
          )}
          <div className={styles.row}>
            <span>매장명</span>
            <span>{order.storeName}</span>
          </div>
          <div className={styles.row}>
            <span>통통 스팟</span>
            <span>{order.spotName}</span>
          </div>

          <div className={styles.row}>
            <span>모집 방식</span>
            <span>{trackLabels[order.track]}</span>
          </div>

          <div className={styles.row}>
            <span>모집 현황</span>
            <span>
              {order.currentParticipants}/{order.maxParticipants}명
            </span>
          </div>
          <div className={styles.row}>
            <span>주문 메뉴</span>
            <ul>
              {order.items.map((item, index) => (
                <li key={index}>
                  {item.name}
                  {!item.shared && ` · ${item.quantity}개`}
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.row}>
            <span>결제 금액</span>
            <span>{order.totalAmount.toLocaleString('ko-KR')}원</span>
          </div>

          <div className={styles.row}>
            <span>결제 방식</span>
            <span>{paymentMethodLabels[order.paymentMethod]}</span>
          </div>
          {(isCanceled || order.cancelable) && (
            <button
              type="button"
              className={styles.cancel}
              disabled={isCanceled || cancellation.isPending}
              aria-haspopup="dialog"
              onClick={() => cancelDialog.current?.showModal()}
            >
              {isCanceled
                ? '취소된 주문'
                : cancellation.isPending
                  ? '취소 처리 중…'
                  : '취소하기'}
            </button>
          )}
        </section>
      </div>
      {!isCanceled && order.cancelable && (
        <dialog
          key={order.orderId}
          ref={cancelDialog}
          className={styles.cancelDialog}
          aria-labelledby="cancel-order-title"
          aria-describedby="cancel-order-description"
        >
          <button
            type="button"
            className={styles.closeDialog}
            aria-label="닫기"
            onClick={() => cancelDialog.current?.close()}
          >
            <img src={closeIcon} width="24" height="24" alt="" />
          </button>
          <img src={cancelCat} width="103" height="103" alt="" />
          <h2 id="cancel-order-title">정말 취소하시겠어요?</h2>
          <p id="cancel-order-description">
            취소 후에는 모집방의 남은 자리에 따라
            <br />
            다시 참여하기 어려울 수 있어요.
          </p>
          <div className={styles.dialogActions}>
            <button type="button" onClick={() => cancelDialog.current?.close()}>
              주문 유지하기
            </button>
            <PrimaryButton
              disabled={cancellation.isPending}
              onClick={() => {
                cancelDialog.current?.close()
                if (!client.isMutating({ mutationKey: cancelKey })) {
                  cancellation.mutate(order.orderId)
                }
              }}
            >
              주문 취소하기
            </PrimaryButton>
          </div>
        </dialog>
      )}
    </main>
  )
}
