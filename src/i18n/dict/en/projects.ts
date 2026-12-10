export const projects = {
  meta: {
    title: 'Projects',
    description: 'Open-source security, OSINT and AI tools built by the Happy Hacking Space community.'
  },
  // Keyed by repository name. `meaning` is an English gloss of the tool's Kurdish name.
  tools: {
    vt: { summary: 'Spin up intentionally vulnerable labs like DVWA, Juice Shop and WebGoat from your terminal.' },
    sindoq: {
      meaning: 'box',
      summary: 'One API to run untrusted, AI-generated code in Docker, Podman, gVisor, Firecracker, Kubernetes or the cloud.'
    },
    gakido: { summary: 'A fast Python HTTP client that impersonates real browsers over HTTP/1.1, 2 and 3.' },
    dit: {
      meaning: 'found',
      summary: 'Tells you what an HTML page, form and each of its fields are for, using machine learning.'
    },
    funURL: { summary: 'A Swiss Army knife for URLs: parse, validate, modify, encode, decode and dedupe.' },
    pirebok: {
      meaning: 'witch',
      summary: 'A guided adversarial fuzzer that evolves payloads with evolutionary search.'
    },
    metamaska: { summary: 'Classifies malicious payloads: SQL injection, XSS, path traversal and command injection.' },
    witness: { summary: 'Captures web evidence and seals it with cryptographic integrity, so you can prove you saw it.' },
    osmctl: { summary: 'OpenStreetMap from the terminal: read, search, edit and contribute back to the map.' },
    hush: { summary: 'An invisible teleprompter in your MacBook notch that follows your voice. Runs locally.' },
    'awesome-hackathon': { summary: 'Tools and resources to help you build, design and win hackathons.' }
  },
  index: {
    lead: 'Everything we build is open source. Pick one, read the issues, open a pull request. That is the whole onboarding.',
    patternHint: 'Each pattern is seeded from the tool’s name. Hover to run it.',
    issues: {
      title: 'Pick something up',
      lead: '{count} open issues nobody has claimed yet. Newcomer-friendly ones come first. Comment that you are on it, then open a pull request.'
    },
    repos: {
      title: 'Every repository',
      lead: '{count} active, newest push first. Each one has a page here with its README.',
      // {time} is a short relative time like "3d ago"
      pushed: 'pushed {time}'
    },
    archived: {
      title: 'Archived',
      lead: 'Finished or set aside. Still readable, still forkable.'
    },
    merges: {
      title: 'A year of merges',
      recent: 'merged recently, by {count} people',
      byline: '{repo} by @{author}'
    },
    agents: {
      title: 'Use them from your agent',
      lead: 'Every tool ships as a skill for Claude Code, Codex and Gemini CLI.',
      mcp: 'Or connect your agent to this site:',
      skills: 'How the skills work',
      all: 'All repositories'
    }
  },
  repo: {
    archived: 'archived',
    pushed: 'pushed {time}',
    // {meaning} is the gloss from tools.*.meaning
    kurdishFor: 'Kurdish for “{meaning}”',
    oak: 'see its branch in the oak',
    contribute: 'contribute on github',
    noReadme: 'This repository has no README yet. Writing one is a good first pull request.',
    install: 'install',
    merged: 'merged recently',
    noMerges: 'No merged pull requests yet. Yours could be the first.',
    all: 'all projects',
    commits: {
      title: '{count} commits in 52 weeks',
      label: '{count} commits in the last 52 weeks',
      week: '{count} commits',
      start: 'a year ago',
      end: 'this week'
    }
  }
}
