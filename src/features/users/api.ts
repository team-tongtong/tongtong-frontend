import { queryOptions } from '@tanstack/react-query'
import { apiRequest } from '@/api/client'

interface UserProfile {
  nickname: string
  name: string
  email: string
}

export const currentUserQuery = queryOptions({
  queryKey: ['users', 'me'],
  queryFn: ({ signal }) =>
    apiRequest<UserProfile>('/api/v1/users/me', { signal }),
})
