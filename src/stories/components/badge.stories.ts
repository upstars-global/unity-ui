import type { Meta, StoryObj } from '@storybook/vue3-vite'
import type { UiThemeIconName } from '../../themes/registry'
import UiBadge from '../../components/badge/UiBadge.vue'
import {
  BADGE_DEFAULT_STATE,
  BADGE_DEFAULT_TYPE,
  BADGE_STATES,
  BADGE_STATUS_TYPES,
  BADGE_TYPES,
  type BadgeState,
  type BadgeType,
} from '../../components/badge/types'

const ICON_OPTIONS = [undefined, 'line_loader', 'line_plus', 'line_close'] as const

type BadgeStoryArgs = {
  label: string
  type: BadgeType
  state: BadgeState
  leadingIcon?: UiThemeIconName
  trailingIcon?: UiThemeIconName
}

const meta = {
  title: 'Components/Badge',
  component: UiBadge,
  tags: ['autodocs'],
  args: {
    label: 'Badge',
    type: BADGE_DEFAULT_TYPE,
    state: BADGE_DEFAULT_STATE,
    leadingIcon: 'line_loader',
    trailingIcon: 'line_loader',
  },
  argTypes: {
    label: { control: 'text' },
    type: { control: 'select', options: BADGE_TYPES },
    state: {
      control: 'select',
      options: BADGE_STATES,
      description: 'Used only with type primary / secondary.',
    },
    leadingIcon: { control: 'select', options: ICON_OPTIONS },
    trailingIcon: { control: 'select', options: ICON_OPTIONS },
  },
} satisfies Meta<BadgeStoryArgs>

export default meta
type Story = StoryObj<typeof meta>

type BackgroundSection = {
  name: string
  class?: string
  style?: string
}

type BadgeCombination = {
  type: BadgeType
  state?: BadgeState
}

const BACKGROUND_SECTIONS: BackgroundSection[] = [
  { name: 'Deep', class: 'bg-page-deep' },
  { name: 'Surface-alt', class: 'bg-page-surface-alt' },
  { name: 'Surface', class: 'bg-page-surface' },
  { name: 'Secondary-300', class: 'bg-secondary-300' },
  { name: 'Gradient', style: 'background: linear-gradient(90deg, var(--gradient-gr-2-color-1) 0%, var(--gradient-gr-2-color-2) 100%)' },
]

// Every type, and every state for the types that are colored by state.
const COMBINATIONS: BadgeCombination[] = BADGE_TYPES.flatMap((type): BadgeCombination[] => {
  return (BADGE_STATUS_TYPES as readonly BadgeType[]).includes(type)
    ? BADGE_STATES.map((state) => ({ type, state }))
    : [{ type }]
})

export const OnBackgrounds: Story = {
  parameters: {
    layout: 'fullscreen',
    controls: { exclude: ['type', 'state'] },
  },
  render: (args) => ({
    components: { UiBadge },
    setup() {
      return {
        args,
        sections: BACKGROUND_SECTIONS,
        combinations: COMBINATIONS,
      }
    },
    template: `
      <div class="flex">
        <section
          v-for="section in sections"
          :key="section.name"
          class="flex gap-24 p-32"
          :class="section.class"
          :style="section.style"
        >
          <!-- without icons -->
          <div class="flex flex-col items-start gap-12">
            <UiBadge
              v-for="(combination, index) in combinations"
              :key="index"
              :type="combination.type"
              :state="combination.state"
              :label="args.label"
            />
          </div>

          <!-- one icon -->
          <div class="flex flex-col items-start gap-12">
            <UiBadge
              v-for="(combination, index) in combinations"
              :key="index"
              :type="combination.type"
              :state="combination.state"
              :label="args.label"
              :leading-icon="args.leadingIcon"
            />
          </div>

          <!-- two icons -->
          <div class="flex flex-col items-start gap-12">
            <UiBadge
              v-for="(combination, index) in combinations"
              :key="index"
              :type="combination.type"
              :state="combination.state"
              :label="args.label"
              :leading-icon="args.leadingIcon"
              :trailing-icon="args.trailingIcon"
            />
          </div>
        </section>
      </div>
    `,
  }),
}
