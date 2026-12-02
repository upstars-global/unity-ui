import dayjs, { type Dayjs } from 'dayjs'
import duration from 'dayjs/plugin/duration'
import utc from 'dayjs/plugin/utc'
import {
  computed,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
  type Ref,
} from 'vue'
import { formatTimerText, TIMER_DAY_MS } from '../helpers/formatTimerText'
import type { TimerPhase, UiTimerConfig } from '../components/timer/types'

dayjs.extend(duration)
dayjs.extend(utc)

type UseTimerOptions = {
  config: Ref<UiTimerConfig>
}

type ResolvedPhase = {
  label: string
  phase: TimerPhase
  target: Dayjs | null
}

export function useTimer(options: UseTimerOptions) {
  const currentTime = ref(dayjs.utc())
  let timeoutId: ReturnType<typeof setTimeout> | null = null
  let isMounted = false

  const timeline = computed(() => {
    const startAt = options.config.value.startAt?.value?.utc()
    const finishAt = options.config.value.finishAt.value.utc()

    return {
      startAt: startAt?.isValid() ? startAt : null,
      finishAt: finishAt.isValid() ? finishAt : null,
    }
  })

  const currentPhase = computed<ResolvedPhase>(() => {
    const { startAt, finishAt } = timeline.value
    const now = currentTime.value
    const isOver = !finishAt || now.isSame(finishAt) || now.isAfter(finishAt)
    const isBeforeStart = Boolean(startAt && now.isBefore(startAt))

    if (isOver) {
      return {
        label: options.config.value.expired.label,
        phase: 'over',
        target: null,
      }
    }

    if (isBeforeStart && startAt) {
      return {
        label: options.config.value.startAt?.label ?? '',
        phase: 'start',
        target: startAt,
      }
    }

    return {
      label: options.config.value.finishAt.label,
      phase: 'finish',
      target: finishAt,
    }
  })

  const remainingMs = computed(() => {
    const target = currentPhase.value.target

    if (!target) {
      return 0
    }

    return Math.max(0, target.diff(currentTime.value, 'millisecond'))
  })

  const remainingDuration = computed(() => dayjs.duration(remainingMs.value))
  const resolvedState = computed<TimerPhase>(() => currentPhase.value.phase)
  const isExpired = computed(() => resolvedState.value === 'over')
  // For the `over` phase the label is `expired.label`: there is no countdown value to show.
  const leadingLabel = computed(() => currentPhase.value.label)

  const timerText = computed(() => {
    if (isExpired.value) {
      return ''
    }

    return formatTimerText(remainingDuration.value)
  })

  function syncRemainingTime() {
    currentTime.value = dayjs.utc()
  }

  /**
   * Every second while a day or less is left (the text shows seconds).
   * Above a day the text has no seconds, so wake up only when the minute changes
   * or when the remaining time drops to one day (the format switches).
   */
  function getNextTickDelay() {
    const remaining = remainingMs.value

    if (remaining <= TIMER_DAY_MS) {
      return 1000
    }

    return Math.min(remaining - TIMER_DAY_MS, remaining % 60_000) + 1
  }

  function stopTicker() {
    if (timeoutId !== null) {
      clearTimeout(timeoutId)
      timeoutId = null
    }
  }

  function tick() {
    stopTicker()
    syncRemainingTime()

    // Nothing left to count down: the config watcher restarts the ticker if it changes.
    if (isExpired.value) {
      return
    }

    timeoutId = setTimeout(tick, getNextTickDelay())
  }

  watch(() => options.config.value, () => {
    syncRemainingTime()

    if (isMounted) {
      tick()
    }
  }, { immediate: true, deep: true })

  onMounted(() => {
    isMounted = true
    tick()
  })

  onBeforeUnmount(() => {
    stopTicker()
  })

  return {
    isExpired,
    leadingLabel,
    resolvedState,
    timerText,
  }
}
