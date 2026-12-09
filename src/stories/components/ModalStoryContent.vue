<script setup lang="ts">
import { computed, ref } from 'vue'
import UiBadge from '../../components/badge/UiBadge.vue'
import UiButton from '../../components/button/UiButton.vue'
import UiIcon from '../../components/icon/UiIcon.vue'
import ModalCommonSlot from '../../components/modal/ModalCommonSlot.vue'
import UiModalHeaderDefault from '../../components/modal/headers/default/UiModalHeaderDefault.vue'
import UiModalHeaderStepper from '../../components/modal/headers/stepper/UiModalHeaderStepper.vue'
import type { IModalOptions } from '../../components/modal/types'
import modalApi from '../../plugins/modal'

export type ModalStoryFooter = 'slot' | 'single' | 'horizontal' | 'vertical'
export type ModalStoryHeader = 'title' | 'back' | 'logo' | 'custom' | 'stepper'
export type ModalStoryContentVariant = 'compact' | 'short' | 'long' | 'list' | 'dynamic' | 'sections'

export interface ModalStoryOptions extends IModalOptions {
  contentVariant?: ModalStoryContentVariant
  headerVariant?: ModalStoryHeader
  footerType?: ModalStoryFooter
}

const props = defineProps<{
  modal: ModalStoryOptions
  /** Example of a prop passed through `Modal.show({ props })` */
  note?: string
}>()

const PARAGRAPH =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'

const LIST_ITEMS = Array.from({ length: 20 }, (_, index) => ({
  id: index + 1,
  name: `Transaction #${1000 + index}`,
  amount: `${(index + 1) * 25} €`,
  done: index % 3 !== 0,
}))

// Figma: Modal / Full screen example — long content made of titled sections
const SECTIONS = [
  { title: 'Demo content', text: 'This example shows long content inside the modal. Text, lists or a form go into the content slot, while the window structure stays the same.' },
  { title: 'Scrollable area', text: 'If the information does not fit, only the central area scrolls. The top and bottom fades hint on which side there is more content. The title and the main actions stay visible.' },
  { title: 'Modal structure', text: 'The top area holds the title and controls. The central area is for the scenario content. The bottom area combines the primary and secondary actions as the scenario needs.' },
  { title: 'Placing actions', text: 'Button labels should explain the result of the action. The primary action is highlighted, the secondary one lets the user cancel or go back without continuing.' },
  { title: 'Accessibility', text: 'Focus stays inside the open window. The background interface is not available for interaction. After closing, focus returns to the element the window was opened from.' },
  { title: 'End of content', text: 'This is the last block of the demo content. At the end of the scroll the bottom fade disappears: there is no more information below this text. The actions stay under the content area.' },
]

const contentVariant = computed(() => props.modal.contentVariant ?? 'short')
const headerVariant = computed(() => props.modal.headerVariant ?? 'title')
const footerType = computed(() => props.modal.footerType ?? 'vertical')

// `dynamic`: content grows/shrinks while the modal is open, so the fades
// have to appear and disappear without a scroll event
const dynamicCount = ref(1)

const paragraphs = computed(() => {
  switch (contentVariant.value) {
    case 'compact':
      return ['Short text, the width follows it.']
    case 'long':
      return Array.from({ length: 12 }, () => PARAGRAPH)
    case 'dynamic':
      return Array.from({ length: dynamicCount.value }, () => PARAGRAPH)
    case 'list':
    case 'sections':
      return []
    default:
      return [PARAGRAPH, PARAGRAPH]
  }
})

// `stepper` header: the back arrow goes one step back, the close icon closes the modal
const STEPS_AMOUNT = 4
const currentStep = ref(1)

function onStepperBack(step: number) {
  currentStep.value = step
}

function onPrimary() {
  // `Next` adds a step; the last step has nothing further, so it closes
  if (headerVariant.value !== 'stepper') {
    close()
    return
  }

  if (currentStep.value < STEPS_AMOUNT) {
    currentStep.value += 1
  } else {
    close()
  }
}

function close() {
  modalApi.close({ name: props.modal.name, clickOnCloseButton: true })
}
</script>

