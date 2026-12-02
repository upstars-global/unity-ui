<script setup lang="ts">
import { computed, toRef, useAttrs } from 'vue'
import { useTimer } from '../../composables/useTimer'
import type { TimerPhase, TimerVariant, UiTimerProps } from './types'
import UiIcon from "@src/components/icon/UiIcon.vue";

defineOptions({
  name: 'UiTimer',
  inheritAttrs: false,
})

const props = withDefaults(defineProps<UiTimerProps>(), {
  variant: 'filled',
})

const attrs = useAttrs()

const { leadingLabel, resolvedState, timerText } = useTimer({
  config: toRef(props, 'config'),
})


// Full class names must stay literal so Tailwind can detect them in content and keep them in the generated CSS.
const VARIANT_CLASSES: Record<TimerVariant, string> = {
  filled: 'ui-timer--filled',
  elevated: 'ui-timer--elevated',
  ghost: 'ui-timer--ghost',
}
const DOT_STATE_CLASSES: Record<TimerPhase, string> = {
  start: 'ui-timer__dot--start',
  finish: 'ui-timer__dot--finish',
  over: 'ui-timer__dot--over',
}

const dotClasses = computed(() => DOT_STATE_CLASSES[resolvedState.value])

const attributes = computed(() => {
  const { class: _class, ...rest } = attrs

  return rest
})
// Each digit gets a fixed-width box, so the timer does not jump when digits change even in
// fonts without tabular figures (e.g. king's Poppins).
const timerChars = computed(() => Array.from(timerText.value, (char) => ({
  char,
  isDigit: char >= '0' && char <= '9',
})))
const showLeadingLabel = computed(() => Boolean(leadingLabel.value))
</script>

<template>
  <span
    class="ui-timer"
    :class="[VARIANT_CLASSES[variant], attrs.class]"
    v-bind="attributes"
    role="timer"
    aria-atomic="true"
  >
    <span
      aria-hidden="true"
      class="ui-timer__dot"
      :class="dotClasses"
    />
    <span
      v-if="showLeadingLabel"
      class="ui-timer__label"
    >
      {{ leadingLabel }}
    </span>
    <span
      v-if="timerText"
      class="ui-timer__text"
    >
      <template
        v-for="(item, index) in timerChars"
        :key="index"
      >
        <span
          v-if="item.isDigit"
          class="ui-timer__digit"
        >{{ item.char }}</span>
        <template v-else>{{ item.char }}</template>
      </template>
    </span>
      <slot
          v-if="variant !== 'elevated'"
          name="icon"
      >
        <UiIcon
            class="ui-timer__icon"
            size="16"
            :name="iconName"
        />
      </slot>
  </span>
</template>
