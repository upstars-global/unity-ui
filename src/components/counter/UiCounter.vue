<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import type { UiCounterProps, UiCounterSlots } from './types'

defineOptions({
  name: 'UiCounter',
  inheritAttrs: false,
})

const props = withDefaults(
    defineProps<UiCounterProps>(),
    {
      max: 99,
    }
);

defineSlots<UiCounterSlots>()

const attrs = useAttrs()

const displayValue = computed(() => {
  const { value, max } = props

  if (max !== undefined && Number(value) > max) {
    return `${max}+`
  }

  return value
})

const attributes = computed(() => {
  const { class: _class, ...rest } = attrs

  return rest
})
</script>

<template>
  <span
    class="ui-counter"
    :class="attrs.class"
    v-bind="attributes"
  >
    <slot>{{ displayValue }}</slot>
  </span>
</template>
