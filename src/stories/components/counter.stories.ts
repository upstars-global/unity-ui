import type { Meta, StoryObj } from '@storybook/vue3-vite'
import UiCounter from '../../components/counter/UiCounter.vue'

type CounterStoryArgs = {
  value: number
}

const meta = {
  title: 'Components/Counter',
  component: UiCounter,
  tags: ['autodocs'],
  args: {
    value: 2,
  },
  argTypes: {
    value: { control: 'number' },
  },
} satisfies Meta<CounterStoryArgs>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  parameters: {
    layout: 'fullscreen',
  },
  render: (args) => ({
    components: { UiCounter },
    setup() {
      return { args }
    },
    template: `
      <div class="bg-page-deep p-16">
        <UiCounter
            :key="args.max"
            :value="args.value"
            :max="args.max"
        />
      </div>
    `,
  }),
}

type BackgroundSection = {
  name: string
  class?: string
  style?: string
}

const BACKGROUND_SECTIONS: BackgroundSection[] = [
  { name: 'Deep', class: 'bg-page-deep' },
  { name: 'Surface-alt', class: 'bg-page-surface-alt' },
  { name: 'Surface', class: 'bg-page-surface' },
  { name: 'Secondary-300', class: 'bg-secondary-300' },
  { name: 'Gradient', style: 'background: linear-gradient(90deg, var(--gradient-gr-2-color-1) 0%, var(--gradient-gr-2-color-2) 100%)' },
]

// One digit, two digits, the max itself and values above max (shown as "99+").
const VALUES = [2, 42, 99, 100, 1000]

export const OnBackgrounds: Story = {
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true },
  },
  render: (args) => ({
    components: { UiCounter },
    setup() {
      return {
        sections: BACKGROUND_SECTIONS,
        values: VALUES,
        max: args.max
      }
    },
    template: `
      <div class="flex">
        <section
          v-for="section in sections"
          :key="section.name"
          class="flex flex-col items-start gap-12 p-32"
          :class="section.class"
          :style="section.style"
        >
          <UiCounter
            v-for="value in values"
            :key="\`\${value}_\${max}\`"
            :value="value"
          />
        </section>
      </div>
    `,
  }),
}
