export type WeatherCodeKey =
  | 'clearSky'
  | 'mainlyClear'
  | 'partlyCloudy'
  | 'overcast'
  | 'fog'
  | 'icyFog'
  | 'lightDrizzle'
  | 'moderateDrizzle'
  | 'denseDrizzle'
  | 'slightRain'
  | 'moderateRain'
  | 'heavyRain'
  | 'slightSnow'
  | 'moderateSnow'
  | 'heavySnow'
  | 'slightShowers'
  | 'moderateShowers'
  | 'violentShowers'
  | 'thunderstorm'
  | 'thunderstormWithHail'
  | 'thunderstormWithHeavyHail'
  | 'unknown'

export type WeatherResponse = {
  time: string
  temperature: number
  apparentTemperature: number
  condition: WeatherCodeKey
  windSpeed: number
  precipitation: number
  isDay: boolean
}
