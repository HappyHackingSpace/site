export const people = {
  team: {
    meta: {
      title: 'People',
      description: 'The volunteers who run Happy Hacking Space, and everyone who ships with them.'
    },
    title: 'By the hackers, for the hackers.',
    lead: 'We believe in a world where every person is empowered to be the change they want to see around them. {count} volunteers lead the clubs, run the space and keep the Tuesdays going.',
    photo: 'The Happy Hacking Space team together',
    board: {
      title: 'Board and advisors',
      roles: { founder: 'Founder and Chief Hacking Officer', cofounder: 'Co-founder and Ninja' },
      seat: 'Your name here',
      seatRole: 'Board advisor',
      seatAsk: 'Interested in advising? <a>Write to us.</a>'
    },
    units: {
      hq: { title: 'Headquarters', lead: 'Runs the space in {city}: the tools, the clubs, the garage and the weekly meetups.' },
      campus: { title: 'Campus Division', lead: 'Clubs run by students at their own universities.' },
      school: { title: 'High School Division', lead: 'For high school students who want to start early.' }
    },
    teams: {
      openSource: { title: 'Open source', lead: 'Maintains the tools and reviews what people send.' },
      academy: { title: 'Academy and clubs', lead: 'Book, writing, language and game clubs, and the people who keep them meeting.' },
      garage: { title: 'Garage', lead: 'Hardware, soldering and things that need a workbench.' },
      career: { title: 'Career', lead: 'CVs, interviews and first jobs.' },
      interns: { title: 'Interns', lead: 'Learning by running real parts of HHS.' },
      dicle: { title: 'HHS Dicle', lead: 'Dicle University.' },
      sirnak: { title: 'HHS Şırnak', lead: 'Şırnak University.' },
      highschool: { title: 'Leads', lead: '' }
    },
    leadsSoon: 'Leads announced soon. <a>About the clubs</a>',
    community: { title: 'Community', lead: 'Titles are optional. Everyone below shipped something.' },
    more: 'Read more',
    less: 'Show less',
    shippers: {
      title: 'Everyone who has shipped code here',
      lead: 'Anyone with a commit in one of our open source projects. Titles are optional; commits are not. Pick a face to light up their leaves in the oak.',
      tipOne: '@{login}: {commits} commits in {repos} project',
      tipOther: '@{login}: {commits} commits in {repos} projects'
    },
    alumni: {
      title: 'Thank you',
      lead: 'They built part of what is here, then handed it on.'
    },
    outro: 'Nobody here was appointed. Each of them saw something that needed doing and did it. That is rule #2, and the list is open.'
  },
  support: {
    meta: {
      title: 'Support',
      description: 'How to support Happy Hacking Space: time, skills, space and hardware.'
    },
    title: 'Support',
    lead: 'We do not accept monetary donations right now. What keeps the space running is time, skills, rooms and hardware, and all of those we gladly take.',
    ways: {
      teach: { title: 'Teach something', body: 'Run a workshop or give a talk. Everything we know, someone here taught us.' },
      code: { title: 'Ship code', body: 'Every tool is open source. Pick an issue and open a pull request.' },
      host: { title: 'Host us', body: 'A room, a café corner or a lab for an evening is how events happen.' },
      hardware: { title: 'Lend hardware', body: 'Laptops for people who do not have one, boards, printers, parts.' },
      sponsor: { title: 'Sponsor an event', body: 'Tea, food and prizes for a hackathon or a workshop weekend.' },
      bring: { title: 'Bring people', body: 'Tell one curious person about Tuesdays. That is how most of us came.' }
    },
    roles: {
      title: 'Open roles',
      body: 'There are no paid positions, and no open roles to apply for right now. Every role here is volunteer, and most of them started because someone did the work before anyone asked. That is do-ocracy.',
      team: 'Meet the people who did'
    },
    institutions: {
      title: 'for institutions',
      // {identity} is the registered-name sentence from the footer
      body: '{identity} Partnership and grant enquiries go to <a>{email}</a>.'
    }
  },
  contact: {
    meta: {
      title: 'Contact',
      description: 'Every way to reach Happy Hacking Space.'
    },
    title: 'Contact',
    lead: 'Write to us, or find us wherever you already are.',
    email: {
      title: 'email',
      body: 'Talks, partnerships, school visits, press. A person reads every one.'
    },
    post: {
      title: 'post',
      visit: 'plan a visit instead'
    },
    // Small monospace headings, lowercase by design
    groups: {
      talk: 'talk',
      watch: 'watch and listen',
      follow: 'follow',
      build: 'build'
    },
    channels: {
      whatsapp: 'WhatsApp community',
      podcast: 'Podcast on Spotify'
    }
  }
}
