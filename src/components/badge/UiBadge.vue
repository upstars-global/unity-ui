<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import UiIcon from '../icon/UiIcon.vue'
import {
  BADGE_DEFAULT_STATE,
  BADGE_DEFAULT_TYPE,
  type BadgeState,
  type BadgeType,
  type UiBadgeProps,
  type UiBadgeSlots,
} from './types'

defineOptions({
  name: 'UiBadge',
  inheritAttrs: false
})

const props = withDefaults(defineProps<UiBadgeProps>(), {
  label: 'STATUS',
  type: BADGE_DEFAULT_TYPE,
  state: BADGE_DEFAULT_STATE,
})

defineSlots<UiBadgeSlots>()

const attrs = useAttrs()

// Full class names must stay literal so Tailwind keeps them in the generated component CSS.
const TYPE_CLASSES: Record<BadgeType, string> = {
  standart: 'ui-badge--md ui-badge--standart',
  elevated: 'ui-badge--md ui-badge--elevated',
  personal: 'ui-badge--md ui-badge--personal',
  brand: 'ui-badge--sm ui-badge--brand',
  accent: 'ui-badge--sm ui-badge--accent',
  primary: 'ui-badge--sm ui-badge--primary',
  secondary: 'ui-badge--sm ui-badge--secondary',
}
const STATE_CLASSES: Record<BadgeState, string> = {
  info: 'ui-badge--info',
  pending: 'ui-badge--pending',
  success: 'ui-badge--success',
  error: 'ui-badge--error',
}

const typeClasses = computed(() => {
  const type = props.type ?? BADGE_DEFAULT_TYPE
  const isStatusType = type === 'primary' || type === 'secondary'

  return [
    TYPE_CLASSES[type],
    isStatusType ? STATE_CLASSES[props.state ?? BADGE_DEFAULT_STATE] : '',
  ]
})
const attributes = computed(() => {
  const { class: _class, ...rest } = attrs

  return rest
})
</script>

<template>
  <span
      class="ui-badge"
      :class="[typeClasses, attrs.class]"
      v-bind="attributes"
  >
    <span
      v-if="leadingIcon"
      class="ui-badge__icon ui-badge__icon--leading"
    >
      <UiIcon
        :name="leadingIcon"
        size="full"
      />
    </span>
    <span class="ui-badge__label">
      <slot>
        {{ label }}
      </slot>
    </span>
    <span
      v-if="trailingIcon"
      class="ui-badge__icon ui-badge__icon--trailing"
    >
      <UiIcon
        :name="trailingIcon"
        size="full"
      />
    </span>
  </span>
</template>
