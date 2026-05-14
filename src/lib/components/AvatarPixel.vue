<script setup lang="ts">
import { computed, useId } from 'vue'
import type { AvatarProps } from '../types'
import { hashCode, getRandomColor } from '../utilities'

const ELEMENTS = 64
const SIZE = 80

const PIXEL_COLS = [0, 20, 40, 60, 10, 30, 50, 70]

function generateColors(name: string, colors: string[]) {
  const numFromName = hashCode(name)
  const range = colors && colors.length
  return Array.from({ length: ELEMENTS }, (_, i) =>
    getRandomColor(numFromName % (i + 1), colors, range),
  )
}

// Pixel positions in the same render order as the original component.
// First 8: row y=0 across all columns; then each column's remaining rows.
const pixelRects = PIXEL_COLS.flatMap((x, colIdx) => {
  const cells = [{ x, y: 0, colorIndex: colIdx }]
  for (let row = 1; row < 8; row++) {
    cells.push({ x, y: row * 10, colorIndex: 8 + colIdx * 7 + (row - 1) })
  }
  return cells
})

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<AvatarProps>(), {
  title: false,
  square: false,
  size: '40px',
})

const maskID = useId()
const pixelColors = computed(() => generateColors(props.name, props.colors))
</script>

<template>
  <svg
    :viewBox="`0 0 ${SIZE} ${SIZE}`"
    fill="none"
    role="img"
    xmlns="http://www.w3.org/2000/svg"
    :width="size"
    :height="size"
    v-bind="$attrs"
  >
    <title v-if="title">{{ name }}</title>
    <mask
      :id="maskID"
      mask-type="alpha"
      maskUnits="userSpaceOnUse"
      x="0"
      y="0"
      :width="SIZE"
      :height="SIZE"
    >
      <rect :width="SIZE" :height="SIZE" :rx="square ? undefined : SIZE * 2" fill="#FFFFFF" />
    </mask>
    <g :mask="`url(#${maskID})`">
      <rect
        v-for="(rect, i) in pixelRects"
        :key="i"
        :x="rect.x"
        :y="rect.y"
        width="10"
        height="10"
        :fill="pixelColors[rect.colorIndex]"
      />
    </g>
  </svg>
</template>
