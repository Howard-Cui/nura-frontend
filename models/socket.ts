import type { WeatherResponse } from '@/models/weather'

export enum SocketEvent {
  Connected = 'connected',
  Heartbeat = 'heartbeat',
  PushMessage = 'pushMessage',
  WeatherUpdate = 'weatherUpdate',
}

export type SocketStatus = 'idle' | 'connecting' | 'connected' | 'error'

export type ConnectedMessage = {
  event: SocketEvent.Connected
  connectionId: string
}

export type HeartbeatMessage = {
  event: SocketEvent.Heartbeat
}

export type WeatherUpdateMessage = {
  event: SocketEvent.WeatherUpdate
  data: WeatherResponse
}

export type PushMessageMessage = {
  event: SocketEvent.PushMessage
  data: {
    city: string
    message: string
  }
}

export type SocketMessage =
  | ConnectedMessage
  | HeartbeatMessage
  | PushMessageMessage
  | WeatherUpdateMessage
