import { notFound } from 'next/navigation'

export class AppError extends Error {
  readonly status: number
  readonly display: boolean

  constructor(message: string, status: number, display = false) {
    super(message)
    this.name = 'AppError'
    this.status = status
    this.display = display
  }
}

const baseHeaders: HeadersInit = {
  Accept: 'application/json',
  'Content-Type': 'application/json',
}

export const getDefaultHeaders = (): HeadersInit => ({
  ...baseHeaders,
})

export const getAuthHeader = (): HeadersInit => {
  const token =
    typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null

  return {
    ...baseHeaders,
    Authorization: token ? `Bearer ${token}` : '',
  }
}

const refreshAccessToken = async (): Promise<boolean> => {
  const refreshToken = localStorage.getItem('refreshToken')
  if (!refreshToken) return false

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/users/me/refresh-token`,
      {
        method: 'POST',
        headers: getAuthHeader(),
        body: JSON.stringify({ refreshToken }),
      }
    )

    if (!response.ok) return false

    const data = await response.json()
    localStorage.setItem('accessToken', data.accessToken)
    localStorage.setItem('refreshToken', data.refreshToken)
    return true
  } catch {
    return false
  }
}

export const handleResponse = async <T>(
  response: Response,
  retry?: () => Promise<Response>
): Promise<T> => {
  const text = await response.text()
  const data = JSON.parse(text)

  if (!response.ok) {
    if (response.status === 401 && retry) {
      const refreshed = await refreshAccessToken()
      if (refreshed) {
        return handleResponse<T>(await retry())
      }
    }

    if (response.status === 404 && typeof window === 'undefined') {
      notFound()
    }

    throw new AppError(
      data.error ?? response.statusText,
      response.status,
      data.display ?? false
    )
  }

  return data as T
}
