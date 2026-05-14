<script setup lang="ts">
import { computed } from 'vue'
import type { AvatarProps, AvatarVariant } from './types'
import AvatarMarble from './components/AvatarMarble.vue'
import AvatarBauhaus from './components/AvatarBauhaus.vue'
import AvatarBeam from './components/AvatarBeam.vue'
import AvatarPixel from './components/AvatarPixel.vue'
import AvatarRing from './components/AvatarRing.vue'
import AvatarSunset from './components/AvatarSunset.vue'

const VARIANTS = {
  marble: AvatarMarble,
  bauhaus: AvatarBauhaus,
  beam: AvatarBeam,
  pixel: AvatarPixel,
  ring: AvatarRing,
  sunset: AvatarSunset,
  geometric: AvatarBeam,   // deprecated, use 'beam'
  abstract: AvatarBauhaus, // deprecated, use 'bauhaus'
} as const

interface Props extends AvatarProps {
  variant?: AvatarVariant
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'marble',
  colors: () => ['#92A1C6', '#146A7C', '#F0AB3D', '#C271B4', '#C20D90'],
  name: 'Clara Barton',
  title: false,
  size: '40px',
  square: false,
})

const component = computed(
  () => VARIANTS[props.variant as keyof typeof VARIANTS] ?? AvatarMarble,
)
</script>

<template>
  <component :is="component" v-bind="props" />
</template>
