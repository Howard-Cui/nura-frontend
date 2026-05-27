import { notFound } from 'next/navigation'

export class AppError extends Error {
  readonly status: number
  readonly display: boolean
  readonly needLogout: boolean

  constructor(
    message: string,
    status: number,
    display = false,
    needLogout = false
  ) {
    super(message)
    this.name = 'AppError'
    this.status = status
    this.display = display
    this.needLogout = needLogout
  }
}

const SESSION_EXPIRED_ERROR = new AppError('session_expired', 401, false, true)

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

const refreshAccessToken = async (): Promise<void> => {
  const refreshToken = localStorage.getItem('refreshToken')
  if (!refreshToken) throw SESSION_EXPIRED_ERROR

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/users/me/refresh-token`,
    {
      method: 'POST',
      headers: getAuthHeader(),
      body: JSON.stringify({ refreshToken }),
    }
  )

  if (!response.ok) throw SESSION_EXPIRED_ERROR

  const data = await response.json()
  localStorage.setItem('accessToken', data.accessToken)
  localStorage.setItem('refreshToken', data.refreshToken)
}

export const handleResponse = async <T>(
  response: Response,
  retry?: () => Promise<Response>
): Promise<T> => {
  const text = await response.text()
  const data = JSON.parse(text)

  if (!response.ok) {
    if (response.status === 401 && retry) {
      await refreshAccessToken()
      return handleResponse<T>(await retry())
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
