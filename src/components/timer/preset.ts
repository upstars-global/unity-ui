import type {Config} from "tailwindcss";
import plugin from "tailwindcss/plugin";

const timer: Partial<Config> = {
    plugins: [
        plugin(({ addComponents }) => {
            addComponents({
                '.ui-timer': {
                    '@apply inline-flex items-center justify-center overflow-hidden shrink-0 whitespace-nowrap gap-4 px-8 py-0': {},
                    height: 'var(--component-badge-height-md)',
                    borderRadius: 'var(--component-badge-radius)',

                    '&--standard': {
                        background: 'var(--component-badge-standard-bg)',
                        backdropFilter: 'blur(8px)',
                    },
                    '&--elevated': {
                        background: 'var(--component-badge-elevated-bg)',
                        backdropFilter: 'blur(8px)',
                    },

                    '&__dot': {
                        '@apply size-8 rounded-full shrink-0': {},
                        '&--start': {
                            background: 'var(--fg-page-brand)',
                        },
                        '&--finish': {
                            background: 'var(--fg-page-status-success)',
                        },
                        '&--over': {
                            background: 'var(--fg-page-status-error,)',
                        },
                    },

                    '&__label, &__text': {
                        '@apply text-caption font-medium tabular-nums': {},
                    },
                    '&__label': {
                        color: 'var(--component-timer-fg-secondary)',
                    },
                    '&__text': {
                        color: 'var(--component-badge-standard-fg)',
                    },
                    '&--elevated .ui-timer__label, &--elevated .ui-timer__text': {
                        color: 'var(--component-timer-fg-primary)',
                    },

                    '&__digit': {
                        display: 'inline-block',
                        width: '1ch',
                        textAlign: 'center',
                    },

                    '&__icon': {
                        '@apply flex size-16 shrink-0 items-center justify-center overflow-hidden': {},
                        color: 'var(--component-timer-fg-primary)',
                    },
                },
            })
        }),
    ],
}

export default timer
