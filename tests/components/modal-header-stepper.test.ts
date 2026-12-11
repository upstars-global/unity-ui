import { renderToString } from '@vue/server-renderer'
import { createSSRApp, h } from 'vue'
import { describe, expect, it } from 'vitest'
import UiModalHeaderStepper from '../../src/components/modal/headers/stepper/UiModalHeaderStepper.vue'
import alpaConfig from '../../src/themes/alpa/app-config'
import { UnityUI } from '../../src/plugins/vue-plugin'

describe('UiModalHeaderStepper', () => {
  it('renders title, subtitle and the stepper', async () => {
    const app = createSSRApp({
      render: () => h(UiModalHeaderStepper, { title: 'Deposit', subtitle: 'Choose a method', steps: 4, currentStep: 2 }),
    })
    app.use(UnityUI, { themeConfig: alpaConfig })
    const html = await renderToString(app)

    expect(html).toContain('Deposit')
    expect(html).toContain('Choose a method')
    expect(html.match(/class="ui-stepper__step/g)).toHaveLength(4)
    expect(html.match(/ui-stepper__step--active/g)).toHaveLength(2)
  })
})
