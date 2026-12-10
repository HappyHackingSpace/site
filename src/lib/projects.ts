export type Project = {
  name: string
  repo: string
  summary: string
  // The Kurdish word behind the name, when there is one.
  meaning?: string
  install?: string
  skill?: boolean
}

const gh = (repo: string) => `https://github.com/HappyHackingSpace/${repo}`

export const projects: Project[] = [
  {
    name: 'vt',
    repo: gh('vt'),
    summary: 'Spin up intentionally vulnerable labs like DVWA, Juice Shop and WebGoat from your terminal.',
    skill: true
  },
  {
    name: 'sindoq',
    repo: gh('sindoq'),
    meaning: 'box',
    summary: 'One API to run untrusted, AI-generated code in Docker, Podman, gVisor, Firecracker, Kubernetes or the cloud.',
    skill: true
  },
  {
    name: 'gakido',
    repo: gh('gakido'),
    summary: 'A fast Python HTTP client that impersonates real browsers over HTTP/1.1, 2 and 3.',
    skill: true
  },
  {
    name: 'dît',
    repo: gh('dit'),
    meaning: 'found',
    summary: 'Tells you what an HTML page, form and each of its fields are for, using machine learning.',
    skill: true
  },
  {
    name: 'funURL',
    repo: gh('funURL'),
    summary: 'A Swiss Army knife for URLs: parse, validate, modify, encode, decode and dedupe.',
    skill: true
  },
  {
    name: 'durbin',
    repo: gh('durbin'),
    meaning: 'far-seeing',
    summary: 'An OSINT platform in Go for identity resolution, infrastructure mapping and link analysis.'
  },
  {
    name: 'pîrebok',
    repo: gh('pirebok'),
    meaning: 'witch',
    summary: 'A guided adversarial fuzzer that evolves payloads with evolutionary search.',
    install: 'pip install pirebok'
  },
  {
    name: 'metamaska',
    repo: gh('metamaska'),
    summary: 'Classifies malicious payloads: SQL injection, XSS, path traversal and command injection.'
  },
  {
    name: 'witness',
    repo: gh('witness'),
    summary: 'Captures web evidence and seals it with cryptographic integrity, so you can prove you saw it.'
  },
  {
    name: 'osmctl',
    repo: gh('osmctl'),
    summary: 'OpenStreetMap from the terminal: read, search, edit and contribute back to the map.'
  },
  {
    name: 'hush',
    repo: gh('hush'),
    summary: 'An invisible teleprompter in your MacBook notch that follows your voice. Runs locally.'
  },
  {
    name: 'awesome-hackathon',
    repo: gh('awesome-hackathon'),
    summary: 'Tools and resources to help you build, design and win hackathons.'
  }
]

export const skillsInstall = '/plugin marketplace add happyhackingspace/skills'
// The skills repository's page on this site.
export const skillsRepo = '/projects/skills'
