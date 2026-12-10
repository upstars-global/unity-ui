import dayjs from 'dayjs'
import duration from 'dayjs/plugin/duration'
import { describe, expect, it } from 'vitest'
import { formatTimerText } from '../../src/helpers/formatTimerText'

dayjs.extend(duration)

describe('formatTimerText', () => {
  describe('more than 24 hours left', () => {
    it('shows days, hours and minutes without seconds', () => {
      expect(formatTimerText(dayjs.duration({ days: 2, hours: 12, minutes: 34, seconds: 56 }))).toBe('2d 12h:34m')
    })

    it('zero-pads hours and minutes', () => {
      expect(formatTimerText(dayjs.duration({ days: 1, hours: 2, minutes: 3, seconds: 4 }))).toBe('1d 02h:03m')
    })

    it('treats one day and one second as a long timer', () => {
      expect(formatTimerText(dayjs.duration({ days: 1, seconds: 1 }))).toBe('1d 00h:00m')
    })

    it('keeps counting total days beyond a month', () => {
      expect(formatTimerText(dayjs.duration({ days: 45, hours: 1 }))).toBe('45d 01h:00m')
    })
  })

  describe('24 hours or less left', () => {
    it('shows hours, minutes and seconds without days', () => {
      expect(formatTimerText(dayjs.duration({ hours: 12, minutes: 54, seconds: 32 }))).toBe('12h:54m:32s')
    })

    it('shows exactly one day as 24 hours', () => {
      expect(formatTimerText(dayjs.duration({ days: 1 }))).toBe('24h:00m:00s')
    })

    it('formats zero duration consistently', () => {
      expect(formatTimerText(dayjs.duration(0))).toBe('00h:00m:00s')
    })
  })
})
