<p align="center"><img width="120" alt="Happy Hacking Space" src="public/flag.svg"></p>
<h1 align="center"><a href="https://happyhacking.space">Happy Hacking Space</a></h1>

The source for happyhacking.space: events, hackathons, workshops, projects, blog, rules, people and brand, all in one Next.js app.

## Development

```sh
npm install
GITHUB_TOKEN=... npm run dev
```

`GITHUB_TOKEN` is optional but the anonymous GitHub API limit runs out quickly. Use a fine-grained token limited to public repositories; the code also filters out anything private. For the live door state, also set `SEAM_API_KEY` and `LOCK_DEVICE_ID`; for the newsletter signup, `LOOPS_API_KEY`.

## Adding content

- Event: add a Markdown file to `content/events/`. See an existing file for the frontmatter.
- Team member: add an entry to `content/team.json` and a photo to `public/team/`.
- Blog post: add a Markdown file to `content/blog/`.
- Project: every public repository already has a page; add an entry to `src/lib/projects.ts` to feature it.

See [AGENTS.md](AGENTS.md) for conventions, written for people and coding agents alike.

## License

MIT
