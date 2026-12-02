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
  const minutes = formatTwoDigits(durationValue.minutes())

  if (isLongTimer(durationValue)) {
    const days = Math.floor(durationValue.asDays())
    const hours = formatTwoDigits(durationValue.hours())

    return `${days}d ${hours}h:${minutes}m`
  }

  // Up to 24h inclusive the hours are the total hours (exactly one day is `24h`, not `0h`).
  const hours = formatTwoDigits(Math.floor(durationValue.asHours()))
  const seconds = formatTwoDigits(durationValue.seconds())

  return `${hours}h:${minutes}m:${seconds}s`
}
