// The source language. Every other dictionary has this shape, and any string it
// leaves out falls back to the English here.
import { client } from './en/client'
import { common } from './en/common'

const en = { client, common }

export type Dict = typeof en
export default en
