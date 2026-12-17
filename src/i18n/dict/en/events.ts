export const events = {
  index: {
    metaDescription: 'Meetups, workshops and talks at Happy Hacking Space in {city} and online.',
    title: 'Events',
    lead: '{count} events since {since}. Open to anyone. Times are {city} time, UTC+3.',
    subscribe: '+ subscribe in your calendar',
    departing: 'Departing soon',
    // Shown on the departure board next to each upcoming event.
    status: { today: 'today', tomorrow: 'tomorrow', inDays: 'in {n} days' },
    archiveTitle: 'Every event we have run',
    archiveLead: 'One row per year, one cell per week. Brighter cells had more than one event.',
    wall: {
      title: 'The poster wall',
      lead: '{posters} posters announced {events} events. Point at one to see it; the number is how many events it announced.'
    },
    glossary: {
      title: 'Words we use',
      lead: 'Shorthand you will see in our chats and posts.',
      items: {
        hhs: '<b>HHS</b>: Happy Hacking Space, us.',
        weekly: '<b>Weekly</b>: HHS Weekly, our weekly meetup at the space.',
        hhh: '<b>HHH</b>: Happy Hacker Hour, our monthly evening meetup at a café.',
        at: '<b>@place</b>: where someone is right now. “@nevada” means at Nevada, a coffee shop in {city}.'
      }
    },
    years: 'Years',
    // Per-year summary line, e.g. "24 events, 10 one-off, 3 running series".
    year: {
      summary: '{events}, {oneOffs}',
      summaryWithSeries: '{events}, {oneOffs}, {series}',
      eventsOne: '{n} event',
      eventsOther: '{n} events',
      oneOffs: '{n} one-off',
      series: '{n} running series'
    }
  },
  detail: {
    // {day} is the weekday name, lowercased.
    departed: 'departed {day}',
    canceled: 'canceled {day}',
    departing: 'departing {day}',
    seriesNumber: 'Number {n} of this event in the archive',
    time: '{year}, {start} to {end} {city} time',
    canceledNote: 'This event was canceled.',
    where: 'where',
    directions: 'directions',
    repeats: 'repeats',
    hostedBy: 'hosted by',
    attend: 'Join the community to attend',
    addToCalendar: 'Add to calendar',
    next: 'See what leaves next',
    recording: { label: 'Play the recording', note: 'loads the YouTube player' }
  },
  collection: {
    comingUp: 'Coming up',
    past: 'Past'
  },
  hackathons: {
    metaDescription: 'Hackathons and code jams run by Happy Hacking Space in {city}.',
    title: 'Hackathons',
    lead: 'A weekend, a problem from this city, and a room of people who decide to build the answer. Cultural heritage, transport, code jams.',
    guide: 'our guide to winning one',
    empty: 'No hackathon is scheduled right now. Want to run one? That is rule #2.',
    partners: {
      title: 'Organized with partners',
      lead: 'Worldwide hackathons with an edition in {city}, run together with others.',
      spaceApps2026: 'Two days, free, on NASA’s open data. A member was the Local Lead for the second year and HHS was the local organizing partner, with mentors and jury from the community.',
      spaceApps2025: 'HHS members on the organizing team, mentoring the teams and on the jury.',
      daydream2025: 'The local edition of Daydream, the worldwide game jam for teenagers. 24 hours, five games made.'
    }
  },
  workshops: {
    metaDescription: 'Hands-on workshops at Happy Hacking Space: AI, Git, 3D printing, electronics and more.',
    title: 'Workshops',
    lead: 'AI for kids and for women, Git like a pirate, 3D printing, pixel art, electronics labs. Every workshop is taught by a member who learned it first. Knowing is owing.',
    empty: 'No workshop is scheduled right now. Know something worth teaching? Run one.'
  },
  amas: {
    metaTitle: 'AMAs',
    metaDescription: 'Ask-me-anything sessions with people the community wanted to talk to.',
    title: 'Ask me anything',
    lead: 'We call someone we have always wanted to talk to, and the whole community comes to ask questions live.',
    empty: 'No AMA is booked right now. Who should we call next? Tell us in the community.'
  }
}
