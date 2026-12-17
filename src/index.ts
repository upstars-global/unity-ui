export { UnityUI } from './plugins/vue-plugin';
export { useAppConfig } from './composables/useAppConfig';
export { useBreakpoint } from './composables/useBreakpoint';
export type { Breakpoint } from './tailwind/breakpoints';
export { useEventBus } from './composables/useEventBus';
export { useModalController } from './components/modal/useModalController';
export { useToastController } from './components/notifications/toast/useToastController';
export { useInputSuggest } from './composables/useInputSuggest';
export { getThemeConfig } from './themes/registry';
export { default as modal } from './plugins/modal';
export { default as UiModalHeaderDefault } from './components/modal/headers/default/UiModalHeaderDefault.vue';
export { default as UiModalHeaderStepper } from './components/modal/headers/stepper/UiModalHeaderStepper.vue';
export { default as UiModalFooterDefault } from './components/modal/footers/default/UiModalFooterDefault.vue';
export { MODAL_FOOTER_DEFAULT_TYPES } from './components/modal/footers/default/types';
export type {
  UiModalHeaderDefaultEmits,
  UiModalHeaderDefaultProps,
  UiModalHeaderDefaultSlots,
} from './components/modal/headers/default/types';
export type {
  UiModalHeaderStepperEmits,
  UiModalHeaderStepperProps,
  UiModalHeaderStepperSlots,
} from './components/modal/headers/stepper/types';
export { default as toast } from './plugins/toast';
export { default as UiCard } from './components/card/UiCard.vue';
export { default as UiTimer } from './components/timer/UiTimer.vue';
export { default as UiCounter } from './components/counter/UiCounter.vue';
export { default as UiCarousel } from './components/carousel/UiCarousel.vue';
export { default as UiCarouselNavigation } from './components/carousel/UiCarouselNavigation.vue';
export { default as UiCheckbox } from './components/form/basicControls/checkbox/UiCheckbox.vue';
export { default as UiRadioButton } from './components/form/basicControls/radioButton/UiRadioButton.vue';
export { default as UiInput } from './components/form/basicControls/input/UiInput.vue';
export { default as UiMessage } from './components/form/basicControls/message/UiMessage.vue';
export { default as UiSelect } from './components/form/basicControls/select/UiSelect.vue';
export { default as UiSwitcher } from './components/form/basicControls/switcher/UiSwitcher.vue';
export { default as SMCNotification } from './components/notifications/smcNotification/SMCNotification.vue';

export type { AppConfig } from './components/types';
export type {
  InputSuggestChangeEmit,
  InputSuggestReplacer,
  InputSuggestValue,
  UseInputSuggestOptions,
  UseInputSuggestResult,
} from './composables/useInputSuggest';
export type { UiThemeName, UiThemeIconName } from './themes/registry';
export type { UnityUIOptions } from './plugins/vue-plugin';
export type {
  CardVariant,
  UiCardProps,
} from './components/card/types';
export type {
  CarouselDirection,
  UiCarouselEmits,
  UiCarouselNavigationEmits,
  UiCarouselNavigationProps,
  UiCarouselNavigationSlotProps,
  UiCarouselProps,
  UiCarouselSlots,
} from './components/carousel/types';

export type {
  TimerPhase,
  TimerUnit,
  TimerVariant,
  UiTimerConfig,
  UiTimerConfigValue,
  UiTimerExpiredConfig,
  UiTimerProps,
} from './components/timer/types';
export type {
  UiCounterProps,
  UiCounterSlots,
} from './components/counter/types';
export type {
  CheckboxState,
  UiCheckboxProps,
  UiCheckboxEmits,
  UiCheckboxSlots,
} from './components/form/basicControls/checkbox/types';
export type {
  SwitcherState,
  UiSwitcherProps,
  UiSwitcherEmits,
  UiSwitcherSlots,
} from './components/form/basicControls/switcher/types';
export type {
  RadioButtonState,
  RadioButtonValue,
  UiRadioButtonProps,
  UiRadioButtonEmits,
  UiRadioButtonSlots,
} from './components/form/basicControls/radioButton/types';
export type {
  InputSize,
  InputState,
  UiInputProps,
  UiInputEmits,
  UiInputSlots,
} from './components/form/basicControls/input/types';
export { MessageIconNames } from './components/form/basicControls/BaseField';
export type {
  IBaseMessage,
  MessageType,
} from './components/form/basicControls/BaseField';
export type {
  UiMessageProps,
  UiMessageSlots,
} from './components/form/basicControls/message/types';
export type {
  SelectSize,
  SelectState,
  SelectValue,
  UiSelectOption,
  UiSelectProps,
  UiSelectEmits,
  UiSelectSlots,
} from './components/form/basicControls/select/types';
export type {
  IModalOptions,
  ModalCloseOptions,
  UiModalClosePayload,
  UiModalEventBus,
} from './components/modal/types';
export type {
  ModalFooterDefaultType,
  UiModalFooterDefaultEmits,
  UiModalFooterDefaultProps,
} from './components/modal/footers/default/types';
export type { UiToastClosePayload, UiToastEventBus, UiToastItem } from './components/notifications/toast/types';
export type { SMCNotificationEmits, SMCNotificationProps, SMCNotificationSlots } from './components/notifications/smcNotification/types';
export type { Dayjs } from 'dayjs';
export { default as UiStepper } from './components/stepper/UiStepper.vue';
