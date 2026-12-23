import { renderToString } from '@vue/server-renderer'
import { createSSRApp, h } from 'vue'
import { describe, expect, it } from 'vitest'
import UiCounter from '../../src/components/counter/UiCounter.vue'

function render(props: Record<string, unknown>, slots?: Record<string, () => unknown>) {
  return renderToString(createSSRApp({ render: () => h(UiCounter, props, slots) }))
}

describe('UiCounter', () => {
  it('renders the value', async () => {
    const html = await render({ value: 2 })

    expect(html).toContain('class="ui-counter"')
    expect(html).toContain('>2<')
  })

  it('caps the value with max', async () => {
    expect(await render({ value: 100, max: 99 })).toContain('>99+<')
    expect(await render({ value: 99, max: 99 })).toContain('>99<')
    expect(await render({ value: '150', max: 99 })).toContain('>99+<')
  })

  it('renders the default slot instead of the value', async () => {
    const html = await render({ value: 2 }, { default: () => 'new' })

    expect(html).toContain('>new<')
    expect(html).not.toContain('>2<')
  })

  it('passes class and attrs to the root', async () => {
    const html = await render({ value: 1, class: 'extra', 'aria-label': '1 notification' })

    expect(html).toContain('class="ui-counter extra"')
    expect(html).toContain('aria-label="1 notification"')
  })
})
