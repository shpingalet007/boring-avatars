# boring-avatars — Vue 3 port

This is a **Vue 3 fork** of the official [boring-avatars](https://github.com/boringdesigners/boring-avatars) React library.

- Official upstream (React): https://github.com/boringdesigners/boring-avatars
- Playground repo: https://github.com/boringdesigners/boring-avatars-playground

---

## File structure

```
src/lib/
  Avatar.vue               ← variant-selector component (was index.tsx)
  index.ts                 ← Vue plugin + named exports (was index.tsx)
  types.ts                 ← AvatarProps, AvatarVariant (no React types)
  utilities.ts             ← unchanged — pure functions, zero framework dependency
  vite-env.d.ts            ← declares *.vue module type for TypeScript
  components/
    AvatarBauhaus.vue
    AvatarBeam.vue
    AvatarMarble.vue
    AvatarPixel.vue        ← uses v-for on computed pixelRects (not 64 hardcoded rects)
    AvatarRing.vue
    AvatarSunset.vue
src/demo/
  main.ts
  App.vue
  Playground.vue
  ui-system/
    Button.vue
    Segment.vue
    ColorDot.vue           ← native <input type="color">, no react-color dependency
    index.ts
```

---

## Porting upstream changes

When the official repo gets new commits, the files most likely to change are:

| Upstream file | Action |
|---|---|
| `src/lib/utilities.ts` | Copy directly — zero porting needed |
| `src/lib/components/avatar-*.tsx` | Port data logic + SVG markup using the table below |
| `src/lib/components/types.ts` | Mirror in `src/lib/types.ts`, drop `SVGProps<SVGSVGElement>` |
| `src/lib/index.tsx` | If new variant added, update `Avatar.vue`, `index.ts`, `types.ts` |

Changes to the upstream demo are **not relevant** — this repo has its own Vue demo.

### Adding a new variant

1. Create `src/lib/components/AvatarNewVariant.vue`
2. Add to `VARIANTS` in `src/lib/Avatar.vue`
3. Add `'new-variant'` to the `AvatarVariant` union in `src/lib/types.ts`
4. Add named export and `app.component(...)` call in `src/lib/index.ts`

---

## React → Vue translation reference

| React pattern | Vue 3 equivalent |
|---|---|
| `React.useId()` | `useId()` from `'vue'` (requires Vue ≥ 3.5) |
| `{title && <title>{name}</title>}` | `<title v-if="title">{{ name }}</title>` |
| `{cond ? <A /> : <B />}` | `<A v-if="cond" /><B v-else />` |
| `...otherProps` spread on SVG root | `defineOptions({ inheritAttrs: false })` + `v-bind="$attrs"` on root |
| `SVGProps<SVGSVGElement>` in props type | Dropped — extra SVG attrs flow through `$attrs` automatically |
| `const data = fn(name, colors)` in render | `const data = computed(() => fn(props.name, props.colors))` |
| `rx={square ? undefined : SIZE * 2}` | `:rx="square ? undefined : SIZE * 2"` — Vue removes attr when `undefined` |
| `style={{ mixBlendMode: 'overlay' }}` | `:style="{ mixBlendMode: 'overlay' }"` |
| `strokeWidth={2}` / `stopColor` / `floodOpacity` | `stroke-width="2"` / `:stop-color` / `flood-opacity` (kebab-case in Vue SVG templates) |

**SVG attribute casing:** Vue templates use kebab-case for SVG attributes with hyphens. Static values are plain attributes; dynamic values use `:attr="expr"`.

---

## Build and version constraints

```
npm run dev    → Vite dev server (playground demo)
npm run build  → dist/index.js (~16 kB, gzip ~4 kB), vue externalized, no React
```

- `@vitejs/plugin-vue` must be **v6.x** (v5.x only supports Vite ≤ 6; this project uses Vite 8)
- `@vue/tsconfig` must be **≥ 0.9.1** (earlier versions require TypeScript 5.x; this project uses TypeScript 6)
- Vue peer dependency is **≥ 3.5.0** (required for `useId()`)
