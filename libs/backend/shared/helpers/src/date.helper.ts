import { tz, TZDate } from '@date-fns/tz'
import { parse } from 'date-fns/parse'

function nowZoned(timezone: string) {
  return new TZDate(Date.now(), timezone)
}

type ParseZonedOptions = {
  timezone: string
}

function parseZoned(dateStr: string, formatStr: string, options: ParseZonedOptions) {
  return parse(dateStr, formatStr, new TZDate(), {
    in: tz(options.timezone),
  })
}

export const dateHelper = {
  nowZoned,
  parseZoned,
}
