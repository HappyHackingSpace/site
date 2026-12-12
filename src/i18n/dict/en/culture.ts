export const culture = {
  metaTitle: 'Culture',
  metaDescription: 'The hacker emblem, the hacker ethic, and the long line of makers in Mesopotamia that Happy Hacking Space belongs to.',
  title: 'Hacker culture',
  lead: 'Hackerspaces did not start with us, and hacking did not start with computers. This is the line we stand in, and the symbols we carry.',
  chapters: 'Chapters',
  chapter: 'Chapter {n}',
  gliderLabel: 'The hacker emblem, a glider',
  // The lineage timeline, also shown on the about page. Keyed by event, not by chapter.
  lineage: {
    procedure: 'Babylonian scribes write step-by-step procedures on clay and end them with "This is the procedure."',
    jazari: 'In Amed, al-Jazari finishes a book of fifty machines and how to build them.',
    hack: 'The word "hacking" appears in the minutes of MIT’s Tech Model Railroad Club. It means tinkering.',
    life: 'Conway’s Game of Life is published. Five of its cells become a glider.',
    ethic: 'Steven Levy writes down the hacker ethic. The Chaos Computer Club adds two lines about data.',
    emblem: 'Eric S. Raymond proposes the glider as the hacker emblem.',
    spaces: 'Hackerspace design patterns are presented at the 24th Chaos Communication Congress.'
  },
  // <em> marks a book or magazine title, <a> a link.
  emblem: {
    kicker: 'the hacker emblem',
    title: 'Five cells that walk forever.',
    p1: 'In 1970 Martin Gardner’s column in <em>Scientific American</em> introduced John Conway’s Game of Life: a grid where each cell lives or dies by counting its neighbours. Two rules, no player, endless behaviour.',
    p2: 'One shape, the glider, moves one cell diagonally every four generations, forever. In 2003 Eric S. Raymond proposed it as the hacker emblem: Life was born around the same time as the Internet and Unix, and the glider is what hackers find beautiful about all three. Simple rules, surprising results.',
    p3: 'Nobody owns it. Anyone who shares the culture can use it, with one condition Raymond spelled out: it marks people who build, not people who break in. You will find it at the end of the headline on our home page.',
    p4: 'Run the board. Then load the glider gun and watch the emblem being born.'
  },
  jazari: {
    kicker: 'amed, 1206',
    title: 'The first programmable machine in this city.',
    p1: 'Ismail al-Jazari served the Artuqid court in Amed for about twenty-five years. His <em>Book of Knowledge of Ingenious Mechanical Devices</em> was finished there in 1206. It describes fifty machines, from water clocks to automata, each with instructions so that someone else could build it.',
    p2: 'One machine was a boat of automaton musicians. Pegs on a turning drum lifted levers that played them, so moving the pegs changed the rhythm. It is arguably one of the first programmable machines. Publishing how it worked is the part we recognise most.'
  },
  procedure: {
    kicker: '~1800 BC',
    title: '“This is the procedure.”',
    p1: 'Downriver on the Tigris and Euphrates, Babylonian scribes worked out problems on clay tablets, step by step, in base 60. Many end with the same line: “This is the procedure.” In 1972 Donald Knuth read them as algorithms, general methods written for anyone to follow.',
    p2: 'Base 60 is still on your wrist: sixty seconds, sixty minutes. Mesopotamia has been writing procedures for a while.'
  },
  hack: {
    kicker: '1955',
    title: 'Hacking meant tinkering. It still does.',
    p1: 'The word first shows up in the minutes of MIT’s Tech Model Railroad Club on 5 April 1955: anyone “working or hacking on the electrical system” should turn the power off first. A hack was a clever, playful piece of work.',
    p2: 'That is the meaning in our name. When we say happy hacking, we mean taking something apart to see how it works and putting it back better. Richard Stallman says he coined “happy hacking” as a farewell: may you have happy hacking.'
  },
  ethic: {
    kicker: '1984',
    title: 'The hacker ethic.',
    p1: 'Steven Levy wrote down what the first hackers believed: access to anything that teaches you how the world works should be unlimited, information should be free, judge people by their hacking and nothing else, and computers can make art and change lives. The Chaos Computer Club added two lines: don’t litter other people’s data, and make public data available while protecting private data.',
    p2: 'Our <a>three rules</a> sit on top of this, and the full ethic is listed there.'
  },
  spaces: {
    kicker: '2007',
    title: 'Hackerspaces, as a pattern.',
    p1: 'At the 24th Chaos Communication Congress in Berlin, Jens Ohlig and Lars Weiler presented hackerspace design patterns: how to keep a space sustainable, independent, regular, and creatively chaotic. Spaces opened around the world after it.',
    p2: '“Be excellent to each other” and do-ocracy come from that same tradition, through spaces like Noisebridge. HHS is the one in {city}, and the <a>regular weekly meetup</a> is the pattern we keep.'
  },
  hhs: {
    title: "Happy Hacking Space, between two rivers.",
    p1: "Our first event was in {city} in {year}. {count} events later, the meetups, workshops, AMAs and hackathons are still run by whoever shows up to do them.",
    p2: "Our part of the line, event by event, is on the <a>about page</a>. The next entry is yours."
  },
  visuals: {
    xray: { on: "Take this page apart", off: "Put it back together", hint: "Point at anything to see what it’s made of. Esc puts it back.", count: "This page is {n} elements.", caption: "In 1955 a hack meant taking something apart to see how it works. This switch does that to the page you’re reading." },
    declassify: { caption: "Levy’s six lines and the Chaos Computer Club’s two, redacted. Information should be free: click a line to free it.", all: "Declassify all", record: "Member record", protected: "Stays redacted. Line 08: protect private data.", stamp: "CLASSIFIED" },
    spaceapi: { caption: "Hackerspaces tell the world whether their door is open in one shared format, SpaceAPI. This is ours, fetched live from this site.", noState: "no fresh door report, so the state is left out instead of guessed" },
    strip: { caption: "Every event since the first, one cell each, oldest first. Point at one to see it, or run it: our history as a Game of Life board.", weekly: "weekly meetups", play: "Run our history", pause: "Pause", reset: "Back to the archive", generation: "generation {n}" }
  }
}
