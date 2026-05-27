import { getAuthHeader, handleResponse } from './base'
import type { User } from '@/models/user'

const BASE = `${process.env.NEXT_PUBLIC_API_URL}/users`

export const getMe = async (): Promise<User> => {
  const request = () => fetch(`${BASE}/me`, { headers: getAuthHeader() })
  return handleResponse<User>(await request(), request)
}

export const updateTargetCity = async (targetCity: string): Promise<User> => {
  const request = () =>
    fetch(`${BASE}/me/target-city`, {
      method: 'PATCH',
      headers: getAuthHeader(),
      body: JSON.stringify({ targetCity }),
    })
  return handleResponse<User>(await request(), request)
}
