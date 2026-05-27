import type { User } from '@/models/user'

export type { User }

export type AuthResponse = {
  accessToken: string
  refreshToken: string
  user: User
}

export type AuthCredentials = {
  username: string
  password: string
}
