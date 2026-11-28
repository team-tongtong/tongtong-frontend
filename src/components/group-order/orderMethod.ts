import type { RoomSummary } from '@/features/rooms/api'

export const orderMethodLabels = {
  '각자 담기': '아껴통',
  '내 몫 담기': '나눠통',
} as const

export const trackLabels = {
  INDIVIDUAL: orderMethodLabels['각자 담기'],
  PORTION: orderMethodLabels['내 몫 담기'],
} as const

export function formatGroupOrderTitle(
  {
    track,
    storeName,
    storeBrandName,
  }: Pick<RoomSummary, 'track' | 'storeName' | 'storeBrandName'>,
  menuName: string | null | undefined,
) {
  const brand = storeBrandName?.trim()
  const menu = menuName?.trim()
  return track === 'PORTION' && brand && menu ? `${brand} - ${menu}` : storeName
}
