'use client'

import { useCallback, useMemo, useState } from 'react'
import { useTranslations } from 'next-intl'
import { ChevronsUpDown } from 'lucide-react'
import { australianCities } from '@/utils/australian-cities'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/shadcn/command'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/shadcn/popover'

export const DEFAULT_CITY = 'Melbourne'

const RESULTS_LIMIT = 50

const cities = [...new Set(australianCities)].sort()

type Props = {
  value: string
  onChange: (city: string) => void
}

export const CitySelect = ({ value, onChange }: Props) => {
  const t = useTranslations('CitySelect')
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    if (!search) return cities.slice(0, RESULTS_LIMIT)
    const lower = search.toLowerCase()
    return cities
      .filter((city) => city.toLowerCase().includes(lower))
      .slice(0, RESULTS_LIMIT)
  }, [search])

  const handleOpenChange = useCallback((v: boolean) => {
    setOpen(v)
    if (!v) setSearch('')
  }, [])

  const handleSelect = useCallback(
    (city: string) => {
      onChange(city)
      setOpen(false)
      setSearch('')
    },
    [onChange]
  )

  return (
    <Popover
      open={open}
      onOpenChange={handleOpenChange}
    >
      <PopoverTrigger className={triggerClass}>
        <span className="truncate">{value}</span>
        <ChevronsUpDown className={chevronClass} />
      </PopoverTrigger>
      <PopoverContent className="w-64 p-0">
        <Command shouldFilter={false}>
          <CommandInput
            placeholder={t('placeholder')}
            value={search}
            onValueChange={setSearch}
          />
          <CommandList>
            <CommandEmpty>{t('noResults')}</CommandEmpty>
            <CommandGroup>
              {filtered.map((city) => (
                <CommandItem
                  key={city}
                  value={city}
                  onSelect={handleSelect}
                  data-checked={city === value ? 'true' : undefined}
                >
                  {city}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

const triggerClass = `
  flex h-9 w-full items-center justify-between
  rounded-md border border-input bg-transparent
  px-3 py-2 text-sm shadow-sm
  focus:outline-none focus:ring-1 focus:ring-ring
  disabled:cursor-not-allowed disabled:opacity-50
`

const chevronClass = `ml-auto size-4 shrink-0 opacity-50`
