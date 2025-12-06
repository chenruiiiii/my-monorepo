export interface RadioItem {
  id: number
  authorName: string
  picUrl: string
  desc: string
}

export interface RadioList {
  id: string
  radioName: string
  radios: RadioItem[]
}
