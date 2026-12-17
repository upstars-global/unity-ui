<script setup lang="ts">
import { computed } from 'vue'
import UiIcon from '../../../icon/UiIcon.vue'
import UiStepper from '../../../stepper/UiStepper.vue'
import modalApi from '../../../../plugins/modal'
import type {
  UiModalHeaderStepperEmits,
  UiModalHeaderStepperProps,
  UiModalHeaderStepperSlots,
} from './types'

defineOptions({
  name: 'UiModalHeaderStepper',
})

const props = withDefaults(defineProps<UiModalHeaderStepperProps>(), {
  title: '',
  subtitle: '',
  hideCloseButton: false,
  hideBackButton: false,
  modalName: undefined,
})

defineSlots<UiModalHeaderStepperSlots>()

const emit = defineEmits<UiModalHeaderStepperEmits>()

const previousStep = computed(() => Math.max(1, props.currentStep - 1))

function onBack() {
  emit('back', previousStep.value)
}

function onClose(event: MouseEvent) {
  modalApi.close({ name: props.modalName, clickOnCloseButton: true })
  emit('close', event)
}
</script>

<template>
  <div
    class="ui-modal-header-stepper"
    data-test="modal-header-stepper"
  >
    <div class="ui-modal-header-stepper__top">
      <div class="ui-modal-header-stepper__side">
        <slot
          v-if="!hideBackButton"
          name="left"
        >
          <button
            type="button"
            class="ui-modal-header-stepper__button"
            aria-label="Back"
            data-test="modal-header-stepper__back"
            @click="onBack"
          >
            <UiIcon name="line_arrow_back" />
          </button>
        </slot>
      </div>

      <div class="ui-modal-header-stepper__body">
        <div class="ui-modal-header-stepper__texts">
          <p class="ui-modal-header-stepper__title">{{ title }}</p>
          <p
            v-if="subtitle"
            class="ui-modal-header-stepper__subtitle"
          >
            {{ subtitle }}
          </p>
        </div>
        <UiStepper
            :steps="steps"
            :current="currentStep"
            class="ui-modal-header-stepper__stepper"
        />
      </div>

      <div class="ui-modal-header-stepper__side">
        <slot
          v-if="!hideCloseButton"
          name="right"
        >
          <button
            type="button"
            class="ui-modal-header-stepper__button"
            aria-label="Close"
            data-test="modal-header-stepper__close"
            @click="onClose"
          >
            <UiIcon name="line_close" />
          </button>
        </slot>
      </div>
    </div>

  </div>
</template>
