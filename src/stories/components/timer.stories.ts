import type { Meta, StoryObj } from '@storybook/vue3-vite'
import dayjs, { type Dayjs } from 'dayjs'
import utc from 'dayjs/plugin/utc'
import { computed } from 'vue'
import UiIcon from '../../components/icon/UiIcon.vue'
import UiTimer from '../../components/timer/UiTimer.vue'
import type { TimerVariant } from '../../components/timer/types'

dayjs.extend(utc)

type TimerStoryArgs = {
  startLabel: string
  finishLabel: string
  expiredLabel: string
  enableStartAt: boolean
  startAt?: number
  finishAt: number
}

function createTimerValue(offsetMs: number) {
  return dayjs.utc().add(offsetMs, 'millisecond')
}

function toTimestamp(value: Dayjs) {
  return value.valueOf()
}

const meta = {
  title: 'Components/Timer',
  component: UiTimer,
  tags: ['autodocs'],
  args: {
    startLabel: 'Starts in:',
    finishLabel: 'Finishes in:',
    expiredLabel: 'Event is over',
    enableStartAt: true,
    startAt: toTimestamp(createTimerValue(6 * 60 * 60 * 1000)),
    finishAt: toTimestamp(createTimerValue((24 * 60 * 60 * 1000) + (23 * 60 * 60 * 1000))),
  },
  argTypes: {
    config: {
      control: false,
      table: { disable: true },
    },
    variant: {
      control: false,
      table: { disable: true },
    },
    startLabel: {
      control: 'text',
      description: 'Label shown while timer counts down to startAt.',
      table: { category: 'Labels' },
    },
    finishLabel: {
      control: 'text',
      description: 'Main label shown while timer counts down to finishAt.',
      table: { category: 'Labels' },
    },
    expiredLabel: {
      control: 'text',
      description: 'Text shown after finishAt has passed.',
      table: { category: 'Labels' },
    },
    enableStartAt: {
      control: 'boolean',
      description: 'Quickly enable or disable startAt to test cases without a start phase.',
      table: { category: 'Timeline' },
    },
    startAt: {
      control: 'date',
      description: 'Optional start date. Before this moment the timer uses the start label and yellow marker.',
      table: { category: 'Timeline' },
    },
    finishAt: {
      control: 'date',
      description: 'Required finish date. Until this moment the timer uses the finish label and green marker.',
      table: { category: 'Timeline' },
    },
  },
} satisfies Meta<TimerStoryArgs>

export default meta
type Story = StoryObj<typeof meta>

type BackgroundSection = {
  name: string
  variants: TimerVariant[]
  class?: string
  style?: string
}

const BACKGROUND_SECTIONS: BackgroundSection[] = [
  { name: 'Deep', variants: ['standard', 'ghost'], class: 'bg-page-deep' },
  { name: 'Surface-alt', variants: ['standard', 'ghost'], class: 'bg-page-surface-alt' },
  { name: 'Surface', variants: ['standard', 'ghost'], class: 'bg-page-surface' },
  { name: 'Secondary-300', variants: ['elevated'], class: 'bg-secondary-300' },
  {
    name: 'Gradient',
    variants: ['elevated'],
    style: 'background: linear-gradient(90deg, var(--gradient-gr-2-color-1) 0%, var(--gradient-gr-2-color-2) 100%)',
  },
]

export const OnBackgrounds: Story = {
  parameters: {
    layout: 'fullscreen',
  },
  render: (args) => ({
    components: { UiTimer, UiIcon },
    setup() {
      const stateConfigs = computed(() => {
        const finishAt = {
          label: args.finishLabel,
          value: dayjs.utc(args.finishAt),
        }
        const expired = { label: args.expiredLabel }
        const hasStartAt = Boolean(args.enableStartAt && args.startAt)

        return [
          // The start phase exists only when startAt is enabled.
          ...(hasStartAt
            ? [{ startAt: { label: args.startLabel, value: dayjs.utc(args.startAt) }, finishAt, expired }]
            : []),
          { finishAt, expired },
          { finishAt: { label: args.finishLabel, value: createTimerValue(-5 * 60 * 1000) }, expired },
        ]
      })

      return {
        args,
        sections: BACKGROUND_SECTIONS,
        stateConfigs,
      }
    },
    template: `
      <div class="flex">
        <section
          v-for="section in sections"
          :key="section.name"
          class="relative flex flex-col gap-8 p-32"
          :class="section.class"
          :style="section.style"
        >
          <template v-for="variant in section.variants" :key="variant">
            <div class="flex flex-col items-start gap-16">
              <UiTimer
                v-for="(config, index) in stateConfigs"
                :key="index"
                :variant="variant"
                :config="config"
                icon-name="line_loader"
              >
              </UiTimer>
            </div>
          </template>
        </section>
      </div>
    `,
  }),
}
