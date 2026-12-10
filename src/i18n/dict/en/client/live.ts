export const live = {
  // One line of GitHub activity. Reorder the three parts to fit the language's word order.
  line: '<who/> <what/> <repo/>',
  // What someone did on GitHub; goes into <what/> above.
  activity: {
    pushed: 'pushed to',
    mergedPr: 'merged a pull request in',
    openedPr: 'opened a pull request in',
    reviewedPr: 'reviewed a pull request in',
    openedIssue: 'opened an issue in',
    closedIssue: 'closed an issue in',
    commented: 'commented in',
    starred: 'starred',
    forked: 'forked',
    released: 'released',
    created: 'created'
  },
  ago: { s: '{n}s ago', m: '{n}m ago', h: '{n}h ago', d: '{n}d ago' },
  // The same spans without "ago", as in "door open, 5m".
  span: { s: '{n}s', m: '{n}m', h: '{n}h', d: '{n}d' },
  countdownDays: '{n}d',
  // T-minus, counting down to an event.
  countdown: 'T-{time}',
  spanDays: '{d}d {h}h {m}m',
  spanHours: '{h}h {m}m {s}s',
  door: {
    states: { open: 'open', closed: 'closed' },
    openText: 'Someone is in the space right now.',
    closedText: 'Nobody is in the space right now.',
    unknownText: 'The door sensor is not reporting.',
    staleText: 'The door sensor has not reported recently.',
    noSignal: 'door: no signal',
    lastSeen: 'door: last seen {state}',
    lastSeenOn: 'door: last seen {state} on {day}',
    state: 'door {state}',
    stateFor: 'door {state}, {span}'
  },
  cityTime: '{city} {time}',
  happeningNow: 'happening now',
  happeningNowTitle: 'happening now: {title}',
  // <time/> is a running countdown like 2d 04:10:33.
  nextIn: '{title} in <time/>',
  feedNote: 'live from github, refreshes every 30s',
  board: {
    cityTime: '{city} time',
    door: 'door',
    doorLastSeen: 'door, last seen {state} {day}',
    noSignal: 'no signal',
    nextEvent: 'next event',
    stars: 'stars, all repos'
  },
  stream: {
    streaming: 'streaming now',
    checking: 'checking the stream…',
    offAir: 'off air',
    onAir: 'on air',
    onAirTitle: 'on air: {title}',
    watching: '{n} watching',
    started: 'started {ago}'
  }
}
