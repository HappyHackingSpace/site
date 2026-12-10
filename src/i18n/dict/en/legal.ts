// Every section is a title plus paragraphs (strings) and lists (objects), in
// reading order. Section keys double as anchors, so do not translate them.
export const legal = {
  shared: {
    updated: 'Last updated {date}',
    contents: 'on this page',
    note: {
      title: 'plain language',
      body: 'This is a plain-language version. A version binding under Turkish law will follow. Questions? Write to <mail>{email}</mail>.'
    }
  },
  privacy: {
    meta: {
      title: 'Privacy',
      description: 'What the Happy Hacking Space website does with your data, and your rights under Turkish data protection law (KVKK).'
    },
    title: 'Privacy',
    lead: 'You can read this whole site without an account, and we track no one. Here is exactly what it does handle.',
    sections: {
      controller: {
        title: 'Who we are',
        p1: '{publicName} is the public name of {legalName}, a nonprofit association registered in Türkiye ({registry}). Under the Turkish Personal Data Protection Law (KVKK, Law No. 6698), the association is the data controller for this website.',
        p2: 'Address: {address}. Email: <mail>{email}</mail>.'
      },
      collect: {
        title: 'What we collect and why',
        p1: 'Reading the site asks nothing of you. This is everything it handles:',
        list: {
          newsletter:
            '<b>Newsletter.</b> If you sign up, we send the name and email address you enter to Loops, the service that sends our newsletter, marked as a website signup. We use them only to send you the newsletter. For Gmail addresses we remove dots and "+" tags first, so one inbox cannot sign up many times. This rests on your consent, which you can withdraw at any time.',
          spam: '<b>Spam protection.</b> When the signup form is sent, our server holds your IP address in memory for about ten minutes, to allow no more than three signups from one address in that time. It is never written to disk or shared. The form also has a hidden field and notes how long it was open, to catch bots; neither is stored.',
          logs: '<b>Request logs.</b> Every page you open passes through our hosting provider, whose servers log technical details such as your IP address, the address requested, the time and your browser. They are used to run and protect the site. Searches you type on the site go to our own server like any other request; we do not store them.',
          language:
            '<b>Language.</b> Your browser tells every website which languages you prefer. On your first visit we use that to show the site in your language, and we do not store it.',
          email: '<b>Messages.</b> If you write to us, we receive what you send and use it to answer you.',
          people:
            '<b>People on the site.</b> The team page shows team members’ names and photos, event pages may show photos from our events, and the activity feed shows the public GitHub usernames of people who contribute to our projects. If you appear somewhere and want it changed or removed, write to us.'
        }
      },
      storage: {
        title: 'Cookies and browser storage',
        p1: 'The site sets one cookie and one browser storage item. Both exist only so the site works, and neither tracks you.',
        list: {
          lang: '<code>hhs-lang</code> (cookie): set only when you pick a language in the language picker, so the site remembers your choice. It holds a language code and expires after one year.',
          ctf: '<code>hhs-ctf</code> (local storage): if you play the hidden capture-the-flag game, it remembers which flags you found. It never leaves your browser.'
        }
      },
      never: {
        title: 'What we do not do',
        list: {
          tracking: 'No analytics, tracking pixels or advertising scripts.',
          ads: 'No ads, and no selling or renting of your data to anyone.',
          profiling: 'No profiling and no automated decisions about you.',
          fonts: 'No outside font or script services: fonts are served from this site.'
        }
      },
      thirdParties: {
        title: 'Third parties',
        p1: 'A few features involve other services. Whenever your browser loads something from another service, that service sees your IP address and browser details and handles them under its own privacy policy.',
        list: {
          loops:
            '<b>Loops</b> stores newsletter subscribers and sends the newsletter. It is based outside Türkiye, so signing up transfers your name and email address abroad.',
          hosting: '<b>Our hosting provider</b> serves the site and keeps the request logs described above.',
          youtube:
            '<b>YouTube.</b> Recordings on the live page load only after you press play; until then, thumbnails come through our own server. On an event page that has a recording, the player is embedded directly in YouTube’s privacy-enhanced mode (youtube-nocookie.com), so it loads with the page.',
          kick: '<b>Kick.</b> The live stream player loads only after you press play.',
          github:
            '<b>GitHub.</b> The activity feed on the home, projects and live pages shows contributors’ profile pictures, which your browser loads directly from GitHub. Everything else from GitHub, other pictures included, is fetched by our server, so your browser does not contact GitHub for it.',
          links: '<b>Links</b> to other sites, such as GitHub, WhatsApp or social networks, connect you to them only when you follow them.'
        }
      },
      retention: {
        title: 'How long we keep it',
        list: {
          newsletter: '<b>Newsletter:</b> until you unsubscribe, using the link in any newsletter or by writing to us. Then we remove you from the list.',
          spam: '<b>IP address for spam protection:</b> about ten minutes, in memory only.',
          logs: '<b>Request logs:</b> for as long as our hosting provider keeps them.',
          storage: '<b>Cookie and local storage:</b> in your own browser, until they expire or you clear them.'
        }
      },
      rights: {
        title: 'Your rights',
        p1: 'Article 11 of KVKK gives you the right to:',
        list: {
          learn: 'learn whether we process personal data about you;',
          info: 'ask for information about it if we do;',
          purpose: 'learn why we process it and whether it is used for that purpose;',
          recipients: 'know the third parties, in Türkiye or abroad, it is transferred to;',
          correct: 'have it corrected if it is incomplete or wrong;',
          erase: 'have it deleted or destroyed under the conditions of Article 7;',
          notify: 'have those corrections and deletions passed on to the third parties who received it;',
          object: 'object to a result against you that comes solely from automated analysis;',
          compensation: 'claim compensation if you suffer damage because it was processed unlawfully.'
        },
        p2: 'To use any of these rights, write to <mail>{email}</mail> or send a letter to the address above. Say who you are and what you are asking for. KVKK requires us to answer within 30 days, and as a rule free of charge.',
        p3: 'If you are not satisfied with our answer, you can complain to the Personal Data Protection Board (Kişisel Verileri Koruma Kurulu).'
      },
      children: {
        title: 'Children',
        p1: 'Our events are open to teenagers as well as adults. The website itself collects nothing from anyone, young or not, unless they sign up to the newsletter. If you are a parent or guardian and believe your child signed up without your agreement, write to us and we will remove the address.'
      },
      changes: {
        title: 'Changes',
        p1: 'When the site changes how it handles data, we update this page and the date at the top.'
      }
    }
  },
  terms: {
    meta: {
      title: 'Terms',
      description: 'The terms for using the Happy Hacking Space website: content, licenses, events, the shop and liability.'
    },
    title: 'Terms',
    lead: 'The rules for using this website, kept short and in plain words.',
    sections: {
      operator: {
        title: 'Who runs the site',
        p1: 'This website is run by {legalName}, a nonprofit association registered in Türkiye ({registry}), known publicly as {publicName}.',
        p2: 'Address: {address}. Email: <mail>{email}</mail>.'
      },
      use: {
        title: 'Using the site',
        p1: 'The site is free to use and needs no account. Reading it, sharing links to it and using its feeds, calendar and machine-readable endpoints are all welcome.',
        p2: 'Please do not attack the site, overload it, or use it to break the law. If you find a security problem, report it through our <security>security policy</security>.'
      },
      content: {
        title: 'Content and licenses',
        list: {
          projects: '<b>Projects</b> are open source, each under the license in its own repository.',
          site: '<b>Site text and photos</b> belong to {publicName} unless stated otherwise.',
          brand: '<b>Our name and logos:</b> the <brand>brand page</brand> has them, and how to use them.'
        }
      },
      events: {
        title: 'Events and the code of conduct',
        p1: 'Taking part in our events, online or in person, means following our <conduct>code of conduct</conduct>. It also explains how to report a problem.'
      },
      shop: {
        title: 'Shop',
        p1: 'A shop is being prepared. When payments open, the terms of sale will be published there before anything can be bought.'
      },
      warranty: {
        title: 'No warranty',
        p1: 'We do our best to keep the site accurate and running, but we provide it as it is. Event times, door status, live data and other information can be wrong or out of date. Our software comes with the warranty terms of its own license.'
      },
      liability: {
        title: 'Liability',
        p1: 'As far as the law allows, {publicName} is not liable for damage that comes from using the site or relying on it. This does not limit any liability that the law does not allow to be limited.'
      },
      law: {
        title: 'Governing law',
        p1: 'These terms are governed by the laws of the Republic of Türkiye.'
      },
      changes: {
        title: 'Changes',
        p1: 'We may update these terms. When we do, we change this page and the date at the top.'
      },
      contact: {
        title: 'Contact',
        p1: 'Questions about these terms? Write to <mail>{email}</mail>.'
      }
    }
  }
}
