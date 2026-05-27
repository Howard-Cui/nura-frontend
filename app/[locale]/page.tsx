'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { CitySelect, DEFAULT_CITY } from '@/components/city-select'

export default function Home() {
  const t = useTranslations('HomePage')
  const [city, setCity] = useState(DEFAULT_CITY)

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
