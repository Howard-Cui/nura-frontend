import { create } from 'zustand'
import type { WeatherResponse } from '@/models/weather'

type WeatherState = {
  weather: WeatherResponse | null
  setWeather: (weather: WeatherResponse) => void
  clearWeather: () => void
}

export const useWeatherState = create<WeatherState>()((set) => ({
  weather: null,
  setWeather: (weather) => set({ weather }),
  clearWeather: () => set({ weather: null }),
}))
