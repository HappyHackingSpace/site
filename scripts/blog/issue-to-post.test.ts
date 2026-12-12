import { describe, expect, it } from 'vitest'
import { parseForm, toPost } from './issue-to-post.mjs'

const body = `### Title\n\nDoor sensor\n\n### Author\n\nAda\n\n### Summary\n\nHow it works.\n\n### Topic\n\nAI and data\n\n### Tags\n\nHardware, ESP32\n\n### Post\n\nIntro\n\n### Wiring\n\nRed to 3V3.\n\n### Before you send\n\n- [X] I wrote this post`

describe('blog issue form', () => {
  it('keeps headings inside the post', () => {
    expect(parseForm(body).post).toBe('Intro\n\n### Wiring\n\nRed to 3V3.')
  })
  it('writes front matter the blog reads', () => {
    expect(toPost(parseForm(body), '2026-12-12')).toBe('---\ntitle: "Door sensor"\nsummary: "How it works."\npublishedAt: "2026-12-12"\nauthor: "Ada"\ntopic: "ai"\ntags: ["hardware","esp32"]\n---\n\nIntro\n\n### Wiring\n\nRed to 3V3.\n')
  })
})
