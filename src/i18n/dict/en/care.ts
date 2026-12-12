export const care = {
  parents: {
    meta: {
      title: 'For parents',
      description: 'What Happy Hacking Space is, what young people do there, what it costs and how to reach the people who run it.'
    },
    title: 'For parents',
    lead: 'Your child wants to come to a hackerspace. Here is what happens there, who is in the room, what they will take home, and how to come and see it for yourself.',
    // Live figures; the numbers come from the event archive and GitHub.
    proof: {
      label: 'so far',
      events: 'events since {year}',
      workshops: 'workshops and talks',
      people: 'people who built our open source',
      cost: 'lira to join'
    },
    evening: {
      label: 'an evening at hhs',
      title: 'What a weekly meetup looks like',
      lead: 'Every {day}, same time, same place. Here is how the evening goes.',
      steps: {
        arrive: { title: 'Arrive', body: 'Doors open. Newcomers get a hello and someone to sit with.' },
        hello: { title: 'Say hello', body: 'A quick round: who you are and what you are working on. Saying “nothing yet” is fine.' },
        work: { title: 'Make things', body: 'People pair up, help each other, and work on code, electronics or whatever they are curious about.' },
        share: { title: 'Show what you made', body: 'Anyone who wants to shows what they did. Small things count.' },
        home: { title: 'Head home', body: 'The meetup wraps up at the time on the event page.' }
      }
    },
    gain: {
      label: 'what they take home',
      title: 'Skills that show',
      items: {
        portfolio: { title: 'A public portfolio', body: 'Their work goes on GitHub under their own name. Universities and employers can see what they built, not just what they studied.' },
        speak: { title: 'Confidence to speak', body: 'Explaining a project to a room, then running a workshop, is how shy beginners become teachers here.' },
        team: { title: 'Working with others', body: 'Real projects mean reviews, deadlines and helping someone else get unstuck.' },
        network: { title: 'People to learn from', body: 'Engineers, researchers and students a few years ahead, all in one room every week, in their own city.' }
      }
    },
    visit: {
      title: 'Come with them the first time',
      body: 'Parents are welcome at every meetup. Sit in, meet the organizers, ask anything.',
      next: 'Next meetup: {when}, {place}',
      none: 'The next meetup will be listed on the events page.',
      cta: 'See how to get there',
      write: 'Or write to us first'
    },
    what: {
      // Small monospace label, lowercase by design
      label: 'what it is',
      title: 'A place to learn by making things',
      // {identity} is the registered-name sentence from the footer
      body: 'Happy Hacking Space is a community of people in {city} who like to take things apart, build new ones and teach each other. {identity}',
      hacking: 'Here, hacking means curiosity: finding out how something works and making something of your own. It has nothing to do with breaking into the systems of other people.'
    },
    do: {
      label: 'what they do',
      title: 'What young people do here',
      items: {
        weekly: 'Come to the weekly meetup, meet people and work on whatever they are curious about.',
        workshops: 'Learn in hands-on workshops: Git, electronics, 3D printing, programming and more.',
        projects: 'Build projects with others and publish them as open source.',
        teach: 'Teach what they have learned. Explaining something is the best way to understand it.',
        clubs: 'Join a club for books, games, sports, English or competitive programming.'
      }
    },
    facts: {
      cost: {
        label: 'cost',
        value: 'Free to join',
        body: 'Joining and most events are free. Some special workshops may ask you to cover material costs. We do not accept money donations.'
      },
      where: {
        label: 'where',
        value: 'In public',
        body: 'Meetups happen in public cafés and at our space in {city}. Some events are online. Every <events>event page</events> lists the exact place and time.'
      },
      who: {
        label: 'who',
        value: 'Anyone curious',
        body: 'No experience needed. There is a High School Division for teens, and <clubs>university clubs</clubs> for students.'
      }
    },
    people: {
      label: 'who runs it',
      title: 'Volunteers, not staff',
      body: 'HHS is run by volunteers from the community. You can see who they are on the <team>team page</team>, and talk to any of them at an event.'
    },
    safety: {
      label: 'safety',
      title: 'The basics',
      rules: 'Everyone follows the same rules:',
      conduct: 'A <conduct>code of conduct</conduct> applies at every event and in our online spaces.',
      more: 'How we handle safety at events and online, and how to report a problem: <safety>Safety</safety>.'
    },
    contact: {
      title: 'Talk to us',
      body: 'Write to <a>{email}</a> with any question, or come to an event with your child and meet the people there.'
    },
    faq: {
      title: 'Questions',
      items: {
        cost: {
          q: 'Does it cost anything?',
          a: 'Joining and most events are free. Some special workshops may ask you to cover material costs. We do not accept monetary donations.'
        },
        experience: {
          q: 'Does my child need to know how to code?',
          a: 'No. Beginners are welcome and most people started knowing nothing. Curiosity is enough.'
        },
        age: {
          q: 'How old does my child need to be?',
          a: 'Write to {email} with their age and we will tell you which events suit them. Teenagers have the High School Division, and university students have their own clubs.'
        },
        adults: {
          q: 'Who is in charge at an event?',
          a: 'Every event is run by volunteer organizers from the team. Ask any of them anything, at any time, or meet them on the team page first.'
        },
        come: {
          q: 'Can I come along?',
          a: 'Yes. Events are open, and coming along is a good way to see the place for yourself.'
        },
        where: {
          q: 'Where and when do events happen?',
          a: 'The weekly meetup is the easiest start. Each event page gives the exact place and time; some events are online.'
        },
        photos: {
          q: 'Are photos taken at events?',
          a: 'Yes, and some appear on this site. Anyone can ask to be left out, or to have a photo removed, by writing to {email}.'
        },
        other: {
          q: 'My question is not here.',
          a: 'Write to {email}. Someone from the team will read it and answer.'
        }
      }
    }
  },
  safety: {
    meta: {
      title: 'Safety',
      description: 'How Happy Hacking Space keeps its events and online spaces safe, and how to report a problem.'
    },
    title: 'Safety',
    lead: 'Everyone should feel safe at HHS, in person and online. Here is what we expect, and what to do when something is wrong.',
    report: {
      label: 'report a problem',
      body: 'Write to <a>{email}</a> or talk to an organizer at the event. You do not need proof, and you do not need to be sure.'
    },
    principles: {
      label: 'principles',
      title: 'What we expect',
      rules: 'The same rules apply everywhere:',
      conduct: 'Our <conduct>code of conduct</conduct> spells out what is not acceptable. It applies at every event and in every online space.'
    },
    events: {
      label: 'at events',
      title: 'In person',
      items: {
        public: 'Meetups happen in public places: cafés and our space in {city}. Each event page lists the exact place and time.',
        open: 'Events are open. Parents, friends and first-timers are welcome to come and see.',
        organizers: 'If something feels wrong, tell an organizer right away.',
        leave: 'You can always step away or leave. Nobody has to stay in a situation they do not like.'
      }
    },
    online: {
      label: 'online',
      title: 'In our online spaces',
      body: 'The community talks on <whatsapp>WhatsApp</whatsapp> and <discord>Discord</discord>. The code of conduct applies there the same way it does in the room.',
      items: {
        personal: 'Be careful with personal information: your address, phone number or school. Share only what you want to share.',
        dm: 'If someone messages you privately in a way that makes you uncomfortable, you can stop answering and tell us.',
        report: 'Reporting something online works the same way: write to us, and include a screenshot if you can.'
      }
    },
    photos: {
      label: 'photos and privacy',
      title: 'Photos',
      body: 'We take photos at events and some appear on this site. If you do not want to be in them, tell the person taking photos. To have a photo removed, write to <a>{email}</a>. More in the <privacy>privacy policy</privacy>.'
    },
    after: {
      label: 'after a report',
      title: 'What happens next',
      items: {
        read: 'We read every report.',
        decide: 'The people running the space decide what to do under the code of conduct, from a conversation to asking someone to leave.',
        ask: 'If you want to know what came of your report, ask us.'
      }
    },
    software: 'Found a vulnerability in one of our projects? That is a different thing: see the <security>security policy</security>.',
    contacts: {
      label: 'contacts',
      email: 'Email',
      event: 'At an event',
      eventBody: 'Any organizer',
      online: 'Online',
      onlineBody: 'Message an organizer, or email us'
    }
  }
}
