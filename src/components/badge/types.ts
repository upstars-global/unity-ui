import type { UiThemeIconName } from '../../themes/registry'

/**
 * Mirrors the Figma properties:
 * - `badge` component: `type` = standart | elevated | personal | brand | accent
 * - `status` component: `type` = primary | secondary, `state` = info | pending | success | error
 */
export const BADGE_TYPES = [
  'standart',
  'elevated',
  'personal',
  'brand',
  'accent',
  'primary',
  'secondary',
] as const
export const BADGE_STATES = ['info', 'pending', 'success', 'error'] as const

export type BadgeType = (typeof BADGE_TYPES)[number]
export type BadgeState = (typeof BADGE_STATES)[number]

/** Types that are colored by `state`. */
export const BADGE_STATUS_TYPES = ['primary', 'secondary'] as const satisfies readonly BadgeType[]

export const BADGE_DEFAULT_TYPE: BadgeType = 'primary'
export const BADGE_DEFAULT_STATE: BadgeState = 'error'

export interface UiBadgeProps {
  label?: string
  type?: BadgeType
  /** Only used with `type` primary / secondary. */
  state?: BadgeState
  /** Icon name rendered before the label. */
  leadingIcon?: UiThemeIconName
  /** Icon name rendered after the label. */
  trailingIcon?: UiThemeIconName
}

export interface UiBadgeSlots {
  default?: () => unknown
}
