import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import { ref } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { UiTimerConfig } from '../../src/components/timer/types'

vi.mock('vue', async () => {
  const actual = await vi.importActual<typeof import('vue')>('vue')

  return {
    ...actual,
    onMounted: (callback: () => void) => callback(),
    onBeforeUnmount: () => undefined,
  }
})

import { useTimer } from '../../src/composables/useTimer'

dayjs.extend(utc)

const NOW = '2026-03-30T12:00:00Z'

function createTimerConfig(config: UiTimerConfig): UiTimerConfig {
  return config
}

describe('useTimer', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(NOW))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('uses start phase before startAt', () => {
    const config = ref(createTimerConfig({
      startAt: {
        label: 'Starts in:',
        value: dayjs.utc(NOW).add(1, 'hour'),
      },
      finishAt: {
        label: 'Finishes in:',
        value: dayjs.utc(NOW).add(5, 'hour'),
      },
      expired: {
        label: 'Event is over',
      },
    }))

    const timer = useTimer({ config })

    expect(timer.resolvedState.value).toBe('start')
    expect(timer.leadingLabel.value).toBe('Starts in:')
    expect(timer.timerText.value).toBe('01h:00m:00s')
  })

  it('uses finish phase after startAt', () => {
    const config = ref(createTimerConfig({
      startAt: {
        label: 'Starts in:',
        value: dayjs.utc(NOW).subtract(1, 'hour'),
      },
      finishAt: {
        label: 'Finishes in:',
        value: dayjs.utc(NOW).add(5, 'hour'),
      },
      expired: {
        label: 'Event is over',
      },
    }))

    const timer = useTimer({ config })

    expect(timer.resolvedState.value).toBe('finish')
    expect(timer.leadingLabel.value).toBe('Finishes in:')
    expect(timer.timerText.value).toBe('05h:00m:00s')
  })

  it('uses finish phase when startAt is omitted', () => {
    const config = ref(createTimerConfig({
      finishAt: {
        label: 'Finishes in:',
        value: dayjs.utc(NOW).add(90, 'minute'),
      },
      expired: {
        label: 'Event is over',
      },
    }))

    const timer = useTimer({ config })

    expect(timer.resolvedState.value).toBe('finish')
    expect(timer.leadingLabel.value).toBe('Finishes in:')
    expect(timer.timerText.value).toBe('01h:30m:00s')
  })

  it('uses finish phase when startAt is invalid', () => {
    const config = ref(createTimerConfig({
      startAt: {
        label: 'Starts in:',
        value: dayjs.utc('invalid'),
      },
      finishAt: {
        label: 'Finishes in:',
        value: dayjs.utc(NOW).add(30, 'minute'),
      },
      expired: {
        label: 'Event is over',
      },
    }))

    const timer = useTimer({ config })

    expect(timer.resolvedState.value).toBe('finish')
    expect(timer.leadingLabel.value).toBe('Finishes in:')
    expect(timer.timerText.value).toBe('00h:30m:00s')
  })

  it('uses expired label after finishAt', () => {
    const config = ref(createTimerConfig({
      finishAt: {
        label: 'Finishes in:',
        value: dayjs.utc(NOW).subtract(1, 'minute'),
      },
      expired: {
        label: 'Event is over',
      },
    }))

    const timer = useTimer({ config })

    expect(timer.resolvedState.value).toBe('over')
    expect(timer.leadingLabel.value).toBe('Event is over')
    expect(timer.timerText.value).toBe('')
    expect(timer.isExpired.value).toBe(true)
  })

  it('updates phase as time moves from finish to over', () => {
    const config = ref(createTimerConfig({
      finishAt: {
        label: 'Finishes in:',
        value: dayjs.utc(NOW).add(3, 'second'),
      },
      expired: {
        label: 'Event is over',
      },
    }))

    const timer = useTimer({ config })

    expect(timer.resolvedState.value).toBe('finish')
    expect(timer.timerText.value).toBe('00h:00m:03s')

    vi.advanceTimersByTime(1000)

    expect(timer.resolvedState.value).toBe('finish')
    expect(timer.leadingLabel.value).toBe('Finishes in:')
    expect(timer.timerText.value).toBe('00h:00m:02s')

    vi.advanceTimersByTime(3000)

    expect(timer.resolvedState.value).toBe('over')
    expect(timer.leadingLabel.value).toBe('Event is over')
    expect(timer.timerText.value).toBe('')
  })

  it('shows days, hours and minutes without seconds when more than a day is left', () => {
    const config = ref(createTimerConfig({
      finishAt: {
        label: 'Finishes in:',
        value: dayjs.utc(NOW).add(2, 'day').add(12, 'hour').add(34, 'minute').add(56, 'second'),
      },
      expired: {
        label: 'Event is over',
      },
    }))

    const timer = useTimer({ config })

    expect(timer.timerText.value).toBe('2d 12h:34m')
  })

  it('updates a long timer once per minute and switches to seconds at one day', () => {
    const config = ref(createTimerConfig({
      finishAt: {
        label: 'Finishes in:',
        value: dayjs.utc(NOW).add(1, 'day').add(2, 'minute'),
      },
      expired: {
        label: 'Event is over',
      },
    }))

    const timer = useTimer({ config })

    expect(timer.timerText.value).toBe('1d 00h:02m')

    vi.advanceTimersByTime(30_000)
    expect(timer.timerText.value).toBe('1d 00h:01m')

    vi.advanceTimersByTime(30_000)
    expect(timer.timerText.value).toBe('1d 00h:01m')

    // Ticks fire 1ms after a boundary, so the format switches right after the 24h mark.
    vi.advanceTimersByTime(60_001)
    expect(timer.timerText.value).toBe('23h:59m:59s')

    vi.advanceTimersByTime(1000)
    expect(timer.timerText.value).toBe('23h:59m:58s')
  })
})
