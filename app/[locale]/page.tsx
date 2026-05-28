'use client'

import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'
import { CitySelect, DEFAULT_CITY } from '@/components/city-select'
import { WeatherCard } from '@/components/weather-card'
import { updateTargetCity } from '@/services/user'
import { getWeather } from '@/services/weather'
import { useHandleError } from '@/hooks/useHandleError'
import { useUserState } from '@/state/useUserState'
import { useWeatherState } from '@/state/useWeatherState'

export default function Home() {
  const t = useTranslations('HomePage')
  const tw = useTranslations('Weather')
  const handleError = useHandleError()
  const user = useUserState((state) => state.user)
  const setUser = useUserState((state) => state.setUser)
  const weather = useWeatherState((state) => state.weather)
  const setWeather = useWeatherState((state) => state.setWeather)
  const clearWeather = useWeatherState((state) => state.clearWeather)
  const [city, setCity] = useState(user?.targetCity ?? DEFAULT_CITY)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      clearWeather()
      try {
        const [weatherData, updatedUser] = await Promise.all([
          getWeather(city),
          updateTargetCity(city),
        ])
        setWeather(weatherData)
        setUser(updatedUser)
      } catch (err) {
        handleError(err)
      } finally {
        setLoading(false)
      }
    }
    void load()
  }, [city, handleError, setUser, setWeather, clearWeather])

  return (
    <div className={outerClass}>
      <main className={mainClass}>
        <div className={innerClass}>
          <h1 className={headingClass}>{t('title')}</h1>
          <p className={descClass}>{t('description')}</p>
          <div className="w-64">
            <CitySelect
              value={city}
              onChange={setCity}
            />
          </div>
          {loading && <p className={loadingClass}>{tw('loading')}</p>}
          {!loading && weather && <WeatherCard weather={weather} />}
        </div>
      </main>
    </div>
  )
}

const outerClass = `
  flex flex-1 flex-col items-center justify-center
  bg-zinc-50 dark:bg-black
`

const mainClass = `
  flex w-full max-w-3xl flex-1 flex-col
  items-center justify-center bg-white
  px-16 py-32 dark:bg-black
`

const innerClass = `
  flex flex-col items-center gap-6 text-center
`

const headingClass = `
  max-w-xs text-3xl leading-10 font-semibold
  tracking-tight text-black dark:text-zinc-50
`

const descClass = `
  max-w-md text-lg leading-8
  text-zinc-600 dark:text-zinc-400
`

const loadingClass = `
  text-sm text-zinc-400 dark:text-zinc-500
`
