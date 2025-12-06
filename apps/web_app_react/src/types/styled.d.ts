// src/types/styled.d.ts
import 'styled-components'

declare module 'styled-components' {
  export interface DefaultTheme {
    color: {
      theme: string
      secondary: string
      white: string
      whiteBg: string
    }
    size: any
    borderRadius: {
      small: string
      middle: string
      larger: string
    }
    mixin: {
      wrapv1: any
      textNowrap: any
    }
  }
}
