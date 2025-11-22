// src/types/styled.d.ts
import "styled-components"

declare module "styled-components" {
  export interface DefaultTheme {
    color: {
      primary: string
      secondary: string
    }
    size: any
    mixin: {
      wrapv1: any
      textNowrap: any
    }
  }
}