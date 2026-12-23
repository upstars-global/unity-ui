import type { Dayjs } from 'dayjs'
import type {UiThemeIconName} from "../../themes/registry.ts";

export const TIMER_VARIANTS = ['standard', 'ghost', 'elevated'] as const
export const TIMER_PHASES = ['start', 'active', 'over'] as const

export type TimerVariant = (typeof TIMER_VARIANTS)[number]
export type TimerPhase = (typeof TIMER_PHASES)[number]
export type TimerUnit = 'd' | 'h' | 'm' | 's'

export interface UiTimerConfigValue {
  label: string
  value: Dayjs
}

export interface UiTimerExpiredConfig {
  label: string
}

export interface UiTimerConfig {
  startAt?: UiTimerConfigValue
  finishAt: UiTimerConfigValue
  expired: UiTimerExpiredConfig
}

export interface UiTimerProps {
  config: UiTimerConfig
  variant?: TimerVariant
  iconName?: UiThemeIconName
}
