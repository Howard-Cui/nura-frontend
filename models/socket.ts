export enum SocketEvent {
  Connected = 'connected',
  Heartbeat = 'heartbeat',
}

export type SocketStatus = 'idle' | 'connecting' | 'connected' | 'error'

export type ConnectedMessage = {
  event: SocketEvent.Connected
  connectionId: string
}

export type HeartbeatMessage = {
  event: SocketEvent.Heartbeat
}

export type SocketMessage = ConnectedMessage | HeartbeatMessage