<template>
  <ModalCommonSlot
    :modal="modal"
    @click-close-button="close"
    @click-primary="onPrimary"
    @click-secondary="close"
  >
    <!-- Header: left area — back arrow -->
    <template
      v-if="headerVariant === 'back'"
      #header-left
    >
      <button
        type="button"
        class="flex h-full w-full items-center justify-center"
        aria-label="Back"
        @click="close"
      >
        <UiIcon name="line_arrow_back" />
      </button>
    </template>

    <!-- Header: left area — logo -->
    <template
      v-else-if="headerVariant === 'logo'"
      #header-left
    >
      <span class="flex h-full w-full items-center justify-center rounded-full bg-primary-500 text-tiny font-bold text-white">
        U
      </span>
    </template>

    <!-- Header: whole header replaced, default header component with a custom title -->
    <template
      v-if="headerVariant === 'custom'"
      #header
    >
      <UiModalHeaderDefault
        :hide-close-button="modal.hideCloseButton"
        :modal-name="modal.name"
        @close="close"
      >
        <template #title>
          <span class="inline-flex max-w-full items-center gap-8">
            <span class="truncate">{{ modal.title }}</span>
            <UiBadge variant="navigation-new" label="NEW" />
          </span>
        </template>
      </UiModalHeaderDefault>
    </template>

    <!-- Header: whole header replaced with the stepper header -->
    <template
      v-else-if="headerVariant === 'stepper'"
      #header
    >
      <UiModalHeaderStepper
        :title="modal.title"
        subtitle="Step description"
        :steps="STEPS_AMOUNT"
        :current-step="currentStep"
        :hide-close-button="modal.hideCloseButton"
        :modal-name="modal.name"
        @back="onStepperBack"
        @close="close"
      />
    </template>

    <!-- Header/footer bring their own padding; without them the content keeps the same offset -->
    <div
      class="flex flex-col gap-12 px-16 md:px-24"
      :class="{
        'pt-16 md:pt-24': modal.hideHeaderToolbar,
        'pb-16 md:pb-24': !modal.showFooter,
      }"
    >
      <p
        v-if="note"
        class="rounded-12 bg-page-deep px-12 py-8 text-body text-page-primary"
        data-test="modal-story-note"
      >
        {{ note }}
      </p>

      <div
        v-if="contentVariant !== 'sections'"
        class="flex flex-wrap gap-8"
      >
        <UiBadge variant="status-success" label="ACTIVE" />
        <UiBadge variant="navigation-new" label="NEW" />
      </div>

      <div
        v-if="contentVariant === 'sections'"
        class="flex flex-col gap-24 py-16 md:py-24"
      >
        <section
          v-for="section in SECTIONS"
          :key="section.title"
          class="flex flex-col gap-8 text-body"
        >
          <h3 class="font-medium text-page-primary">{{ section.title }}</h3>
          <p class="text-page-secondary">{{ section.text }}</p>
        </section>
      </div>

      <div
        v-if="contentVariant === 'dynamic'"
        class="flex flex-wrap items-center gap-8"
      >
        <UiButton variant="secondary" size="sm" @click="dynamicCount += 1">
          Add paragraph
        </UiButton>
        <UiButton
          variant="tertiary"
          size="sm"
          :disabled="dynamicCount === 0"
          @click="dynamicCount -= 1"
        >
          Remove
        </UiButton>
        <span class="text-caption text-page-secondary">{{ dynamicCount }} paragraph(s)</span>
      </div>

      <ul
        v-if="contentVariant === 'list'"
        class="flex flex-col gap-8"
      >
        <li
          v-for="item in LIST_ITEMS"
          :key="item.id"
          class="flex items-center justify-between gap-8 rounded-12 bg-page-deep px-12 py-8"
        >
          <span class="text-body">{{ item.name }}</span>
          <span class="flex items-center gap-8">
            <span class="text-caption text-page-secondary">{{ item.amount }}</span>
            <UiBadge
              :variant="item.done ? 'status-success' : 'status-warning'"
              :label="item.done ? 'DONE' : 'PENDING'"
            />
          </span>
        </li>
      </ul>

      <p
        v-for="(text, index) in paragraphs"
        :key="index"
        class="text-body text-page-secondary"
      >
        {{ text }}
      </p>
    </div>

    <!-- Without this override the slot falls back to UiModalFooterDefault (modal.footer) -->
    <template
      v-if="footerType === 'slot'"
      #bottom-side-under-scroll
    >
      <p class="w-full p-16 text-body text-page-secondary md:p-24">
        Custom footer slot content
      </p>
    </template>
  </ModalCommonSlot>
</template>
