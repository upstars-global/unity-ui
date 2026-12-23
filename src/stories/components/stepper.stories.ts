import type { Meta, StoryObj } from '@storybook/vue3-vite'
import UiStepper from '../../components/stepper/UiStepper.vue'

type StepperStoryArgs = {
  steps: number
  current: number
  width: number
}

const meta = {
  title: 'Components/Stepper',
  component: UiStepper,
  tags: ['autodocs'],
  args: {
    steps: 4,
    current: 2,
    width: 200,
  },
  argTypes: {
    steps: { control: { type: 'range', min: 2, max: 5, step: 1 } },
    current: { control: { type: 'range', min: 0, max: 5, step: 1 } },
    width: { control: { type: 'range', min: 80, max: 600, step: 10 } },
  },
} satisfies Meta<StepperStoryArgs>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  parameters: {
    layout: 'fullscreen',
  },
  render: (args) => ({
    components: { UiStepper },
    setup() {
      return { args }
    },
    template: `
      <div class="bg-page-deep px-16 py-32">
        <div :style="{ width: args.width + 'px' }">
          <UiStepper :steps="args.steps" :current="args.current" />
        </div>
      </div>
    `,
  }),
}

export const Matrix: Story = {
  parameters: {
    controls: { disable: true },
    layout: 'fullscreen',
  },
  render: () => ({
    components: { UiStepper },
    setup() {
      const rows = [2, 3, 4, 5].flatMap((steps) =>
        Array.from({ length: steps }, (_, i) => ({ steps, current: i + 1 })),
      )
      return { rows }
    },
    template: `
      <div class="bg-page-deep p-6 flex flex-col gap-3 w-full">
        <UiStepper v-for="row in rows" :key="row.steps + '-' + row.current" :steps="row.steps" :current="row.current" />
      </div>
    `,
  }),
}
