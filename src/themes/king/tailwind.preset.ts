import { type Config } from 'tailwindcss'

import commonPreset from '../../tailwind/presets/index.ts'
import badgePreset from './components/badge/preset.generated.ts'
import buttonPreset from './components/button/preset.generated.ts'
import basicControlsPreset from './components/basicControls/preset.generated.ts'
import inputPreset from './components/input/preset.generated.ts'
import modalPreset from './components/modal/preset.generated.ts'
import modalHeaderDefaultPreset from './components/modal/headers/default/preset.generated.ts'
import modalHeaderStepperPreset from './components/modal/headers/stepper/preset.generated.ts'
import modalFooterDefaultPreset from './components/modal/footers/default/preset.generated.ts'
import carouselPreset from './components/carousel/preset.generated.ts'
import stepperPreset from './components/stepper/preset.generated.ts'
import selectPreset from './components/select/preset.generated.ts'
import suggestPreset from './components/suggest/preset.generated.ts'
import switcherPreset from './components/switcher/preset.generated.ts'
import smcNotificationPreset from './components/smcNotification/preset.generated.ts'
import timerPreset from './components/timer/preset.generated.ts'
import counterPreset from './components/counter/preset.generated.ts'
import linearProgressPreset from './components/linear/preset.generated.ts'
import textAreaPreset from './components/textArea/preset.generated.ts'

const preset: Partial<Config> = {
  presets: [commonPreset],
  plugins: [
    ...(badgePreset.plugins ?? []),
    ...(buttonPreset.plugins ?? []),
    ...(basicControlsPreset.plugins ?? []),
    ...(inputPreset.plugins ?? []),
    ...(carouselPreset.plugins ?? []),
    ...(stepperPreset.plugins ?? []),
    ...(modalPreset.plugins ?? []),
    ...(modalHeaderDefaultPreset.plugins ?? []),
    ...(modalHeaderStepperPreset.plugins ?? []),
    ...(modalFooterDefaultPreset.plugins ?? []),
    ...(selectPreset.plugins ?? []),
    ...(suggestPreset.plugins ?? []),
    ...(switcherPreset.plugins ?? []),
    ...(smcNotificationPreset.plugins ?? []),
    ...(textAreaPreset.plugins ?? []),
    ...(timerPreset.plugins ?? []),
    ...(counterPreset.plugins ?? []),
    ...(linearProgressPreset.plugins ?? []),
  ],
}

export default preset
