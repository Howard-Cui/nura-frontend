import { getDefaultHeaders, handleResponse } from './base'
import type { AuthCredentials, AuthResponse } from '@/models/auth'

const BASE = `${process.env.NEXT_PUBLIC_API_URL}/users`

const storeTokens = (accessToken: string, refreshToken: string) => {
  localStorage.setItem('accessToken', accessToken)
  localStorage.setItem('refreshToken', refreshToken)
}

export const signUp = async (
  credentials: AuthCredentials
): Promise<AuthResponse> => {
  const response = await fetch(`${BASE}/sign-up`, {
    method: 'POST',
    headers: getDefaultHeaders(),
    body: JSON.stringify(credentials),
  })
  const data = await handleResponse<AuthResponse>(response)
  storeTokens(data.accessToken, data.refreshToken)
  return data
}

export const login = async (
  credentials: AuthCredentials
): Promise<AuthResponse> => {
  const response = await fetch(`${BASE}/login`, {
    method: 'POST',
    headers: getDefaultHeaders(),
    body: JSON.stringify(credentials),
  })
  const data = await handleResponse<AuthResponse>(response)
  storeTokens(data.accessToken, data.refreshToken)
  return data
}
