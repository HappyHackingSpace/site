export const about = {
  meta: {
    title: 'About',
    description: 'Happy Hacking Space is a nonprofit hackerspace in {city}, Türkiye, and where it comes from.'
  },
  header: {
    title: 'A home for hackers in Mesopotamia',
    lead: 'Hackers, crafters and explorers who build things together in {city} and online. Here is what we mean by hacking, and where it comes from.'
  },
  hacking: {
    title: 'What we mean by hacking',
    body: 'Exploring the edges of what is possible with a playful spirit. Taking things apart to see how they work, building the thing nobody asked for, and sharing what you learned. The word started on a model railroad in 1955, and it still means that here.',
    activities: {
      weekly: 'HHS Weekly, every Tuesday at 19:00, in the space and online.',
      fridays: 'Open Source Fridays, where we pick a project and ship.',
      workshops: 'Workshops on Git, Docker, 3D printing, AI and electronics.',
      clubs: 'Clubs for books, games, sports, English and competitive programming.',
      tools: 'Open-source security tools, built and maintained by members.'
    }
  },
  lineage: {
    title: 'The lineage',
    hint: 'Scroll sideways. Each entry opens its story.',
    milestones: {
      first: 'Happy Hacking Space holds its first event.',
      workshop: 'The first workshop: a member teaches what they know.',
      ama: 'The first AMA: someone we wanted to ask, answering live.',
      hackathon: 'The first hackathon: a weekend and a problem from this city.',
      // {n} is 100, 200 or 300
      nth: 'The {n}th event.'
    },
    // Shown as a big dot-matrix word in place of a year
    next: 'next',
    continues: 'The line continues with you.'
  },
  faq: {
    title: 'Questions',
    items: {
      what: {
        q: 'What is HHS?',
        // {identity} is the registered-name sentence from the footer
        a: 'A nonprofit community of hackers, crafters and explorers in Mesopotamia who build together. {identity}'
      },
      join: {
        q: 'How can I join?',
        a: 'Join the WhatsApp community or come to one of the physical events. That is it.'
      },
      free: {
        q: 'Is it free?',
        a: 'Yes. Joining and most events are free. Some special workshops may ask you to cover material costs.'
      },
      code: {
        q: 'Do I need to know how to code?',
        a: 'No. Beginners are the point. Bring curiosity and read the three rules.'
      },
      run: {
        q: 'Can I run an event or start a project?',
        a: 'Yes. That is rule #2, do-ocracy: if you want it done, do it. Rule #3 says teach what you learn.'
      }
    },
    more: 'Still curious? <visit>Plan a first visit</visit> or <join>join the community</join>.'
  },
  legal: {
    // Small monospace label, lowercase by design
    title: 'legal identity',
    legalName: 'Legal name',
    registry: 'Registry',
    address: 'Address',
    email: 'Email'
  }
}
