<script setup lang="ts">
import { computed } from 'vue'

defineOptions({
  name: 'UiStepper',
})

const props = withDefaults(defineProps<{
  /** Total number of steps (segments). */
  steps?: number
  /** Number of passed (filled) steps. */
  current?: number
}>(), {
  steps: 2,
  current: 1,
})

const total = computed(() => Math.max(0, Math.floor(props.steps)))
const passed = computed(() => Math.min(Math.max(0, Math.floor(props.current)), total.value))
</script>

<template>
  <div
    class="ui-stepper"
    role="progressbar"
    aria-valuemin="0"
    :aria-valuemax="total"
    :aria-valuenow="passed"
  >
    <div
      v-for="index in total"
      :key="index"
      class="ui-stepper__step"
      :class="{ 'ui-stepper__step--active': index <= passed }"
    />
  </div>
</template>
