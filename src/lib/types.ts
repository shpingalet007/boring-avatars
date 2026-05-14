export type AvatarProps = {
  name: string
  colors: string[]
  title?: boolean
  square?: boolean
  size?: number | string
}

export type AvatarVariant =
  | 'pixel'
  | 'bauhaus'
  | 'ring'
  | 'beam'
  | 'sunset'
  | 'marble'
