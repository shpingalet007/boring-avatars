import type { App } from 'vue'
import Avatar from './Avatar.vue'
import AvatarBauhaus from './components/AvatarBauhaus.vue'
import AvatarBeam from './components/AvatarBeam.vue'
import AvatarMarble from './components/AvatarMarble.vue'
import AvatarPixel from './components/AvatarPixel.vue'
import AvatarRing from './components/AvatarRing.vue'
import AvatarSunset from './components/AvatarSunset.vue'

export { Avatar, AvatarBauhaus, AvatarBeam, AvatarMarble, AvatarPixel, AvatarRing, AvatarSunset }
export type { AvatarProps, AvatarVariant } from './types'

export default {
  install(app: App) {
    app.component('BoringAvatar', Avatar)
    app.component('AvatarBauhaus', AvatarBauhaus)
    app.component('AvatarBeam', AvatarBeam)
    app.component('AvatarMarble', AvatarMarble)
    app.component('AvatarPixel', AvatarPixel)
    app.component('AvatarRing', AvatarRing)
    app.component('AvatarSunset', AvatarSunset)
  },
}
