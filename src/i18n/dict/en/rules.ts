export const rules = {
  // The three rules, by number. Other pages (home, conduct, terminal) read them from here too.
  // Rule zero sits under the other three; its title stays in the original in every language.
  zero: { title: "A life of pirêze can’t be lived straight", meaning: "“Pirêze hayat doxrî yaşanmaz.” Pirêze is the stubble left in the field after the harvest. In Amed it also means a lie.", body: "While the stubble covers the soil, nothing new can grow. Clear it first: say what is true, about the code, about each other and about this city. The other three rules stand on that ground.", read: "Read the essay" },
  items: {
    '1': {
      title: 'Be excellent to each other',
      body: 'Everything else rests on this. Disagree on code, never on people. Help the newcomer the way someone once helped you.'
    },
    '2': {
      title: 'Do-ocracy',
      body: 'If you want something done, do it. Nobody needs permission to fix the broken thing, start the project or run the event. But remember rule #1 while you do.'
    },
    '3': {
      title: 'Knowing is owing',
      body: 'What you know is not yours to keep. Teach the workshop, write the README, answer the question you once had.'
    }
  },
  index: {
    metaTitle: 'Rules',
    metaDescription: 'The three rules of Happy Hacking Space, and the hacker ethic they come from.',
    title: 'Three rules',
    lead: 'The rulebook is short on purpose. Remember these and you know how things work here.',
    // Screen reader prefix before each rule title.
    ruleLabel: 'Rule {n}: ',
    poster: 'open the poster and print it',
    originTitle: 'Where the rules come from',
    origin:
      '“Be excellent to each other” and do-ocracy are how hackerspaces like Noisebridge have run for years. Underneath them sits the older hacker ethic: Steven Levy wrote it down in 1984, and the Chaos Computer Club added two lines about data that matter even more to a space that builds security tools.',
    originLink: 'the story behind it'
  },
  // Levy's six principles (Hackers, 1984) and the two the Chaos Computer Club added.
  ethic: {
    access: 'Access to computers, and anything that might teach you how the world works, should be unlimited and total.',
    information: 'All information should be free.',
    authority: 'Mistrust authority. Promote decentralization.',
    judged: 'Hackers should be judged by their hacking, not by degrees, age, race or position.',
    art: 'You can create art and beauty on a computer.',
    better: 'Computers can change your life for the better.',
    litter: "Don't litter other people's data.",
    publicData: 'Make public data available, protect private data.'
  },
  poster: {
    metaTitle: 'Rule #{n}: {title}',
    kicker: 'Happy Hacking Space, rule',
    // <br/> marks where the line breaks on the printed poster.
    tagline: 'A community space for<br/>hackers, crafters, explorers',
    print: 'Print this poster'
  }
}
