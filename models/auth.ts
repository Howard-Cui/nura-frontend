export type User = {
  id: string
  username: string
  createdAt: string
  targetCity?: string
}

export type AuthResponse = {
  accessToken: string
  refreshToken: string
  user: User
}

export type AuthCredentials = {
  username: string
  password: string
}
