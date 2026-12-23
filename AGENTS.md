<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Happy Hacking Space site

One Next.js app for everything HHS publishes. Content is plain files so a person or an agent can change the site with one small pull request. Content lives on the site: link out only for actions (joining WhatsApp, contributing on GitHub).

Content
- `content/events/` holds events as Markdown with flat frontmatter. One-off events go in `past/` or `upcoming/`; series definitions go in `recurring/` (`cadence`, `next`, `durationMinutes`). Times are local time in Amed (UTC+3), written without an offset. Hackathons, workshops and AMAs are filtered from these by title.
- `content/blog/` holds posts; `content/pages/` holds long-form pages (philosophy). A post's `icon:` names its animated 16x16 pixel icon from `src/lib/pixel-icons.ts` (draw a new one there if none fits; topic tags map to icons in `tagIcons`).
- `content/team.json` holds the team (`acknowledged: true` marks past members); photos live in `public/team/`. Each member's `team` places them in the structure in `src/lib/team.ts` (`structure`): HQ teams, campus clubs (`dicle`, `sirnak`), high school. A club's people are the members whose `team` is the club id. The board is in `board` in the same file.
- The shop catalog is `src/lib/shop.ts` (prices in kuruş, `null` until set). Checkout goes through `src/lib/payments.ts`; with no `PAYMENT_PROVIDER` it answers that payments are closed.
- `src/lib/projects.ts`, `src/lib/rules.ts`, `src/lib/culture.ts`, `src/lib/sitemap.ts` and `src/lib/organization.ts` hold curated projects, the three rules, the hacker-culture lineage, the page map and the registered nonprofit identity. Keep the identity verbatim: reviewers match it against the registry.
- Every public repository gets `/projects/<repo>` with its README; the code of conduct and security policy render from the org's `.github` repository.

Live data
- `src/lib/github.ts` reads the GitHub API, cached with `'use cache'`. Set `GITHUB_TOKEN`: the anonymous limit (60 requests an hour) runs out. Every query is restricted to public repositories; keep it that way, since a token can see private ones.
- `src/lib/stream.ts` asks Kick whether the community is streaming; `src/lib/youtube.ts` reads the channel's public feed for recordings. Neither needs a key.
- `src/lib/door.ts` reads the door lock: directly from Seam when `SEAM_API_KEY` and `LOCK_DEVICE_ID` are set, otherwise from the file the door-status job commits. A report older than a week is shown as history, never as the current state.
- `/api/live` serves door, activity, stars, stream and the next events to the browser; `LiveProvider` polls it every minute, and the CDN caches it for 30 seconds. `/api/search` and `/api/issues` back the terminal's `grep` and `issues`.

Languages
- Every page lives under `src/app/[lang]/`. English is served at unprefixed paths (`src/proxy.ts` rewrites them to `/en`); other languages get a prefix (`/kmr`, `/ckb`, `/tr`, ...). The proxy sends first-time visitors to their browser's language and remembers a choice made in the language picker.
- `src/i18n/locales.ts` lists the languages, their script direction and how each names the city: Amed in English and every Kurdish dialect, Diyarbakır in Turkish. The registered postal address stays as registered.
- Copy lives in dictionaries, never in components. English is `src/i18n/dict/en/` (split by page; `client/` is what client components need and ships to the browser). Each other language is one file, `src/i18n/dict/<code>.ts`, with the same keys; a missing key falls back to English.
- Server components call `getT()` from `@/i18n/server` (it reads the language with `next/root-params`); client components call `useI18n()`. Use `fmt()` for `{placeholders}` and `rich()` for `<tags>` so translators can reorder sentences. Import `Link` and `useRouter` from `@/i18n/` so links keep the reader's language.
- When adding a string, add it to English and to every language file. `src/i18n/dict.test.ts` fails on a missing key, a changed placeholder or tag, or an em dash. The Kurdish dialects other than Kurmanji and Sorani, and Zazaki, need review by native speakers.
- Use logical spacing (`ms-`, `pe-`, `start-`, `text-end`) so right-to-left languages mirror.

Design
- Tokens live in `src/app/globals.css` under `@theme`. Use the named colors (`basalt`, `void`, `panel`, `seam`, `mortar`, `chalk`, `dust`, `ash`, `shade`, `flag`, `go`, `stop`), never raw hex in class names. The flag yellow is the only accent; `go` and `stop` are for status.
- Type: Doto (`font-dot`) for display, Departure Mono (`font-pixel`) for labels and the terminal, Geist for reading.
- Motion comes from the Game of Life (`src/components/life/`). Respect `prefers-reduced-motion`.
- Seasonal themes (`src/lib/season.ts`) only add to the main theme. Winter, December through February: snow falls on every page (`src/components/snow.tsx`) and the footer swaps its space scene for a frozen lake with the fox skating on it (`src/components/fox/winter-scene.tsx`). Spring, March through May: petals drift down every page and the footer becomes a path inside the Hevsel Gardens below the walls, the fox after a butterfly (`src/components/fox/spring-scene.tsx`). Summer, June through August: the footer becomes the sea floor with the fox diving (`src/components/fox/summer-scene.tsx`). Autumn, September through November: leaves blow across every page and the footer becomes the oak grove below the walls, the fox leaping into leaf piles (`src/components/fox/autumn-scene.tsx`). The scenes are drawn by `src/components/fox/dot-field.ts`. Who decides the theme, first to last (`read` in `snow.tsx`): a `?theme=main`, `?theme=winter`, `?theme=spring`, `?theme=summer` or `?theme=autumn` link, for that tab; the reader's own choice, made with the terminal's `theme` or `snow`; `NEXT_PUBLIC_THEME`, for everyone; the calendar.
- One design language. Build every page body from `src/components/ui` and nothing ad hoc:
  - Page top: `PageHeader` (prompt, Doto title, Life band; `image` for pages about people). Never a custom hero.
  - Sections: `Section` (hairline, Geist h2, optional count and lead). Sub-headings use `text.h3`. No other heading styles.
  - Doto appears only in page titles, `Num` (numbers, times, dates as data), and `Statement`. Never as a section or card heading.
  - Labels: `Label` / `text.label` (Departure Mono, 12px, ash, sentence case). Yellow text is for numbers, active states and hover, not for labels.
  - Containers: `Panel` (1px white/10 border, rounded-xl, p-6; `dashed` for an empty place). No tinted or yellow-bordered boxes, no shadows.
  - Lists: `Bullets` (single lit cell markers). Numbered markers only for real sequences.
  - `Statement` is the one solid-yellow block; at most one per page (home join, philanthropy). Solid yellow elsewhere only for a featured pixel-icon tile and the rule posters.
  - Actions: `button.primary` / `button.secondary` (pills). Inline links: `text.link`.
  - Photos: `Photo` (monochrome on the dot screen, colour on hover or focus). Never a raw `<Image>` for community photos.
  - Icons: `PixelIcon` (16x16, plays on hover). No icon fonts or emoji.

Machine-readable: `/mcp` (a stateless MCP server, `src/app/mcp/route.ts`), `/llms.txt`, `/feed.xml`, `/events.ics`, `/spaceapi.json` and `/.well-known/security.txt` are generated from the same data. Update the data, not those routes.

Commands: `npm run dev`, `npm run build`, `npm run lint`, `npm run typecheck`, `npm test` (Vitest, `src/**/*.test.ts`). CI runs all of them.
