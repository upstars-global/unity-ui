import type {Config} from "tailwindcss";
import plugin from "tailwindcss/plugin";

const badge: Partial<Config> = {
    plugins: [
        plugin(({ addComponents }) => {
            addComponents({
                '.ui-badge': {
                    '@apply inline-flex items-center justify-center overflow-hidden shrink-0 whitespace-nowrap': {},

                    '&__icon': {
                        '@apply flex shrink-0 items-center justify-center': {},
                    },

                    // standart, elevated, personal
                    '&--md': {
                        '@apply gap-4 px-8 py-0 text-caption font-medium': {},
                        height: 'var(--component-badge-height-md)',
                        borderRadius: 'var(--component-badge-radius)',
                        '.ui-badge__icon': {
                            '@apply size-16': {},
                        },
                    },

                    // brand, accent, primary, secondary (status)
                    '&--sm': {
                        '@apply gap-2 px-4 py-0 text-tiny-caps uppercase': {},
                        height: 'var(--component-badge-height-sm)',
                        borderRadius: 'var(--component-badge-brand-radius)',
                        '.ui-badge__icon': {
                            '@apply size-12': {},
                        },
                    },

                    '&--standart': {
                        background: 'var(--component-badge-standard-bg)',
                        color: 'var(--component-badge-standard-fg)',
                        backdropFilter: 'blur(8px)',
                    },
                    '&--elevated': {
                        background: 'var(--component-badge-elevated-bg)',
                        color: 'var(--component-badge-elevated-fg)',
                        backdropFilter: 'blur(8px)',
                    },
                    '&--personal': {
                        background: 'linear-gradient(var(--gradient-personal))',
                        color: 'var(--component-badge-personal-fg)',
                    },
                    '&--brand': {
                        background: 'var(--component-badge-brand-bg)',
                        color: 'var(--component-badge-brand-fg)',
                    },
                    '&--accent': {
                        background: 'var(--component-badge-accent-bg)',
                        color: 'var(--component-badge-accent-fg)',
                        borderRadius: 'var(--component-badge-accent-radius)',
                    },

                    // status: colored by state (info | pending | success | error)
                    '&--primary': {
                        height: 'var(--component-status-height)',
                        borderRadius: 'var(--component-status-primary-radius)',
                        '&.ui-badge--info': {
                            background: 'var(--component-status-primary-info-bg)',
                            color: 'var(--component-status-primary-info-fg)',
                        },
                        '&.ui-badge--pending': {
                            background: 'var(--component-status-primary-pending-bg)',
                            color: 'var(--component-status-primary-pending-fg)',
                        },
                        '&.ui-badge--success': {
                            background: 'var(--component-status-primary-success-bg)',
                            color: 'var(--component-status-primary-success-fg)',
                        },
                        '&.ui-badge--error': {
                            background: 'var(--component-status-primary-error-bg)',
                            color: 'var(--component-status-primary-error-fg)',
                        },
                    },
                    '&--secondary': {
                        height: 'var(--component-status-height)',
                        padding: 0,
                        borderRadius: 0,
                        '&.ui-badge--info': {
                            color: 'var(--component-status-secondary-fg-info)',
                        },
                        '&.ui-badge--pending': {
                            color: 'var(--component-status-secondary-fg-pending)',
                        },
                        '&.ui-badge--success': {
                            color: 'var(--component-status-secondary-fg-success)',
                        },
                        '&.ui-badge--error': {
                            color: 'var(--component-status-secondary-fg-error)',
                        },
                    },
                },
            })
        }),
    ],
}

export default badge
