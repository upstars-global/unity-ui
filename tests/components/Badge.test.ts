import { renderToString } from '@vue/server-renderer'
import { createSSRApp, h } from 'vue'
import { describe, expect, it } from 'vitest'
import UiBadge from '../../src/components/badge/UiBadge.vue'
import { BADGE_STATES, BADGE_TYPES } from '../../src/components/badge/types'
import { AppConfigSymbol } from '../../src/composables/useAppConfig'

const MD_TYPES = ['standart', 'elevated', 'personal']

function render(props: Record<string, unknown>, slots?: Record<string, () => unknown>) {
  const app = createSSRApp({ render: () => h(UiBadge, props, slots) })

  app.provide(AppConfigSymbol, { icons: { line_loader: '<svg data-test="loader"></svg>' } } as never)

  return renderToString(app)
}

describe('UiBadge', () => {
  it.each(BADGE_TYPES)('applies the type and size classes for %s', async (type) => {
    const html = await render({ type })
    const size = MD_TYPES.includes(type) ? 'ui-badge--md' : 'ui-badge--sm'

    expect(html).toContain(`${size} ui-badge--${type}`)
  })

  it.each(BADGE_STATES)('adds the %s state class only for primary / secondary types', async (state) => {
    expect(await render({ type: 'primary', state })).toContain(`ui-badge--primary ui-badge--${state}"`)
    expect(await render({ type: 'secondary', state })).toContain(`ui-badge--secondary ui-badge--${state}"`)
    expect(await render({ type: 'standart', state })).not.toContain(`ui-badge--${state}`)
  })

  it('defaults to the primary error status', async () => {
    expect(await render({})).toContain('ui-badge--primary ui-badge--error')
  })

  it('renders the label and prefers the default slot', async () => {
    expect(await render({ label: 'Label' })).toContain('>Label<')

    const html = await render({ label: 'Label' }, { default: () => 'Slot' })

    expect(html).toContain('>Slot<')
    expect(html).not.toContain('>Label<')
  })

  it('renders icons only when their names are provided', async () => {
    expect(await render({ type: 'standart' })).not.toContain('ui-badge__icon')

    const leading = await render({ type: 'standart', leadingIcon: 'line_loader' })

    expect(leading).toContain('ui-badge__icon--leading')
    expect(leading).not.toContain('ui-badge__icon--trailing')

    const both = await render({ type: 'brand', leadingIcon: 'line_loader', trailingIcon: 'line_loader' })

    expect(both).toContain('ui-badge__icon--leading')
    expect(both).toContain('ui-badge__icon--trailing')
  })
})
