import type { Config } from 'tailwindcss'
import plugin from 'tailwindcss/plugin'

const stepper: Partial<Config> = {
  plugins: [
    plugin(({ addComponents }) => {
      addComponents({
        '.ui-stepper': {
          display: 'flex',
          alignItems: 'flex-start',
          width: '100%',
          gap: 'var(--spacing-4)',

          '&__step': {
            flex: '1 1 0',
            minWidth: '1px',
            height: '0.25rem',
            borderRadius: 'var(--radius-stepper)',
            background: 'var(--component-stepper-default-bg)',
            transitionProperty: 'background',
            transitionDuration: '0.3s',

            '&--active': {
              background: 'var(--component-stepper-selected-bg)',
            },
          },
        },
      })
    }),
  ],
}

export default stepper
