import { SocketEvent } from '@/models/socket'
import type { ConnectedMessage } from '@/models/socket'

export const createSocketConnection = (): Promise<{
  socket: WebSocket
  connectionId: string
}> => {
  return new Promise((resolve, reject) => {
    const token = localStorage.getItem('accessToken')
    if (!token) {
      reject(new Error('No access token'))
      return
    }

    // eslint-disable-next-line max-len
    const url = `${process.env.NEXT_PUBLIC_SOCKET_URL}?token=${encodeURIComponent(token)}`
    const socket = new WebSocket(url)

    const onMessage = (event: MessageEvent) => {
      const data = JSON.parse(event.data) as ConnectedMessage
      if (data.event === SocketEvent.Connected) {
        socket.removeEventListener('message', onMessage)
        resolve({ socket, connectionId: data.connectionId })
      }
    }

    socket.addEventListener('message', onMessage)

    socket.onerror = () => {
      reject(new Error('WebSocket connection failed'))
    }

    socket.onclose = (e) => {
      reject(new Error(`Connection closed before handshake (code ${e.code})`))
    }
  })
}
