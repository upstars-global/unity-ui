import type {Config} from "tailwindcss";
import plugin from "tailwindcss/plugin";

const counter: Partial<Config> = {
    plugins: [
        plugin(({ addComponents }) => {
            addComponents({
                '.ui-counter': {
                    '@apply inline-flex items-center justify-center overflow-hidden shrink-0 whitespace-nowrap p-4 text-tiny font-semibold text-center tabular-nums': {},
                    height: 'var(--component-counter-height)',
                    minWidth: 'var(--component-counter-height)',
                    borderRadius: 'var(--component-counter-radius)',
                    background: 'var(--component-counter-bg)',
                    color: 'var(--component-counter-fg)',
                },
            })
        }),
    ],
}

export default counter
