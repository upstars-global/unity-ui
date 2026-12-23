<script setup lang="ts">
import type { UiLinearProgressProps } from './types.ts'

defineOptions({
  name: 'ProgressBar',
})

withDefaults(defineProps<UiLinearProgressProps>(), {
  progress: 0,
})

</script>

<template>
  <div class="ui-progress-bar">
    <slot name="top" />
    <div class="flex items-center gap-2">
      <div
          class="ui-progress-bar__full"
      >
        <div
            class="ui-progress-bar__progress"
            :style="{width: progress + '%'}"
        />
      </div>
      <span class="font-bold text-page-primary"><slot name="left" /></span>
    </div>
    <slot name="bottom" />
  </div>
</template>
