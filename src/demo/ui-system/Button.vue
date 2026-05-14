<script setup lang="ts">
defineOptions({ inheritAttrs: false })
</script>

<template>
  <div class="button" v-bind="$attrs">
    <slot />
  </div>
</template>

<style scoped>
.button {
  appearance: none;
  font: inherit;
  color: inherit;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 var(--textbox-x);
  background: var(--c-button);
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
}

.button:hover {
  background-color: var(--c-buttonHover);
}
</style>
