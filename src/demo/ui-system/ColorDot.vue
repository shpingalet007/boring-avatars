<script setup lang="ts">
defineProps<{ value: string }>()
defineEmits<{ change: [color: string] }>()
</script>

<template>
  <label class="color-dot">
    <span class="dot" :style="{ background: value }" />
    <input
      type="color"
      :value="value"
      class="color-input"
      @input="$emit('change', ($event.target as HTMLInputElement).value)"
    />
  </label>
</template>

<style scoped>
.color-dot {
  position: relative;
  display: inline-flex;
  cursor: pointer;
}

.dot {
  display: block;
  width: var(--buttonHeight);
  height: var(--buttonHeight);
  border-radius: 10rem;
}

.color-input {
  position: absolute;
  inset: 0;
  opacity: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
  padding: 0;
  border: none;
}
</style>
