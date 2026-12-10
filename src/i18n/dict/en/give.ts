export const give = {
  meta: {
    title: 'Philanthropy',
    description: 'For companies, foundations and institutions: how to support Happy Hacking Space with rooms, hardware, events and people.'
  },
  title: 'Philanthropy',
  lead: 'For companies, foundations and institutions that want more people in {city} building things with computers.',
  noMoney: {
    label: 'before anything else',
    title: 'We do not accept monetary donations.',
    body: 'Not by transfer, not by card, not in cash. What we ask for instead is in kind: a room, a laptop, a catering bill you pay directly, an evening of your engineers’ time. It keeps the books simple and every bit of support visible.'
  },
  impact: {
    title: 'What already exists',
    lead: 'Counted from the event archive and the public GitHub organization, not written by hand.',
    since: 'since {date}',
    events: { label: 'events', body: 'Meetups, workshops, hackathons and AMAs held, each one in the public archive.' },
    merges: { label: 'merged pull requests', body: 'Changes by people, bots excluded, accepted into our open source code.' },
    repos: { label: 'public repositories', body: 'Everything the community builds is public.' },
    projects: { label: 'tools', body: 'Featured open source tools the community builds and maintains.' },
    contributors: { label: 'contributors', body: 'People with at least one commit in a public repository.' },
    volunteers: { label: 'volunteers', body: 'The people running the space today. None of them is paid.' },
    clubs: { label: 'university clubs', body: 'At Dicle and Şırnak universities, plus a high school division.' }
  },
  ask: {
    title: 'What we ask for',
    lead: 'Each of these turns directly into something people here can use. Tell us what you can offer and we will say where it fits.',
    items: {
      host: { title: 'Hosting', body: 'A room, a hall or a lab for an evening or a weekend. Space decides whether an event happens at all.' },
      hardware: { title: 'Hardware', body: 'Laptops for people who do not have one, development boards, printers, parts. Lent or given, it stays in use.' },
      events: { title: 'Sponsor an event', body: 'Food, tea, prizes or venue costs for a hackathon or workshop, paid by you directly to the supplier.' },
      people: { title: 'Speakers and mentors', body: 'An engineer to give a talk, run a workshop or review projects at a hackathon.' },
      partner: { title: 'Partnerships and grants in kind', body: 'Institutional programs, cloud credits, licences, or an ongoing arrangement with a university or company.' }
    }
  },
  where: {
    title: 'Where it goes',
    body: 'Into events open to anyone who walks in, and into hardware that ends up with people who would otherwise go without. We do not quote what an event costs to run: it varies too much for an honest figure. Ask, and we will tell you what a specific event needs.'
  },
  thanks: {
    title: 'How we say thank you',
    body: 'If you want, your name goes on the page of the event you made possible. That is what we promise, and we keep it.'
  },
  transparency: {
    title: 'Who you are dealing with',
    // {identity} is the registered-name sentence from the footer
    body: '{identity} The registered address and details are on <a>the legal page</a>.',
    open: 'Our code, our event archive and the people who run the space are all public.'
  },
  contact: {
    title: 'Start with an email',
    body: 'Write what you have in mind. A person from the team answers.',
    individuals: 'Supporting as an individual? <a>Here is how</a>.'
  },
  supportLink: 'Representing a company or institution? <a>Read our philanthropy page</a>.'
}
