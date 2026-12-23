// Command names (help, next, man, ...) and anything in backticks are typed by the
// reader, so they stay in English inside these strings.
export const terminal = {
  label: 'Terminal',
  close: 'esc to close',
  welcome: 'Happy Hacking Space, {city}. Type `help`.',
  help: {
    next: 'what is on this week',
    tools: 'the tools we build, with `man <tool>` for one',
    rules: 'the rules, or open poster n',
    log: 'what people are doing on GitHub, live',
    ls: 'every page; `open <page>` to go',
    grep: 'search events, posts, projects and people',
    issues: 'open work anyone can pick up',
    join: 'get in',
    stats: 'numbers, live',
    fortune: 'a line from the people who came before',
    glider: 'the hacker emblem',
    jazari: 'who programmed machines here first',
    ctf: 'six flags are hidden in this site',
    mcp: 'connect your AI agent to this site',
    finger: "light up one person's leaves in the oak",
    fox: 'find the fox at the gate',
    snow: 'turn the winter theme on or off',
    theme: 'switch the theme: main, winter, spring, summer, autumn or auto'
  },
  log: { empty: 'No activity has loaded yet. Try again in a moment.' },
  rules: { missing: 'No rule {n}. Rules go from {first} to {last}.' },
  man: {
    missing: 'No manual entry for {name}. Try `tools`.',
    ask: 'What manual page do you want? Try `man vt`.',
    // Manual page section headings, padded to ten columns in the output.
    name: 'NAME',
    about: 'ABOUT',
    install: 'INSTALL',
    source: 'SOURCE',
    meaning: ', Kurdish for "{meaning}"'
  },
  join: { opening: 'Opening {url}' },
  open: { missing: 'No such page: {page}. Try {pages}.', none: '(none)' },
  date: {
    // The time written with semicolons between places, as sexagesimal numbers are.
    base60: '{h};{m};{s} in base 60, as written in Babylon. See it in clay:'
  },
  grep: {
    usage: 'Usage: grep <words>, for example `grep git workshop`.',
    none: 'Nothing matches "{query}".',
    down: 'Search is unavailable right now.'
  },
  issues: {
    total: '{total} open issues nobody has claimed. Newest newcomer-friendly first:',
    howTo: 'Comment that you are on it, then open a pull request. That is rule #2.',
    down: 'GitHub is not answering right now.'
  },
  mcp: { intro: 'Connect your agent to this site:', then: 'Then ask it what is on this week.' },
  ctf: {
    intro: 'Six flags are hidden in this website. Format: HHS{...}. Found {found} of {total}.',
    // One hint per hidden flag, in the order the flags are listed in src/lib/ctf.ts.
    hints: {
      '1': 'Developers keep their tools open. So should you.',
      '2': 'Robots are told where not to go. Read what they are told.',
      '3': 'Ask the space whether it is open, then look past the body.'
    },
    submit: 'Submit one with `submit HHS{...}`. Found all six? Show this at a meetup.'
  },
  submit: {
    usage: 'Usage: submit HHS{...}',
    https: 'Flags can only be checked over HTTPS.',
    wrong: 'Not a flag. Keep hacking.',
    all: 'Correct. That is all {total}. Come show us at a meetup: you have earned a sticker.',
    some: 'Correct. {found} of {total} found.'
  },
  finger: { usage: 'usage: finger <github login>', lighting: "Lighting up {login}'s leaves in the oak." },
  whoami: 'guest. Run `join` to change that.',
  stats: {
    events: '{n} events since 2022',
    merges: '{n} pull requests merged by people',
    tools: '{n} open-source tools',
    stars: '{n} stars across our repositories, live'
  },
  // Quotes and who said them. Keep the names as they are; translate the rest.
  fortunes: {
    torvalds: { quote: 'Talk is cheap. Show me the code.', by: 'Linus Torvalds, 2000' },
    raymond: { quote: 'Release early. Release often.', by: 'Eric S. Raymond, The Cathedral and the Bazaar' },
    linusLaw: { quote: 'Given enough eyeballs, all bugs are shallow.', by: "Linus's Law, as named by Eric S. Raymond" },
    kay: { quote: 'The best way to predict the future is to invent it.', by: 'Alan Kay' },
    dijkstra: { quote: 'Simplicity is prerequisite for reliability.', by: 'Edsger W. Dijkstra' },
    knuth: { quote: 'Premature optimization is the root of all evil.', by: 'Donald Knuth' },
    babylon: { quote: 'This is the procedure.', by: 'how Babylonian clay tablets end their algorithms, ~1800 BC' },
    mentor: { quote: 'My crime is that of curiosity.', by: 'The Mentor, Phrack #7, 1986' },
    // Deliberate mock German from the original sign: keep it untranslated.
    blinkenlights: { quote: 'Zo relaxen und watschen der blinkenlichten.', by: 'computer room sign, early 1960s' },
    stallman: { quote: 'May you have happy hacking.', by: 'Richard Stallman, on the farewell he coined' }
  },
  glider: {
    about: 'The glider from Conway’s Game of Life, proposed as the hacker emblem in 2003.',
    moves: 'It moves one cell diagonally every four generations. Draw on the home page grid to make your own.',
    link: '/culture#emblem: the story, and a board to play with'
  },
  // Printed one line each, so keep every line about as long as the English.
  jazari: {
    line1: 'Ismail al-Jazari served the Artuqid court in Amed. His Book of Knowledge of',
    line2: 'Ingenious Mechanical Devices was completed there in 1206.',
    line3: 'It explains how to build 50 machines. One, a musical automaton, played whatever',
    line4: 'rhythm you set with pegs on a drum: arguably one of the first programmable machines.',
    line5: 'Open source, 820 years ago, in this city.'
  },
  door: {
    unknown: 'No signal from the door lock right now.',
    // {state} is what the lock reports, as a raw value such as "open".
    stale: 'The lock last reported {state}. Nothing newer since.',
    staleOn: 'The lock last reported {state} on {date}. Nothing newer since.',
    open: 'The door is unlocked: someone is in the space. Come by.',
    closed: 'The door is locked. Nobody is in right now.'
  },
  fox: 'The fox lives at the gate of the old city, at the bottom of every page.',
  sudo: 'Rule #2 says just do it. Not like that, though.',
  notFound: '{cmd}: command not found. Type `help`.'
}
