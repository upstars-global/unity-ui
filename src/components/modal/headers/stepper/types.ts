export interface UiModalHeaderStepperProps {
  title?: string
  subtitle?: string
  /** Total number of steps. */
  steps?: number
  /** Current step, 1-based. Steps up to and including it are filled. */
  currentStep?: number
  hideCloseButton?: boolean
  hideBackButton?: boolean
  /**
   * `name` of the modal this header belongs to. The close button closes exactly
   * that modal; without it the topmost modal is closed.
   */
  modalName?: string
}

export interface UiModalHeaderStepperEmits {
  /** Back arrow clicked. `currentStep - 1` is passed (never below 1). */
  (event: 'back', value: number): void
  (event: 'close', value: MouseEvent): void
}

export interface UiModalHeaderStepperSlots {
  /** Replaces the back arrow (24×24 area). */
  left?: () => unknown
  /** Replaces the close icon (24×24 area). */
  right?: () => unknown
}
