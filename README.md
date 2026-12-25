<p align="center"><img width="120" alt="Happy Hacking Space" src="public/flag.svg"></p>
<h1 align="center"><a href="https://happyhacking.space">Happy Hacking Space</a></h1>

The source for [happyhacking.space](https://happyhacking.space): events, hackathons, workshops, projects, the blog, rules, people and brand of Happy Hacking Space, a hackerspace in Amed run by its community. One Next.js app, in 17 languages.

## Development

```sh
npm install
npm run dev
```

Everything works without configuration. These environment variables turn on the live parts:

| Variable | What it enables |
| --- | --- |
| `GITHUB_TOKEN` | Projects, contributors and activity without hitting the anonymous rate limit. A fine-grained token for public repositories is enough. |
| `LOOPS_API_KEY` | The newsletter signup. |
| `AIRTABLE_LEDGER_PAT` | The donations ledger on the Philanthropy page (read-only). |
| `SEAM_API_KEY`, `LOCK_DEVICE_ID` | The door state straight from the lock. Without them the site reads the hourly door-status file. |
| `NEXT_PUBLIC_THEME` | `main`, `winter`, `spring`, `summer` or `autumn` shows that theme to everyone in any month. Unset, it follows the season (winter December to February, spring March to May, summer June to August, autumn September to November). Any page also takes `?theme=main`, `?theme=winter`, `?theme=spring`, `?theme=summer` or `?theme=autumn` to show a theme for that visit, and the terminal's `theme` switches it for one reader. |
| `BANNED_GITHUB_USERS`, `BANNED_NAMES` | People banned from the community, comma-separated, kept only in the environment. Logins are left out of everything read from GitHub; names are left out of the donations ledger. Files in this repository leave them out by not naming them. |

Before sending a change: `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`. CI runs the same.

## Adding content

- **Event:** open an [event issue](../../issues/new?template=event.yml). A maintainer adds `approved`, which opens a pull request with the event. To change or cancel one, use the [update form](../../issues/new?template=event-manage.yml).
- **Blog post:** open a [blog post issue](../../issues/new?template=blog-post.yml). Once approved, a pull request with the post is opened for review.
- **Team member:** add an entry to `content/team.json` and a photo to `public/team/`.
- **Project:** every public repository already has a page. Add it to `src/lib/projects.ts` to feature it.
- **Translations:** English is in `src/i18n/dict/en/`, every other language in `src/i18n/dict/<lang>.ts`. Tests check that each language has every string.

See [AGENTS.md](AGENTS.md) for conventions, written for people and coding agents alike.

## Security

Report vulnerabilities as described on [happyhacking.space/security](https://happyhacking.space/security).

## License

Code under the [MIT License](LICENSE.md). The logo, the fox, photos and other brand assets are not covered: see [happyhacking.space/brand](https://happyhacking.space/brand).
