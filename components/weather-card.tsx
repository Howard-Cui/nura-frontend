'use client'

import { Droplets, Moon, Sun, Thermometer, Wind } from 'lucide-react'
import { useTranslations } from 'next-intl'
import type { WeatherCodeKey, WeatherResponse } from '@/models/weather'

type Props = {
  weather: WeatherResponse
}

export const WeatherCard = ({ weather }: Props) => {
  const t = useTranslations('Weather')

  const codeLabels: Record<WeatherCodeKey, string> = {
    clearSky: t('codes.clearSky'),
    mainlyClear: t('codes.mainlyClear'),
    partlyCloudy: t('codes.partlyCloudy'),
    overcast: t('codes.overcast'),
    fog: t('codes.fog'),
    icyFog: t('codes.icyFog'),
    lightDrizzle: t('codes.lightDrizzle'),
    moderateDrizzle: t('codes.moderateDrizzle'),
    denseDrizzle: t('codes.denseDrizzle'),
    slightRain: t('codes.slightRain'),
    moderateRain: t('codes.moderateRain'),
    heavyRain: t('codes.heavyRain'),
    slightSnow: t('codes.slightSnow'),
    moderateSnow: t('codes.moderateSnow'),
    heavySnow: t('codes.heavySnow'),
    slightShowers: t('codes.slightShowers'),
    moderateShowers: t('codes.moderateShowers'),
    violentShowers: t('codes.violentShowers'),
    thunderstorm: t('codes.thunderstorm'),
    thunderstormWithHail: t('codes.thunderstormWithHail'),
    thunderstormWithHeavyHail: t('codes.thunderstormWithHeavyHail'),
    unknown: t('codes.unknown'),
  }

  return (
    <div className={cardClass}>
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-0.5">
          <span className={tempClass}>
            {Math.round(weather.temperature)}
            {t('units.temperature')}
          </span>
          <span className={conditionClass}>
            {codeLabels[weather.condition]}
          </span>
        </div>
        {weather.isDay ? (
          <Sun className={sunClass} />
        ) : (
          <Moon className={moonClass} />
        )}
      </div>

      <div className={feelsLikeClass}>
        <Thermometer className="size-4" />
        {t('feelsLike')} {Math.round(weather.apparentTemperature)}
        {t('units.temperature')}
      </div>

      <div className={statsRowClass}>
        <div className={statClass}>
          <Wind className="size-4" />
          {Math.round(weather.windSpeed)} {t('units.windSpeed')}
        </div>
        <div className={statClass}>
          <Droplets className="size-4" />
          {weather.precipitation} {t('units.precipitation')}
        </div>
      </div>
    </div>
  )
}

const cardClass = `
  flex w-64 flex-col gap-4 rounded-xl
  border border-zinc-200 bg-white p-5 shadow-sm
  dark:border-zinc-800 dark:bg-zinc-900
`

const tempClass = `
  text-5xl font-bold tracking-tight
  text-zinc-900 dark:text-zinc-50
`

const conditionClass = `
  text-sm font-medium text-zinc-500
  dark:text-zinc-400
`

const sunClass = `size-8 text-yellow-400`

const moonClass = `size-8 text-blue-300`

const feelsLikeClass = `
  flex items-center gap-1.5 text-sm
  text-zinc-600 dark:text-zinc-400
`

const statsRowClass = `
  flex items-center justify-between
  border-t border-zinc-100 pt-3
  dark:border-zinc-800
`

const statClass = `
  flex items-center gap-1.5 text-sm
  text-zinc-600 dark:text-zinc-400
`
