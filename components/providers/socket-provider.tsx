'use client'

import { useCallback, useEffect, useRef } from 'react'
import { toast } from 'sonner'
import { useUserState } from '@/state/useUserState'
import { useWeatherState } from '@/state/useWeatherState'
import { createSocketConnection } from '@/services/socket'
import { SocketEvent } from '@/models/socket'
import type { SocketMessage } from '@/models/socket'

const HEARTBEAT_INTERVAL_MS = 4 * 60 * 1000
const NORMAL_CLOSURE_CODE = 1000
const RECONNECT_BASE_MS = 1000
const RECONNECT_MAX_MS = 30000

export const SocketProvider = () => {
  const user = useUserState((state) => state.user)
  const setWeather = useWeatherState((state) => state.setWeather)
  const socketRef = useRef<WebSocket | null>(null)
  const heartbeatRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const reconnectTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const reconnectDelayRef = useRef(RECONNECT_BASE_MS)

  const teardown = useCallback(() => {
    if (reconnectTimeoutRef.current !== null) {
      clearTimeout(reconnectTimeoutRef.current)
      reconnectTimeoutRef.current = null
    }
    if (heartbeatRef.current !== null) {
      clearInterval(heartbeatRef.current)
      heartbeatRef.current = null
    }
    if (socketRef.current) {
      socketRef.current.onclose = null
      socketRef.current.close(NORMAL_CLOSURE_CODE)
      socketRef.current = null
    }
  }, [])

  useEffect(() => {
    if (!user) {
      teardown()
      return
    }

    let cancelled = false

    const connect = async () => {
      try {
        const { socket } = await createSocketConnection()

        if (cancelled) {
          socket.close(NORMAL_CLOSURE_CODE)
          return
        }

        socketRef.current = socket
        reconnectDelayRef.current = RECONNECT_BASE_MS

        socket.onmessage = (e) => {
          const msg = JSON.parse(e.data) as SocketMessage
          switch (msg.event) {
            case SocketEvent.WeatherUpdate:
              setWeather(msg.data)
              break
            case SocketEvent.PushMessage:
              toast(msg.data.city, {
                description: msg.data.message,
                classNames: {
                  description:
                    '!text-zinc-600 dark:!text-zinc-400 !font-medium',
                },
              })
              break
          }
        }

        heartbeatRef.current = setInterval(() => {
          if (socket.readyState === WebSocket.OPEN) {
            socket.send(JSON.stringify({ event: SocketEvent.Heartbeat }))
          }
        }, HEARTBEAT_INTERVAL_MS)

        socket.onclose = (e) => {
          if (cancelled) return
          clearInterval(heartbeatRef.current!)
          heartbeatRef.current = null
          socketRef.current = null

          if (e.code === NORMAL_CLOSURE_CODE) return

          reconnectTimeoutRef.current = setTimeout(() => {
            if (!cancelled) connect()
          }, reconnectDelayRef.current)

          reconnectDelayRef.current = Math.min(
            reconnectDelayRef.current * 2,
            RECONNECT_MAX_MS
          )
        }
      } catch {
        if (cancelled) return

        reconnectTimeoutRef.current = setTimeout(() => {
          if (!cancelled) connect()
        }, reconnectDelayRef.current)

        reconnectDelayRef.current = Math.min(
          reconnectDelayRef.current * 2,
          RECONNECT_MAX_MS
        )
      }
    }

    connect()

    return () => {
      cancelled = true
      teardown()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id, teardown])

  return null
}
