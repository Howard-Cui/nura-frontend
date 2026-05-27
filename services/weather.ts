import { getAuthHeader, handleResponse } from './base'
import type { WeatherResponse } from '@/models/weather'

export const getWeather = async (city: string): Promise<WeatherResponse> => {
  const params = new URLSearchParams({ city })
  const base = process.env.NEXT_PUBLIC_API_URL
  const request = () =>
    fetch(`${base}/weather?${params}`, {
      headers: getAuthHeader(),
    })
  return handleResponse<WeatherResponse>(await request(), request)
}
