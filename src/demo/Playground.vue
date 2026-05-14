<script setup lang="ts">
import { ref, watch } from 'vue'
import colors from 'nice-color-palettes/1000.json'
import { exampleNames } from './example-names'
import { Avatar } from '../lib'
import { Button, Segment, ColorDot } from './ui-system'
import type { AvatarVariant } from '../lib'

const paletteColors = colors as string[][]

const VARIANTS: AvatarVariant[] = ['beam', 'bauhaus', 'ring', 'sunset', 'pixel', 'marble']

const AVATAR_SIZES: Record<string, number> = { small: 40, medium: 80, large: 128 }
const SIZE_DOT_PX: Record<number, number> = { 40: 8, 80: 14, 128: 20 }

function randomPalette() {
  return paletteColors[Math.floor(Math.random() * paletteColors.length)]
}

const activePalette = ref(paletteColors[493])
const dotColors = ref([...activePalette.value])

watch(activePalette, (p) => {
  dotColors.value = [...p]
})

function randomize() {
  activePalette.value = randomPalette()
}

function updateDotColor(index: number, color: string) {
  dotColors.value = dotColors.value.map((c, i) => (i === index ? color : c))
}

const avatarSize = ref(AVATAR_SIZES.medium)
const variant = ref<AvatarVariant>('beam')
const isSquare = ref(false)

function handleFocus(event: FocusEvent) {
  (event.target as HTMLInputElement).select()
}
</script>

<template>
  <div class="banner">
    This is a playground to test local changes and not the one used in
    <a href="https://boringavatars.com">boringavatars.com</a>. For suggestions, issues or PR's go
    to the
    <a href="http://www.github.com/boringdesigners/boring-avatars-playground">
      playground repository
    </a>.
  </div>

  <header class="header">
    <div class="segment-group">
      <Segment
        v-for="v in VARIANTS"
        :key="v"
        :is-selected="v === variant"
        @click="variant = v"
      >
        {{ v }}
      </Segment>
    </div>

    <div class="colors-section">
      <ColorDot
        v-for="(color, i) in dotColors"
        :key="i"
        :value="color"
        @change="(c) => updateDotColor(i, c)"
      />
    </div>

    <Button @click="randomize">Random palette</Button>
    <Button @click="isSquare = !isSquare">{{ isSquare ? 'Round' : 'Square' }}</Button>

    <div class="segment-group">
      <button
        v-for="(size, key) in AVATAR_SIZES"
        :key="key"
        class="size-dot-btn"
        :class="{ 'size-dot-btn--selected': size === avatarSize }"
        @click="avatarSize = size"
      >
        <span
          class="size-dot"
          :style="{ width: SIZE_DOT_PX[size] + 'px', height: SIZE_DOT_PX[size] + 'px' }"
        />
      </button>
    </div>
  </header>

  <div class="avatars-grid">
    <div v-for="(name, i) in exampleNames" :key="i" class="avatar-container">
      <div class="avatar-section">
        <Avatar
          :name="name"
          :colors="dotColors"
          :size="avatarSize"
          :variant="variant"
          :square="isSquare"
        />
      </div>
      <input
        :value="name"
        class="name-input"
        @focus="handleFocus"
      />
    </div>
  </div>
</template>

<style scoped>
.banner {
  background: var(--c-body);
  color: var(--c-background);
  padding: var(--sp-l);
}

.banner a {
  color: white;
}

.header {
  display: grid;
  grid-template-columns: auto 1fr auto auto auto;
  padding: var(--pagePadding);
  align-items: center;
  gap: var(--sp-s);
}

.segment-group {
  background-color: var(--c-button);
  padding: 0.2rem;
  border-radius: 10rem;
  display: inline-flex;
}

.colors-section {
  display: inline-grid;
  grid-template-columns: repeat(5, 1fr);
  max-width: max-content;
  gap: var(--sp-xs);
}

.avatars-grid {
  display: grid;
  gap: var(--sp-l) var(--sp-s);
  grid-template-columns: repeat(auto-fill, minmax(8rem, 1fr));
  padding: var(--pagePadding);
}

.avatar-container {
  display: grid;
  gap: var(--sp-s);
  padding: 0 var(--sp-m);
  font-size: 0.8rem;
}

.avatar-section {
  display: flex;
  justify-content: center;
  align-items: center;
}

.name-input {
  padding: var(--textbox);
  font: inherit;
  color: inherit;
  border: 1px solid transparent;
  transition: 0.5s;
  width: 100%;
  text-align: center;
  border-radius: 100rem;
  background: transparent;
}

.name-input:hover {
  border-color: var(--c-fieldHover);
  transition: 0.2s;
}

.name-input:focus {
  border-color: var(--c-fieldFocus);
  outline: none;
}

.size-dot-btn {
  appearance: none;
  border: none;
  font: inherit;
  color: inherit;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--buttonHeight);
  height: var(--buttonHeight);
  background: transparent;
  border-radius: 20rem;
  cursor: pointer;
  color: var(--c-fade);
}

.size-dot-btn--selected {
  background-color: var(--c-background);
  color: inherit;
}

.size-dot-btn:hover:not(.size-dot-btn--selected) {
  background-color: var(--c-buttonHover);
  color: inherit;
}

.size-dot {
  display: block;
  background-color: currentColor;
  border-radius: 10rem;
}
</style>
