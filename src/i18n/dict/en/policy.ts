export const policy = {
  conduct: {
    meta: {
      title: 'Code of conduct',
      description: 'How we treat each other at Happy Hacking Space, and how to report a problem.'
    },
    title: 'Code of conduct',
    lead: 'The short version is rule #1: be excellent to each other. The long version is below, with how to report a problem.',
    report: {
      title: 'report a problem',
      body: 'Write to <a>{email}</a>, or tell any team member in person. Reports are kept confidential.'
    },
    rules: 'the three rules',
    unavailable: 'The full text could not be loaded right now.'
  },
  security: {
    meta: {
      title: 'Security',
      description: 'How to report a vulnerability in Happy Hacking Space projects.'
    },
    title: 'Report a vulnerability',
    lead: 'We build security tools, so we take reports seriously. Thank you for telling us first.',
    unavailable: 'The policy could not be loaded right now.'
  },
  brand: {
    meta: {
      title: 'Brand',
      description: 'Happy Hacking Space logos, colors, type and stickers.'
    },
    title: 'Brand',
    lead: 'Logos, colors and type for anyone making something with or about HHS. Use them freely; keep the flag yellow.',
    download: 'Download everything (.zip)',
    logos: {
      title: 'Logos',
      flagColor: { label: 'Flag, color', download: 'Download flag, color' },
      flagWhite: { label: 'Flag, white', download: 'Download flag, white' },
      wordmarkWhite: { label: 'Wordmark, white', download: 'Download wordmark, white' },
      wordmarkBlack: { label: 'Wordmark, black', download: 'Download wordmark, black' }
    },
    alive: {
      title: 'The flag is alive',
      body: 'On the web, the flag is drawn in Game of Life cells and launches gliders, the hacker emblem. Use the cell version for screens and motion; use the vector flag for print.',
      why: 'why gliders'
    },
    colors: {
      title: 'Colors',
      // Notes for the color tokens Flag, Night, Mortar, Dust and Ash
      notes: {
        flag: 'The one accent. Live cells, links, the flag itself.',
        night: 'Background.',
        mortar: 'Text, after the lime between {city}’s basalt stones.',
        dust: 'Secondary text.',
        ash: 'Labels and metadata.'
      }
    },
    type: {
      title: 'Type',
      roles: {
        doto: 'Display. A dot-matrix face built from the same cells as the Game of Life.',
        departure: 'Labels, times, the terminal.',
        geist: 'Everything you read.'
      }
    },
    stickers: {
      title: 'Stickers',
      body: '<a>See all the stickers</a>, then get the real ones at a meetup.'
    }
  }
}
