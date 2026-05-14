<script setup lang="ts">
defineOptions({ inheritAttrs: false })
defineProps<{ isSelected?: boolean }>()
</script>

<template>
  <div :class="['segment', { 'segment--selected': isSelected }]" v-bind="$attrs">
    <slot />
  </div>
</template>

<style scoped>
.segment {
  appearance: none;
  font: inherit;
  color: inherit;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 var(--textbox-x);
  background: transparent;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  border-radius: 20rem;
  font-size: 0.7rem;
  line-height: 1.3;
  font-weight: 700;
  cursor: pointer;
  user-select: none;
  min-height: var(--buttonHeight);
  white-space: nowrap;
  color: var(--c-fade);
}

.segment--selected {
  background-color: var(--c-background);
  color: inherit;
}

.segment:hover:not(.segment--selected) {
  background-color: var(--c-buttonHover);
  color: inherit;
}
</style>
