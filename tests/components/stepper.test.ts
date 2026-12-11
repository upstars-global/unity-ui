import { renderToString } from '@vue/server-renderer'
import { createSSRApp, h } from 'vue'
import { describe, expect, it } from 'vitest'
import UiStepper from '../../src/components/stepper/UiStepper.vue'

function render(props: { steps: number, current: number }) {
  return renderToString(createSSRApp({ render: () => h(UiStepper, props) }))
}

describe('UiStepper', () => {
  it('renders the requested number of steps and clamps current', async () => {
    const html = await render({ steps: 4, current: 9 })
    expect(html.match(/class="ui-stepper__step/g)).toHaveLength(4)
    expect(html.match(/ui-stepper__step--active/g)).toHaveLength(4)
    expect(html).toContain('aria-valuenow="4"')
  })

  it('marks only passed steps as active', async () => {
    const html = await render({ steps: 5, current: 2 })
    expect(html.match(/ui-stepper__step--active/g)).toHaveLength(2)
  })
})
