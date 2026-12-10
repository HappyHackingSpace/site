export const home = {
  // How far off an upcoming event is, on the departure board.
  status: { today: 'today', tomorrow: 'tomorrow', inDays: 'in {n} days' },
  hero: {
    lede: 'We are hackers from in and around Mesopotamia who hack together. Open source, open doors, every week in {city}.',
    join: 'Join us',
    // <pattern/> is a small drawing of the Game of Life pattern, with its name.
    oak: 'This oak is {weeks} weeks of HHS, grown from the record. Each of {merges} merged pull requests is a clump of leaves shaped like a <pattern/>, on its project’s branch. Each year is a limb, each meetup series a root, and every workshop, hackathon and talk an acorn on the ground. Hover anything to see what it is. New merges sprout while you watch.'
  },
  departures: {
    title: 'Something leaves every week.',
    lede: 'Meetups in {city} cafés, talks online, workshops anyone can teach. Pick one and show up. Nobody checks what you know.',
    all: 'All {count} events since {year}'
  },
  jazari: {
    kicker: 'Amid, 1206',
    title: 'Someone in this city programmed a machine 820 years ago.',
    p1: 'Ismail al-Jazari served the Artuqid court of Diyar Bakr. In 1206, in Amid, he finished the <em>Book of Knowledge of Ingenious Mechanical Devices</em>: fifty machines, each with instructions to build it.',
    p2: 'One was a band of automaton musicians. Pegs on a turning drum lifted levers that played them, so moving the pegs changed the music. It is arguably one of the first programmable machines, and he wrote down how it worked for anyone to build.',
    try: 'Move the pegs and turn the drum.'
  },
  tools: {
    title: 'We build the tools we wanted to learn with, in the open.',
    // <count/> is the live star count.
    stars: '<count/> stars across our repositories, counted live.',
    patternHint: 'Each pattern is seeded from the tool’s name. Hover to run it.',
    agentTitle: 'Your agent can use them too.',
    // The tags are links to the files llms.txt, events.ics and spaceapi.json.
    agentBody: 'Every tool ships as a skill for Claude Code, Codex and Gemini CLI. Machines also get <llms/>, <ics/> and <spaceapi/>.',
    mcpHint: 'The second line connects your agent to this site: ask it what is on this week, or whether the space is open.',
    skills: 'How the skills work'
  },
  rules: {
    title: 'Three rules. Everything else is up to whoever shows up.'
  },
  photos: {
    hint: 'Hover a photo to see it as it was.',
    group: 'The community in a group photo after an event',
    laptop: 'Two hackers working at a sticker-covered laptop',
    talk: 'A speaker pointing at a slide during a talk',
    table: 'Hackers gathered around laptops at a long table',
    trophy: 'A smiling participant holding a trophy',
    stage: 'Students presenting their project on stage'
  },
  kinds: {
    title: 'Besides the weekly meetups.',
    hackathons: { label: 'hackathons', body: 'A weekend and a problem from this city.' },
    workshops: { label: 'workshops', body: 'AI, Git, 3D printing, electronics, taught by members.' },
    amas: { label: 'AMAs', body: 'People we wanted to ask, answering live.' },
    posts: { label: 'posts', body: 'What members built and learned, written up.' }
  },
  cta: {
    title: 'Show up once.',
    body: 'That is the whole application. Join the community on WhatsApp to hear about the next meetup, then come say hi. Beginners are the point.',
    join: 'Join the community',
    github: 'Start on GitHub'
  },
  activity: {
    label: '{total} pull requests merged by people in the last {weeks} weeks',
    // {date} is a day like 2026-03-14.
    day: '{date}: {count} merged',
    caption: '{total} pull requests merged by people in {weeks} weeks. One square, one day.'
  },
  // Game of Life patterns, named the way the Life community names them.
  patterns: {
    merge: { name: 'glider', meaning: 'a merged pull request. The hacker emblem: small, and it keeps moving.' },
    meetup: { name: 'blinker', meaning: 'a weekly meetup. Period two: it keeps coming back, always in the same place.' },
    workshop: { name: 'spaceship', meaning: 'a workshop. It carries something to the other side of the universe.' },
    hackathon: { name: 'R-pentomino', meaning: 'a hackathon. Five cells that stay chaotic for 1,103 generations.' },
    event: { name: 'pi-heptomino', meaning: 'a talk, AMA or one-off event. It grows into something bigger than it started.' }
  }
}
