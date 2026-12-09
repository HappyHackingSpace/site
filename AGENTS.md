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

One Next.js app for everything HHS publishes. Content is plain files so a person or an agent can change the site with one small pull request.

- `content/events/` holds events as Markdown with flat frontmatter. One-off events go in `past/` or `upcoming/`; series definitions go in `recurring/` (`cadence`, `next`, `durationMinutes`). Times are Diyarbakır local time (UTC+3), written without an offset.
- `content/team.json` holds the team; photos live in `public/team/`.
- `src/lib/projects.ts`, `src/lib/rules.ts` and `src/lib/organization.ts` hold projects, the three rules and the registered nonprofit identity. Keep the identity verbatim: reviewers match it against the registry.
- Design tokens live in `src/app/globals.css` under `@theme`. Use the named colors (`basalt`, `wall`, `seam`, `mortar`, `dust`, `flag`), never raw hex in components. The flag yellow is the only accent.
- `/llms.txt` is generated from the same data. Update the data, not that route.

Commands: `npm run dev`, `npm run build`, `npm run lint`.
