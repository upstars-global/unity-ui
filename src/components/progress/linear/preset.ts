import type { Config } from 'tailwindcss'
import plugin from 'tailwindcss/plugin'

const linearProgress: Partial<Config> = {
  plugins: [
    plugin(({ addComponents }) => {
      addComponents({
        '.ui-progress-bar': {
          '@apply flex flex-col gap-4 text-caption': {},

          '.ui-progress-bar__full': {
            '@apply h-8 w-full overflow-hidden': {},
            background: 'var(--component-progress-bg)',
            borderRadius: 'var(--radius-progress)',
          },

          '.ui-progress-bar__progress': {
            '@apply h-8 bg-gradient-gr-1': {},
            borderRadius: 'var(--radius-progress)',
          },
        },
      })
    }),
  ],
}

export default linearProgress
