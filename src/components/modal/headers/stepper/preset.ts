import type { Config } from 'tailwindcss'
import plugin from 'tailwindcss/plugin'

const modalHeaderStepper: Partial<Config> = {
  plugins: [
    plugin(({ addComponents }) => {
      addComponents({
        // Figma: Modal / header-modal (stepper)
        '.ui-modal-header-stepper': {
          display: 'flex',
          // Only the scrollable body shrinks when the modal hits its max height
          flexShrink: '0',
          flexDirection: 'column',
          width: '100%',
          boxSizing: 'border-box',
          gap: 'var(--spacing-12)',
          padding: 'var(--spacing-16)',
          overflow: 'hidden',
          color: 'var(--component-modal-fg-primary)',

          '&__top': {
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--spacing-8)',
          },

          // Equal 24px sides keep the texts centred
          '&__side': {
            display: 'flex',
            flex: 'none',
            width: '1.5rem',
            height: '1.5rem',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--component-modal-fg-secondary)',
          },

          '&__body': {
            display: 'flex',
            flex: '1 1 0',
            flexDirection: 'column',
            gap: 'var(--spacing-4)',
          },

          '&__texts': {
            display: 'flex',
            minWidth: '0',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
          },

          '&__title': {
            maxWidth: '100%',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            '@apply text-subtitle': {},
          },

          '&__subtitle': {
            maxWidth: '100%',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            color: 'var(--component-modal-fg-secondary)',
            '@apply text-body-sm': {},
          },

          '&__button': {
            color: 'var(--component-modal-fg-secondary)',
            display: 'flex',
            width: '100%',
            height: '100%',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0',
            border: '0',
            background: 'transparent',
            cursor: 'pointer',
          },
        },
      })
    }),
  ],
}

export default modalHeaderStepper
