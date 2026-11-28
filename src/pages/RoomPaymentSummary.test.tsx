import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import { RoomPaymentSummary } from './RoomPaymentSummary'
import { selectRoomMenu } from './roomMenuSelection'

const store = {
  id: 1,
  name: '떡찜',
  image: '',
  deliveryFeeTotal: 2000,
  menus: [],
}
const menu = selectRoomMenu(store, {
  id: 1,
  name: '갈낙찜닭',
  price: 34800,
  portionable: true,
})
const drink = {
  ...selectRoomMenu(store, { id: 2, name: '콜라', price: 1000 }),
  quantity: 2,
}

it.each([
  { shared: true, individualMenus: [], total: '9,700원' },
  { shared: true, individualMenus: [drink], total: '11,700원' },
  { shared: false, individualMenus: [], total: '35,300원' },
])(
  '모집방 생성 금액에 나눠통일 때만 1인 수수료를 반영한다 ($total)',
  ({ shared, individualMenus, total }) => {
    const html = renderToStaticMarkup(
      <RoomPaymentSummary
        menus={[menu]}
        people={4}
        shared={shared}
        individualMenus={individualMenus}
      />,
    )
    expect(html.includes('<dt>소분 수수료</dt><dd>500원</dd>')).toBe(shared)
    expect(html).toContain('<dt>배달비</dt><dd>500원</dd>')
    if (shared) {
      expect(html).toContain('<dt>갈낙찜닭</dt><dd>8,700원</dd>')
      expect(html.includes('개별 주문 메뉴')).toBe(individualMenus.length > 0)
    }
    expect(html).toContain(`<dt>결제 금액</dt><dd>${total}</dd>`)
  },
)

it('배달비 조회 전에도 공유 메뉴 분담금만 표시하고 결제 합계는 보류한다', () => {
  const html = renderToStaticMarkup(
    <RoomPaymentSummary
      menus={[{ ...menu, deliveryFeeTotal: undefined }]}
      people={4}
      shared
      individualMenus={[]}
    />,
  )
  expect(html).toContain('<dt>갈낙찜닭</dt><dd>8,700원</dd>')
  expect(html).toContain('배달비 확인 전')
  expect(html).toContain('정산 금액 확인 후 안내')
})

it.each([false, true])(
  '설정한 모집 인원을 결제 기준으로 표시한다 (shared=%s)',
  (shared) => {
    for (const people of [2, 3, 4, 5, 6]) {
      const html = renderToStaticMarkup(
        <RoomPaymentSummary
          menus={[menu]}
          people={people}
          shared={shared}
          individualMenus={[]}
        />,
      )
      expect(html).toContain(`${people}명이 모였을 때 기준이에요`)
    }
  },
)
