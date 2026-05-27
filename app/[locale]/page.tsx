import { getTranslations } from 'next-intl/server'
import Image from 'next/image'

export default async function Home() {
  const t = await getTranslations('HomePage')

  return (
    <div className={outerClass}>
      <main className={mainClass}>
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className={innerClass}>
          <h1 className={headingClass}>{t('title')}</h1>
          <p className={descClass}>{t('description')}</p>
        </div>
      </main>
    </div>
  )
}

const outerClass = `
  flex flex-1 flex-col items-center justify-center
  bg-zinc-50 font-sans dark:bg-black
`

const mainClass = `
  flex w-full max-w-3xl flex-1 flex-col
  items-center justify-between bg-white
  px-16 py-32 sm:items-start dark:bg-black
`

const innerClass = `
  flex flex-col items-center gap-6
  text-center sm:items-start sm:text-left
`

const headingClass = `
  max-w-xs text-3xl leading-10 font-semibold
  tracking-tight text-black dark:text-zinc-50
`

const descClass = `
  max-w-md text-lg leading-8
  text-zinc-600 dark:text-zinc-400
`
