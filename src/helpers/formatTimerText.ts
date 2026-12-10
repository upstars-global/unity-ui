import type duration from 'dayjs/plugin/duration'

export const TIMER_DAY_MS = 24 * 60 * 60 * 1000

function formatTwoDigits(value: number) {
  return value < 10 ? `0${value}` : String(value)
}

/** More than a day left: `2d 12h:34m` (no seconds). Otherwise: `12h:54m:32s` (no days). */
export function isLongTimer(durationValue: duration.Duration) {
  return durationValue.asMilliseconds() > TIMER_DAY_MS
}

export function formatTimerText(durationValue: duration.Duration) {
  // Do not use `duration.hours()/minutes()/days()`: dayjs splits the value into 30.4-day "months" first,
  // so for 30+ days the hours are shifted. Derive every unit from the total milliseconds instead.
  const totalMs = Math.max(0, durationValue.asMilliseconds())
  const totalSeconds = Math.floor(totalMs / 1000)
  const minutes = formatTwoDigits(Math.floor(totalSeconds / 60) % 60)

  if (isLongTimer(durationValue)) {
    const days = Math.floor(totalSeconds / 86_400)
    const hours = formatTwoDigits(Math.floor(totalSeconds / 3600) % 24)

    return `${days}d ${hours}:${minutes}`
  }

  // Up to 24h inclusive the hours are the total hours (exactly one day is `24h`, not `0h`).
  const hours = formatTwoDigits(Math.floor(totalSeconds / 3600))
  const seconds = formatTwoDigits(totalSeconds % 60)

  return `${hours}:${minutes}:${seconds}`
}
