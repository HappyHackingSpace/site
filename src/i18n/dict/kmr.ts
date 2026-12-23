import type { PartialDict } from '../server'

const dict: PartialDict = {
  client: {
    nav: {
      events: 'Çalakî',
      hackathons: 'Hackathon',
      workshops: 'Kargeh',
      amas: 'AMA',
      live: 'Zindî',
      visit: 'Serdan',
      projects: 'Proje',
      blog: 'Blog',
      philosophy: 'Felsefe',
      culture: 'Çand',
      stickers: 'Stîker',
      team: 'Mirov',
      rules: 'Qayde',
      conduct: 'Rêziknameya tevgerê',
      support: 'Piştgirî',
      contact: 'Têkilî',
      about: 'Derbarê me de',
      aboutLegal: 'Derbarê me û nasnameya fermî',
      brand: 'Marqe',
      security: 'Ewlehî',
      join: 'Tevlî bibe',
      home: 'Rûpela sereke ya Happy Hacking Space',
      openMenu: 'Menûyê veke',
      closeMenu: 'Menûyê bigire',
      openTerminal: '$ termînalê veke',
      language: 'Ziman',
      groups: { happen: 'diqewime', make: 'çêdikin', belong: 'aîdbûn', org: 'rêxistin' },
      shop: 'Firoşgeh',
      clubs: 'Klûb',
      parents: 'Ji bo dêûbavan',
      safety: 'Parastin',
      philanthropy: 'Xêrxwazî',
      privacy: 'Nepenî',
      terms: 'Merc'
    },
    terminal: {
      label: 'Termînal',
      close: 'ji bo girtinê esc',
      welcome: 'Happy Hacking Space, {city}. `help` binivîse.',
      help: {
        snow: 'mijara zivistanê veke an bigire',
        theme: 'mijarê biguherîne: main, winter, spring, summer, autumn an auto',
        next: 'vê hefteyê çi heye',
        tools: 'amûrên ku em çêdikin, ji bo yekê `man <tool>`',
        rules: 'qayde, an posterê n veke',
        log: 'mirov li GitHubê çi dikin, zindî',
        ls: 'hemû rûpel; ji bo çûyînê `open <page>`',
        grep: 'li çalakî, nivîs, proje û mirovan bigere',
        issues: 'karên vekirî ku her kes dikare hilde',
        join: 'were hundir',
        stats: 'hejmar, zindî',
        fortune: 'gotinek ji yên berî me',
        glider: 'amblema hackeran',
        jazari: 'li vir kê pêşî makîne bername kir',
        ctf: 'di vê malperê de şeş ala veşartî ne',
        mcp: 'ajanê xwe yê AIyê bi vê malperê ve girê bide',
        finger: 'pelên kesekî di dara berûyê de geş bike',
        fox: 'rovî li ber dergeh bibîne'
      },
      log: { empty: 'Hîn tu çalakî bar nebûye. Piştî kêliyekê dîsa biceribîne.' },
      rules: { missing: 'Qaydeya {n} tune. Qayde ji {first} heta {last} ne.' },
      man: {
        missing: 'Ji bo {name} rûpela manualê tune. `tools` biceribîne.',
        ask: 'Tu kîjan rûpela manualê dixwazî? `man vt` biceribîne.',
        name: 'NAV',
        about: 'DERBARÊ',
        install: 'SAZKIRIN',
        source: 'ÇAVKANÎ',
        meaning: ', bi wateya "{meaning}"'
      },
      join: { opening: '{url} vedibe' },
      open: { missing: 'Rûpeleke wisa tune: {page}. {pages} biceribîne.', none: '(tune)' },
      date: {
        base60: '{h};{m};{s} di bingeha 60an de, wekî li Babîlê dinivîsandin. Li ser heriyê bibîne:'
      },
      grep: {
        usage: 'Bikaranîn: grep <words>, wekî `grep git workshop`.',
        none: 'Tu tişt li "{query}" nayê.',
        down: 'Lêgerîn niha ne amade ye.'
      },
      issues: {
        total: '{total} issueyên vekirî hene ku kesî negirtine. Yên nû û ji destpêkeran re hêsan pêşî:',
        howTo: 'Binivîse ku tu li ser e yî, paşê pull requestekê veke. Ev qayde #2 e.',
        down: 'GitHub niha bersiv nade.'
      },
      mcp: { intro: 'Ajanê xwe bi vê malperê ve girê bide:', then: 'Paşê jê bipirse ka vê hefteyê çi heye.' },
      ctf: {
        intro: 'Di vê malperê de şeş ala veşartî ne. Format: HHS{...}. {found} ji {total} hatine dîtin.',
        hints: {
          '1': 'Pêşdebir amûrên xwe vekirî dihêlin. Tu jî wisa bike.',
          '2': 'Ji robotan re tê gotin ku neçin ku derê. Ya ku ji wan re tê gotin bixwîne.',
          '3': 'Ji cih bipirse ka vekirî ye, paşê ji laşê bersivê wêdetir binêre.'
        },
        submit: 'Yekê bi `submit HHS{...}` bişîne. Te her şeş dîtin? Li hevdîtinekê nîşan bide.'
      },
      submit: {
        usage: 'Bikaranîn: submit HHS{...}',
        https: 'Ala tenê bi HTTPSê dikarin werin kontrolkirin.',
        wrong: 'Ev ne ala ye. Hackkirinê berdewam bike.',
        all: 'Rast e. Her {total} jî ev in. Were li hevdîtinekê nîşanî me bide: te stîkerek qezenc kir.',
        some: 'Rast e. {found} ji {total} hatine dîtin.'
      },
      finger: { usage: 'bikaranîn: finger <github login>', lighting: 'Pelên {login} di dara berûyê de geş dibin.' },
      whoami: 'mêvan. Ji bo guhertinê `join` bixebitîne.',
      stats: {
        events: 'ji 2022an vir ve {n} çalakî',
        merges: '{n} pull requestên ku mirovan merge kirine',
        tools: '{n} amûrên çavkaniya vekirî',
        stars: 'li hemû depoyên me {n} stêrk, zindî'
      },
      fortunes: {
        torvalds: { quote: 'Gotin erzan e. Kodê nîşanî min bide.', by: 'Linus Torvalds, 2000' },
        raymond: { quote: 'Zû derxe. Gelek caran derxe.', by: 'Eric S. Raymond, The Cathedral and the Bazaar' },
        linusLaw: { quote: 'Heke têra xwe çav hebin, hemû bug li ber çav in.', by: 'Qanûna Linus, wekî Eric S. Raymond navê wê danî' },
        kay: { quote: 'Riya herî baş a pêşbînîkirina pêşerojê ew e ku tu wê îcad bikî.', by: 'Alan Kay' },
        dijkstra: { quote: 'Sadebûn şertê pêşîn ê pêbaweriyê ye.', by: 'Edsger W. Dijkstra' },
        knuth: { quote: 'Optîmîzasyona zû koka hemû xirabiyan e.', by: 'Donald Knuth' },
        babylon: { quote: 'Rêbaz ev e.', by: 'awayê ku lewheyên heriyê yên Babîlê algorîtmayên xwe pê diqedînin, ~1800 BZ' },
        mentor: { quote: 'Sûcê min meraq e.', by: 'The Mentor, Phrack #7, 1986' },
        blinkenlights: { quote: 'Zo relaxen und watschen der blinkenlichten.', by: 'tabelaya odeya kompîturê, destpêka salên 1960an' },
        stallman: { quote: 'Hackkirina te bi kêf be.', by: 'Richard Stallman, li ser xatirxwestina ku wî derxist' }
      },
      glider: {
        about: 'Glider ji Lîstika Jiyanê ya Conway, ku di 2003an de wekî amblema hackeran hat pêşniyarkirin.',
        moves: 'Her çar nifşan carekê, xaneyekê bi xêza xwar diçe. Li ser tora rûpela sereke xêz bike û ya xwe çêke.',
        link: '/culture#emblem: çîrok, û tabloyek ji bo lîstinê'
      },
      jazari: {
        line1: 'Ismail al-Jazari di dîwana Artuqiyan a Amedê de xebitî. Kitêba wî ya Zanîna',
        line2: 'Amûrên Mekanîkî yên Jîr di 1206an de li Amedê qediya.',
        line3: 'Ew rave dike ka 50 makîne çawa têne çêkirin. Yek, otomateke muzîkê, kîjan rîtm',
        line4: 'bi mêxan li ser silindirê danîbûya ew lêdixist: belkî yek ji makîneyên pêşîn ên bernamekirî.',
        line5: 'Çavkaniya vekirî, 820 sal berê, li vî bajarî.'
      },
      door: {
        unknown: 'Niha ji kilîta derî tu sînyal nayê.',
        stale: 'Kilîtê herî dawî {state} ragihand. Ji wê şûnde tiştekî nû tune.',
        staleOn: 'Kilîtê herî dawî di {date} de {state} ragihand. Ji wê şûnde tiştekî nû tune.',
        open: 'Derî vekirî ye: kesek li cih e. Were.',
        closed: 'Derî girtî ye. Niha kes ne li hundir e.'
      },
      fox: 'Rovî li dergehê bajarê kevn dijî, li binê her rûpelê.',
      sudo: 'Qayde #2 dibêje tenê bike. Lê ne bi vî awayî.',
      notFound: '{cmd}: ferman nehat dîtin. `help` binivîse.'
    },
    oak: {
      flatAria: 'Dara berûyê ku ji {weeks} hefteyên HHSê şîn bûye: her proje çiqilek, her pull requesta merge bûyî pelek.',
      now: 'niha',
      replay: 'hefteyan ji nû ve bilîze',
      arrowKeys: 'bişkokên tîran dixebitin',
      weekAria: 'Dara berûyê wekî di hefteya {week} de bû',
      nowAria: 'Niha',
      noEvent: 'Wê hefteyê çalakî tune bû.',
      merged: '{n} merge bûn.',
      findLeaves: 'pelên xwe bibîne',
      placeholder: 'navê te yê GitHubê',
      count: {
        leaves: { one: '1 pel', other: '{n} pel' },
        people: { one: '1 kes', other: '{n} kes' },
        pullRequests: { one: '1 pull request', other: '{n} pull request' },
        projects: { one: '1 proje', other: '{n} proje' }
      },
      repoLeaves: '<repo/>: ji {since} vir ve {leaves} ji {people}. Çiqilê wê geş e.',
      repoEmpty: 'Hîn tiştek di {repo} de merge nebûye.',
      mine: '<login/> ji {since} vir ve li ser {repos} {leaves} şîn kirin. Ew geş in.',
      moreRepos: '{repos} û {n} yên din',
      mineEmpty: 'Hîn ji {login} tu pel tune. Ya te wê hefteyê şîn dibe ku pull requesta te ya pêşîn merge dibe. <a>Tiştekî hilde</a>',
      sprouted: 'nû şîn bû: {who} {what} {repo}',
      hover: {
        weekOf: 'Hefteya {week}',
        merge: '{who} li {repo} pull requestek merge kir.',
        mergeFoot: 'pelek, mergeyek. ji bo vekirina projeyê bitikîne',
        repo: 'ji {since} vir ve {pullRequests} ji aliyê {people} ve merge bûn.',
        repoFoot: 'her proje çiqilek. ji bo vekirinê bitikîne',
        year: '{projects} îsal yekem mergeya xwe girtin. Her yek çiqilek e ji vê şaxê.',
        yearFoot: 'her sal şaxek',
        series: 'Ji {since} vir ve {count} hevdîtin. Kok piştî her yekê hinekî mezin dibe.',
        seriesFoot: 'her rêzeya hevdîtinan kokek. ji bo çalakiyan bitikîne',
        acorn: 'berûyek: {kind}. ji bo vekirinê bitikîne',
        acornKinds: { workshop: 'kargeh', hackathon: 'hackathon', event: 'axaftin an çalakiyeke yekcar' },
        wood: 'Ev dar di hefteya {week} de mezin bû',
        woodEmpty: 'Qurm her hefte stûrtir dibe, çalakî hebin an nebin.',
        woodFoot: 'ji çalakiya pêşîn vir ve {n} hefte'
      }
    },
    fox: {
      says: {
        open: 'Derî vekirî ye. Niha kesek li cih e.',
        locked: 'Derî girtî ye, loma ez dinivim. Were hevdîtina bê.',
        unknown: 'Kilîtê demekê ye tiştek ranegihandiye, loma nizanim kes li hundir e an na.',
        next: 'Ya bê: {title}, {when}.',
        merged: '{who} li {repo} merge kir.',
        mergedDetail: '{who} li {repo} merge kir: {detail}.',
        activity: '{who} {what} {repo}.',
        activityDetail: '{who} {what} {repo}: {detail}.',
        moon: 'Îşev li ser sûran: {moon}, {lit}% ronî.'
      },
      scene: {
        aria: '{city} bi şev: sûr û dergehê bazaltî, Pira Dehderî li ser Dîcleyê, û heyva îşev, {moon}.',
        ariaOpen: '{city} bi şev: sûr û dergehê bazaltî, Pira Dehderî li ser Dîcleyê, û heyva îşev, {moon}. Dergeh ronî ye ji ber ku deriyê cih vekirî ye.',
        wake: 'Rovî hişyar bike',
        ask: 'Ji rovî bipirse ka çi diqewime',
        caption: '{city} îşev, {moon}'
      },
      moon: {
        newMoon: 'heyva nû',
        waxingCrescent: 'hilala ku mezin dibe',
        firstQuarter: 'çaryeka pêşîn',
        waxingGibbous: 'heyva ku tije dibe',
        fullMoon: 'heyva tije',
        waningGibbous: 'heyva ku kêm dibe',
        lastQuarter: 'çaryeka dawî',
        waningCrescent: 'hilala ku kêm dibe'
      },
      rules: {
        zero: "Piştî dirûnê zevî bi qirşê girtî ye. Rovîyek perçeyekê paqij dike û li ser axa vekirî şînek derdikeve.",
        excellent: 'Rovîyek diçe ba nûhatiyekî ku bi tenê rûniştiye û li kêleka wî rûdine.',
        doOcracy: 'Kevirek ji dîwarekî kêm e. Rovîyek tê û bêyî ku ji kesî bipirse, wî dîsa datîne cihê wî.',
        owing: 'Rovîyek keştiyeke fezayê ji Lîstika Jiyanê di ser tabloyê re ji rovîyekî ciwantir re dişîne, û dema digihêje, ew geş dibe.'
      }
    },
    live: {
      line: '<who/> <what/> <repo/>',
      activity: {
        pushed: 'push kir li',
        mergedPr: 'pull requestek merge kir li',
        openedPr: 'pull requestek vekir li',
        reviewedPr: 'pull requestek nirxand li',
        openedIssue: 'issueyek vekir li',
        closedIssue: 'issueyek girt li',
        commented: 'şîrove nivîsî li',
        starred: 'stêrk da',
        forked: 'fork kir',
        released: 'versiyonek derxist ji',
        created: 'çêkir'
      },
      ago: { s: '{n} çirke berê', m: '{n} deqîqe berê', h: '{n} saet berê', d: '{n} roj berê' },
      span: { s: '{n} çirke', m: '{n} deqîqe', h: '{n} saet', d: '{n} roj' },
      countdownDays: '{n} roj',
      countdown: 'T-{time}',
      spanDays: '{d}r {h}st {m}dq',
      spanHours: '{h}st {m}dq {s}ç',
      door: {
        states: { open: 'vekirî', closed: 'girtî' },
        openText: 'Niha kesek li cih e.',
        closedText: 'Niha kes ne li cih e.',
        unknownText: 'Sensora derî tiştek ranagihîne.',
        staleText: 'Sensora derî demekê ye tiştek ranegihandiye.',
        noSignal: 'derî: sînyal tune',
        lastSeen: 'derî: herî dawî {state} bû',
        lastSeenOn: 'derî: herî dawî {day} {state} bû',
        state: 'derî {state}',
        stateFor: 'derî {state}, {span}'
      },
      cityTime: '{city} {time}',
      happeningNow: 'niha diqewime',
      happeningNowTitle: 'niha diqewime: {title}',
      nextIn: '{title} piştî <time/>',
      feedNote: 'zindî ji githubê, her 30 çirkeyan nû dibe',
      board: {
        cityTime: 'saeta {city}',
        door: 'derî',
        doorLastSeen: 'derî, herî dawî {day} {state}',
        noSignal: 'sînyal tune',
        nextEvent: 'çalakiya bê',
        stars: 'stêrk, hemû depo'
      },
      stream: {
        streaming: 'niha zindî ye',
        checking: 'weşan tê kontrolkirin…',
        offAir: 'ne li ser weşanê',
        onAir: 'li ser weşanê',
        onAirTitle: 'li ser weşanê: {title}',
        watching: '{n} temaşe dikin',
        started: '{ago} dest pê kir'
      }
    },
    home: {
      copy: { copy: 'Fermanê kopî bike', copied: 'Hat kopîkirin', copiedStatus: 'Li panoyê hat kopîkirin' },
      board: { day: 'roj', time: 'dem', event: 'çalakî', where: 'cih', status: 'rewş' },
      tool: { kurdishFor: 'Bi wateya “{meaning}”' },
      drum: {
        voices: { lowDrum: 'dahola bem', highDrum: 'dahola zîl', harp: 'çeng', flute: 'bilûr' },
        aria: 'Silindirek mêxdar a ku dizivire û çar darikan bilind dike',
        pegs: 'Mêx: çar deng bi şanzdeh gavan',
        peg: '{voice}, gav {step}',
        play: 'Silindirê bizivirîne',
        stop: 'Silindirê rawestîne',
        clear: 'Hemû mêxan derxe',
        soundNote: 'deng tenê piştî ku tu pê bitikînî tê'
      }
    },
    life: {
      sandbox: {
        patterns: {
          glider: 'glider',
          gun: 'topa glideran',
          rPentomino: 'r-pentomino',
          acorn: 'berû'
        },
        notes: {
          glider: 'Amblema hackeran. Pênc xane ku her û her dimeşin.',
          gun: 'Topa Gosper, 1970: yekem şêweya hatî dîtin ku her û her mezin dibe. Her 30 nifşan gliderekê berdide.',
          rPentomino: 'Pênc xane ku 1.103 nifşan tevlihev dimînin.',
          acorn: 'Heft xane ku heta aram dibin 5.206 nifş derbas dibin.'
        },
        status: 'nifş {gen} / {alive} zindî',
        board: 'Tabloya Lîstika Jiyanê, {alive} xaneyên zindî. Ji bo guhertinê li xaneyan bitikîne.',
        run: 'Bixebitîne',
        pause: 'Rawestîne',
        step: 'Gav',
        clear: 'Paqij bike',
        draw: 'Ji bo xêzkirinê li ser tabloyê bitikîne an bikişîne.'
      },
      decay: {
        generation: 'nifş {n}',
        alive: '{n} xane zindî',
        reseed: 'dîsa biçîne'
      },
      clock: {
        label: '{h} saet, {m} deqîqe, {s} çirke di bingeha 60an de',
        caption:
          'Dema niha li {city}, saet, deqîqe û çirke, wekî ku nivîskarekî Babîlê hejmar dinivîsandin. Sifir cihekî vala ye: nîşana wan a cihgir paşê hat.'
      }
    },
    events: {
      search: {
        label: 'Li hemû çalakiyan bigere',
        noHits: 'Tu çalakî behsa “{q}” nake.'
      },
      archive: {
        cell: '{titles}, hefteya {week} a {year}an',
        empty: 'Nîşanî xaneyeke ronî bide.',
        months: { jan: 'rêb', feb: 'sib', mar: 'adr', apr: 'nîs', may: 'gul', jun: 'hez', jul: 'tîr', aug: 'teb', sep: 'îlo', oct: 'cot', nov: 'mij', dec: 'kan' }
      }
    },
    misc: {
      snow: {
        started: 'Bila berf bibare.',
        stopped: 'Berf li seranserê malperê girtî ye. `snow` wê vedigerîne.'
      },
      theme: 'Mijar: {theme}. Ji bo guhertinê `theme main`, `theme winter`, `theme spring`, `theme summer`, `theme autumn` an `theme auto`.',
      newsletter: {
        name: 'Nav',
        namePlaceholder: 'Navê te',
        email: 'E-name',
        submit: 'Tomar bibe',
        sending: 'Tê tomarkirin',
        done: 'Tu ketî lîsteyê. Em ê di e-nameyan de hev bibînin.',
        failed: 'Tomarkirin bi ser neket. Paşê dîsa biceribîne.',
        unavailable: 'Bulten hîn nehatiye sazkirin.',
        rateLimited: 'Gelek hewldan. Çend deqîqeyan li bendê bimîne.',
        badEmail: 'Ev navnîşana e-nameyê rast xuya nake.',
        noName: 'Ji kerema xwe navê xwe binivîse.',
        emailPlaceholder: "E-nameya xwe binivîse",
        note: "Kengî bixwazî dikarî derkevî. Em navnîşana te çawa bi kar tînin: {privacy}.",
        privacy: "siyaseta nepeniyê"
      },
      video: {
        play: '{title} bilîze'
      }
    },
    shop: {
      products: {
        pixelated: 'Pixelated',
        believeIt: 'Believe it',
        frenz: 'Frenz',
        fanta: 'Fanta, çapa HHSê',
        minecraft: 'Minecraft, çapa HHSê',
        pack: 'Pakêta stîkeran'
      },
      priceSoon: 'biha di nêzîk de',
      add: 'Têxe selikê',
      addNamed: '{name} têxe selikê',
      inCart: 'di selikê de: {n}',
      cart: {
        title: 'selik',
        empty: 'Hîn tiştek li vir tune. Stîkerekê hilbijêre.',
        count: 'tişt: {n}',
        more: '{name} yekî din',
        less: '{name} yekî kêmtir',
        remove: '{name} rake',
        max: 'Ji her yekê herî zêde {n}.',
        total: 'giştî',
        totalLater: 'Dema ku pere dayîn vebe, giştî tê diyarkirin.',
        clear: 'Selikê vala bike',
        added: '{name} hat zêdekirin. Tiştên di selikê de: {n}.',
        changed: '{name}: {n} di selikê de.',
        removed: '{name} hat rakirin.',
        cleared: 'Selik vala ye.'
      },
      checkout: {
        button: 'Kirînê temam bike',
        sending: 'Kirîn tê temamkirin...',
        paymentsClosed: 'Pere dayîn hîn venebûye. Heta ku vebe, <meetup>stîkerên xwe li hevdîtinekê bistîne</meetup> an ji <mail>{email}</mail> re binivîse ka çi di selika te de ye.',
        notPriced: 'Hin ji van hîn bihayê wan tune, loma li ser înternetê nayên kirîn. Ji {email} re binivîse û em ê çareser bikin.',
        badCart: 'Selik nehat xwendin. Vala bike û dîsa biceribîne.',
        unknownItem: 'Tiştek di selikê de êdî di firoşgehê de tune. Rake û dîsa biceribîne.',
        badQuantity: 'Her tişt dikare ji 1 heta {max} caran bê sipartin.',
        tooManyItems: 'Ji bo siparîşekê ev gelek rêz in.',
        soldOut: 'Tiştek di selikê de qediya. Rake û dîsa biceribîne.',
        failed: 'Kirîn dest pê nekir. Dîsa biceribîne, an ji {email} re binivîse.'
      }
    }
  },
  common: {
    voices: "Bi gotinên xwe",
    skip: 'Derbasî naverokê bibe',
    siteDescription: 'Hackerspaceke ne-qezencî li {city}. Amûrên ewlehiyê yên çavkaniya vekirî, çalakî, hackathon û kargeh, ji her kesê ku dixwaze hîn bibe re vekirî.',
    footer: {
      identity: '{publicName} navê giştî yê {legalName} e, komeleyeke ne-qezencî ya qeydkirî ({registry}).',
      sitemap: 'Nexşeya malperê',
      emblem: 'Amblema hackeran',
      signoff: 'Hackkirina xweş.'
    },
    notFound: {
      title: 'Ev rûpel mir.',
      body: 'Di Lîstika Jiyanê de, piraniya şêweyan wiha diqedin. Tiştê ku li vir dijiya hat guhestin, an jî qet tune bû. Termînalê biceribîne, an vegere cihê ku tişt zindî ne.',
      home: 'Vegere rûpela sereke',
      terminal: 'Termînalê veke',
      error: 'cd: pel an peldankeke wisa tune'
    }
  },
  home: {
    status: { today: 'îro', tomorrow: 'sibê', inDays: 'piştî {n} rojan' },
    hero: {
      lede: 'Em hackerên ji Mezopotamyayê û derdora wê ne ku bi hev re hack dikin. Çavkaniya vekirî, deriyên vekirî, her hefte li {city}.',
      join: 'Tevlî me bibe',
      oak: 'Ev dara berûyê {weeks} hefteyên HHSê ye, ji tomaran şîn bûye. Her yek ji {merges} pull requestên merge bûyî komek pel e bi şêweya <pattern/>, li ser çiqilê projeya xwe. Her sal şaxek e, her rêzeya hevdîtinan kokek, û her kargeh, hackathon û axaftin berûyek e li erdê. Mişkê bibe ser her tiştî da ku bibînî ka çi ye. Dema tu temaşe dikî, mergeyên nû şîn dibin.'
    },
    departures: {
      title: 'Her hefte tiştek bi rê dikeve.',
      lede: 'Hevdîtin li qehwexaneyên {city}, axaftin li ser înternetê, kargehên ku her kes dikare bide. Yekê hilbijêre û were. Kes napirse ka tu çi dizanî.',
      all: 'Hemû {count} çalakî ji {year}an vir ve'
    },
    jazari: {
      kicker: 'Amed, 1206',
      title: 'Kesekî li vî bajarî 820 sal berê makîneyek bername kir.',
      p1: 'Ismail al-Jazari di dîwana Artuqiyan a Amedê de xebitî. Di 1206an de, li Amedê, wî <em>Kitêba Zanîna Amûrên Mekanîkî yên Jîr</em> qedand: pêncî makîne, her yek bi rêwerzên çêkirina xwe.',
      p2: 'Yek ji wan komeke muzîkjenên otomat bû. Mêxên li ser silindireke ku dizivirî darik bilind dikirin û ew dilîstin, loma guhertina cihê mêxan muzîk diguhert. Belkî ew yek ji makîneyên pêşîn ên bernamekirî ye, û wî nivîsand ka çawa dixebite da ku her kes bikaribe çêke.',
      try: 'Mêxan bilivîne û silindirê bizivirîne.'
    },
    tools: {
      title: 'Amûrên ku me dixwest pê hîn bibin, em bi awayekî vekirî çêdikin.',
      stars: '<count/> stêrk li hemû depoyên me, zindî tên hejmartin.',
      more: 'Hemû {count} projeyan li GitHubê bibîne',
      patternHint: 'Her şêwe ji navê amûrê tê çandin. Mişkê bibe ser da ku bixebite.',
      agentTitle: 'Ajanê te jî dikare wan bi kar bîne.',
      agentBody: 'Her amûr ji bo Claude Code, Codex û Gemini CLI wekî skill tê. Ji bo makîneyan <llms/>, <ics/> û <spaceapi/> jî hene.',
      mcpHint: 'Rêza duyem ajanê te bi vê malperê ve girê dide: jê bipirse ka vê hefteyê çi heye, an cih vekirî ye an na.',
      skills: 'Skill çawa dixebitin'
    },
    rules: {
      title: 'Sê qayde. Yên mayî hemû li ser wan e ku tên.'
    },
    photos: {
      wall: 'Her kesê ku li GitHubê beşdarî Happy Hacking Space bûye, li dora rûkenê HHS'
    },
    kinds: {
      title: 'Ji bilî hevdîtinên heftane.',
      hackathons: { label: 'hackathon', body: 'Dawiya hefteyekê û pirsgirêkeke ji vî bajarî.' },
      workshops: { label: 'kargeh', body: 'AI, Git, çapkirina 3D, elektronîk, ji aliyê endaman ve tên dayîn.' },
      events: { label: 'bûyer', body: 'Klûb, axaftin, civîn û rojên çavkaniya vekirî, hemû hatine tomarkirin.' },
      amas: { label: 'AMA', body: 'Kesên ku me dixwest ji wan bipirsin, zindî bersiv didin.' },
      posts: { label: 'nivîs', body: 'Tiştên ku endaman çêkirin û hîn bûn, hatine nivîsandin.' }
    },
    cta: {
      title: 'Carekê were.',
      body: 'Serlêdan tenê ev e. Tevlî civaka li WhatsAppê bibe da ku ji hevdîtina bê haydar bibî, paşê were silavekê bide. Destpêker armanca me ne.',
      join: 'Tevlî civakê bibe',
      github: 'Li GitHubê dest pê bike'
    },
    activity: {
      label: 'Di {weeks} hefteyên dawî de {total} pull request ji aliyê mirovan ve merge bûn',
      day: '{date}: {count} merge bûn',
      caption: 'Di {weeks} hefteyan de {total} pull request ji aliyê mirovan ve merge bûn. Çargoşeyek, rojek.'
    },
    patterns: {
      merge: { name: 'glider', meaning: 'pull requesteke merge bûyî. Amblema hackeran: biçûk e û hertim dilive.' },
      meetup: { name: 'blinker', meaning: 'hevdîtineke heftane. Dewra wê du ye: hertim vedigere, hertim li heman cihî.' },
      workshop: { name: 'keştiya fezayê', meaning: 'kargehek. Tiştekî digihîne aliyê din ê gerdûnê.' },
      hackathon: { name: 'R-pentomino', meaning: 'hackathonek. Pênc xane ku 1.103 nifşan tevlihev dimînin.' },
      event: { name: 'pi-heptomino', meaning: 'axaftin, AMA an çalakiyeke yekcar. Ji ya ku pê dest pê kir mezintir dibe.' }
    }
  },
  culture: {
    metaTitle: 'Çand',
    metaDescription: 'Amblema hackeran, etîka hackeran û rêza dirêj a çêkerên Mezopotamyayê ku Happy Hacking Space beşek ji wê ye.',
    title: 'Çanda hackeran',
    lead: 'Hackerspace bi me dest pê nekirin, û hackkirin jî bi kompîturan dest pê nekir. Ev rêza ku em tê de radiwestin e, û sembolên ku em hildigirin.',
    chapters: 'Beş',
    chapter: 'Beşa {n}',
    gliderLabel: 'Amblema hackeran, glider',
    lineage: {
      procedure: 'Nivîskarên Babîlê rêbazên gav bi gav li ser heriyê dinivîsin û bi "Rêbaz ev e." diqedînin.',
      jazari: 'Li Amedê, al-Jazari kitêbeke pêncî makîneyan û çawaniya çêkirina wan diqedîne.',
      hack: 'Peyva "hacking" di zabitnameyên Tech Model Railroad Club a MITê de derdikeve. Wateya wê kurcandin e.',
      life: 'Lîstika Jiyanê ya Conway tê weşandin. Pênc xaneyên wê dibin glider.',
      ethic: 'Steven Levy etîka hackeran dinivîse. Chaos Computer Club du rêzan li ser daneyan lê zêde dike.',
      emblem: 'Eric S. Raymond glider wekî amblema hackeran pêşniyar dike.',
      spaces: 'Di 24em Chaos Communication Congressê de şêweyên sêwirana hackerspaceyan tên pêşkêşkirin.'
    },
    emblem: {
      kicker: 'amblema hackeran',
      title: 'Pênc xane ku her û her dimeşin.',
      p1: 'Di 1970an de stûna Martin Gardner a di <em>Scientific American</em> de Lîstika Jiyanê ya John Conway da nasîn: torek ku her xane li gorî hejmara cîranên xwe dijî an dimire. Du qayde, bê lîstikvan, tevgera bêdawî.',
      p2: 'Şêweyek, glider, her çar nifşan carekê xaneyekê bi xêza xwar diçe, her û her. Di 2003an de Eric S. Raymond ew wekî amblema hackeran pêşniyar kir: Jiyan bi Înternet û Unixê re di heman demê de çêbû, û glider ew e ku hacker di her sêyan de xweşik dibînin. Qaydeyên sade, encamên ecêb.',
      p3: 'Ew ne milkê kesî ye. Her kesê ku vê çandê parve dike dikare wê bi kar bîne, bi şertekî ku Raymond eşkere kir: ew nîşana kesên ku çêdikin e, ne yên ku bi zorê dikevin hundir. Tu yê wê di dawiya sernivîsa rûpela me ya sereke de bibînî.',
      p4: 'Tabloyê bixebitîne. Paşê topa glideran bar bike û li çêbûna amblemê temaşe bike.'
    },
    jazari: {
      kicker: 'amid, 1206',
      title: 'Makîneya bernamekirî ya pêşîn li vî bajarî.',
      p1: 'Ismail al-Jazari nêzî bîst û pênc salan di dîwana Artuqiyan a Amedê de xebitî. <em>Kitêba Zanîna Amûrên Mekanîkî yên Jîr</em> a wî di 1206an de li Amedê qediya. Ew pêncî makîneyan, ji saetên avê heta otomatan, bi rêwerzan rave dike da ku kesekî din jî bikaribe wan çêke.',
      p2: 'Makîneyek qeyikeke muzîkjenên otomat bû. Mêxên li ser silindireke ku dizivirî darik bilind dikirin û ew dilîstin, loma guhertina cihê mêxan rîtm diguhert. Belkî ew yek ji makîneyên pêşîn ên bernamekirî ye. Ku wî eşkere kir ka çawa dixebitî, ew beş e ku em herî zêde xwe tê de dibînin.'
    },
    procedure: {
      kicker: '~1800 BZ',
      title: '“Rêbaz ev e.”',
      p1: 'Li jêra Dicle û Firatê, nivîskarên Babîlê pirsgirêk li ser lewheyên heriyê, gav bi gav, di bingeha 60an de çareser dikirin. Gelek ji wan bi heman rêzê diqedin: “Rêbaz ev e.” Di 1972an de Donald Knuth ew wekî algorîtmayan xwendin, rêbazên giştî yên ku ji bo her kesî hatine nivîsandin.',
      p2: 'Bingeha 60an hîn li ser zendê te ye: şêst çirke, şêst deqîqe. Mezopotamya demeke dirêj e rêbazan dinivîse.'
    },
    hack: {
      kicker: '1955',
      title: 'Hackkirin tê wateya kurcandinê. Hîn jî wisa ye.',
      p1: 'Peyv cara pêşîn di 5ê Nîsana 1955an de di zabitnameyên Tech Model Railroad Club a MITê de derdikeve: her kesê ku “li ser sîstema elektrîkê dixebite an hack dike” divê pêşî elektrîkê bibire. Hack karekî jîr û bi lîstik bû.',
      p2: 'Wateya di navê me de ev e. Dema em dibêjin happy hacking, mebesta me ew e ku tu tiştekî ji hev vekî da ku bibînî ka çawa dixebite, û paşê baştir li hev bidî. Richard Stallman dibêje wî “happy hacking” wekî xatirxwestinekê derxist: bila hackkirina te bi kêf be.'
    },
    ethic: {
      kicker: '1984',
      title: 'Etîka hackeran.',
      p1: 'Steven Levy nivîsand ka hackerên pêşîn bi çi bawer dikirin: gihîştina her tiştê ku nîşanî te dide ka dinya çawa dixebite divê bêsînor be, agahî divê azad be, mirov tenê li gorî hackkirina xwe bên nirxandin, û kompîtur dikarin huner biafirînin û jiyanê biguherînin. Chaos Computer Club du rêz lê zêde kirin: daneyên kesên din qirêj neke, û daneyên giştî bigihîne her kesî lê daneyên taybet biparêze.',
      p2: '<a>Sê qaydeyên</a> me li ser vê radiwestin, û etîka tevahî li wir hatiye rêzkirin.'
    },
    spaces: {
      kicker: '2007',
      title: 'Hackerspace, wekî şêweyek.',
      p1: 'Di 24em Chaos Communication Congressê de li Berlînê, Jens Ohlig û Lars Weiler şêweyên sêwirana hackerspaceyan pêşkêş kirin: meriv çawa cihekî domdar, serbixwe, birêkûpêk û bi afirînerî kaotîk dihêle. Piştî wê li seranserê cîhanê cih vebûn.',
      p2: '“Ji hev re herî baş bin” û do-ocracy ji heman kevneşopiyê tên, bi rêya cihên wekî Noisebridge. HHS ya li {city} ye, û <a>hevdîtina heftane ya birêkûpêk</a> ew şêwe ye ku em diparêzin.'
    },
    hhs: {
      title: "Happy Hacking Space, di navbera du çeman de.",
      p1: "Bûyera me ya yekem di sala {year} de li {city} bû. Piştî {count} bûyeran, civîn, atolye, AMA û hackathon hîn jî ji aliyê kesên ku tên û dikin ve têne meşandin.",
      p2: "Para me ya rêzê, bûyer bi bûyer, li <a>rûpela derbarê me de</a> ye. Tomara din a te ye."
    },
    eras: {
      tape: { read: "Şerîda qulkirî, ber bi aliyekî ve bikişîne", chart: "Qul çawa têne xwendin", caption: "Heke HHS di 1955an de hebûya, teleprinterekê dê hevdîtin wiha ragihanda: ji bo her tîpekê pênc qul. Ji bo xwendinê nîşanî şerîdê bide. Şerîd piştî peyamê jî didome; ji bo yên din tablo bes e." },
      bbs: { dial: "Girê bide", hangup: "Biqedîne", mute: "Bê deng", caption: "Di 1984an de tu dê bi telefonê bi HHSê ve girê bidayî. Li girê bide bitikîne, paşê HELP binivîse.", prompt: ">" },
      wiki: { caption: "Rûpela me dê di 2007an de li ser wîkiya hackerspaceekê wiha xuya bikira. Her tiştê tê de rast e. Wîkiyan tiştên ku rûpel nîşan nedida jî diparastin." },
      now: { door: "Derî", open: "vekirî", closed: "girtî", unknown: "sînyal tune", next: "Bûyera bê", none: "tiştek nehatiye plankirin", merges: "Vê heftiyê hatin yekkirin", flag: "Ala îro ne li ser rûpelê ye. Ji deriyê bipirse, bi formata ku her hackerspace pê diaxive.", caption: "Û îro, rasterast. Pêdivî bi serdemekê nîne." }
    }
  },
  rules: {
    zero: { title: "Jiyana pirêze rast nayê jiyîn", meaning: "Pirêze ew qurmik in ku piştî dirûnê li zeviyê dimînin. Li Amedê, pirêze derew e jî.", body: "Heta ku pirêze axê dinixumîne, tiştekî nû şîn nabe. Pêşî wê paqij bike: li ser kodê, li ser hevdu û li ser vî bajarî rastiyê bibêje. Sê qaydeyên din li ser vê axê radiwestin.", read: "Nivîsê bixwîne" },
    items: {
      '1': {
        title: 'Ji hev re herî baş bin',
        body: 'Her tiştê din li ser vê radiweste. Li ser kodê nerazî bin, lê qet ne li ser mirovan. Alîkariya nûhatiyê bike, wekî ku carekê kesekî alîkariya te kir.'
      },
      '2': {
        title: 'Do-ocracy',
        body: 'Heke tu dixwazî tiştek bê kirin, bike. Ji bo çêkirina tiştê şikestî, destpêkirina projeyê an lidarxistina çalakiyê destûr ne lazim e. Lê dema dikî, qayde #1 ji bîr neke.'
      },
      '3': {
        title: 'Zanîn deyn e',
        body: 'Tiştê ku tu dizanî ne ji bo ku tu ji xwe re bihêlî ye. Kargehê bide, READMEyê binivîse, bersiva wê pirsê bide ku carekê te jî hebû.'
      }
    },
    index: {
      metaTitle: 'Qayde',
      metaDescription: 'Sê qaydeyên Happy Hacking Space, û etîka hackeran a ku jê tên.',
      title: 'Sê qayde',
      lead: 'Pirtûka qaydeyan bi zanebûn kurt e. Van bîne bîra xwe û tu dizanî li vir tişt çawa dimeşin.',
      ruleLabel: 'Qayde {n}: ',
      poster: 'posterê veke û çap bike',
      originTitle: 'Qayde ji ku tên',
      origin:
        '“Ji hev re herî baş bin” û do-ocracy bi salan e awayê birêvebirina hackerspaceyên wekî Noisebridge ne. Di binê wan de etîka hackeran a kevntir heye: Steven Levy di 1984an de ew nivîsand, û Chaos Computer Club du rêz li ser daneyan lê zêde kirin ku ji bo cihekî ku amûrên ewlehiyê çêdike hê girîngtir in.',
      originLink: 'çîroka li pişt wê'
    },
    ethic: {
      access: 'Gihîştina kompîturan, û her tiştê ku dikare nîşanî te bide ka dinya çawa dixebite, divê bêsînor û temam be.',
      information: 'Hemû agahî divê azad be.',
      authority: 'Ji desthilatê bawer neke. Nenavendîbûnê pêş bixe.',
      judged: 'Divê hacker li gorî hackkirina xwe bên nirxandin, ne li gorî diploma, temen, nijad an pozîsyonê.',
      art: 'Tu dikarî li ser kompîturê huner û xweşikî biafirînî.',
      better: 'Kompîtur dikarin jiyana te ber bi başiyê ve biguherînin.',
      litter: 'Daneyên kesên din qirêj neke.',
      publicData: 'Daneyên giştî bigihîne her kesî, daneyên taybet biparêze.'
    },
    poster: {
      metaTitle: 'Qayde #{n}: {title}',
      kicker: 'Happy Hacking Space, qayde',
      tagline: 'Cihekî civakê ji bo<br/>hacker, destkar û keşfkeran',
      print: 'Vî posterî çap bike'
    }
  },
  events: {
    index: {
      metaDescription: 'Hevdîtin, kargeh û axaftinên Happy Hacking Space li {city} û li ser înternetê.',
      title: 'Çalakî',
      lead: 'Ji {since} vir ve {count} çalakî. Ji her kesî re vekirî ye. Dem bi saeta {city} ne, UTC+3.',
      subscribe: '+ di salnameya xwe de bibe abone',
      departing: 'Di demeke nêzîk de bi rê dikevin',
      status: { today: 'îro', tomorrow: 'sibê', inDays: 'piştî {n} rojan' },
      archiveTitle: 'Hemû çalakiyên ku me li dar xistine',
      archiveLead: 'Her sal rêzek, her hefte xaneyek. Di xaneyên ronîtir de ji yek çalakiyê zêdetir hebûn.',
      wall: {
        title: 'Dîwara posteran',
        lead: '{posters} posteran {events} çalakî ragihandin. Yekê veke da ku bibînî; hejmar nîşan dide ku wî posterî çend çalakî ragihandine.'
      },
      glossary: {
        title: 'Peyvên ku em bikar tînin',
        lead: 'Kurtenivîsên ku tu ê di sohbet û parvekirinên me de bibînî.',
        items: {
          hhs: '<b>HHS</b>: Happy Hacking Space, ango em.',
          weekly: '<b>Weekly</b>: HHS Weekly, civîna me ya heftane li cihê me.',
          hhh: '<b>HHH</b>: Happy Hacker Hour, civîna me ya mehane ya êvarê li qehwexaneyekê.',
          at: '<b>@cih</b>: cihê ku kesek niha lê ye. “@nevada” tê wateya li Nevadayê, qehwexaneyek li {city}.'
        }
      },
      years: 'Sal',
      year: {
        summary: '{events}, {oneOffs}',
        summaryWithSeries: '{events}, {oneOffs}, {series}',
        eventsOne: '{n} çalakî',
        eventsOther: '{n} çalakî',
        oneOffs: '{n} yekcar',
        series: '{n} rêze'
      }
    },
    detail: {
      departed: '{day} bi rê ket',
      canceled: '{day} betal bû',
      departing: '{day} bi rê dikeve',
      seriesNumber: 'Di arşîvê de hejmara {n} ya vê çalakiyê',
      time: '{year}, {start} heta {end}, saeta {city}',
      canceledNote: 'Ev çalakî betal bû.',
      where: 'cih',
      directions: 'rê',
      repeats: 'dubare dibe',
      hostedBy: 'mêvandar',
      attend: 'Ji bo beşdarbûnê tevlî civakê bibe',
      addToCalendar: 'Li salnameyê zêde bike',
      next: 'Binêre ka ya bê çi ye',
      recording: {
        label: 'Tomarê bilîze',
        note: 'lîstikvana YouTubeê bar dike'
      }
    },
    collection: {
      comingUp: 'Yên bê',
      past: 'Yên borî'
    },
    hackathons: {
      metaDescription: 'Hackathon û code jamên ku Happy Hacking Space li {city} li dar dixe.',
      title: 'Hackathon',
      lead: 'Dawiya hefteyekê, pirsgirêkeke ji vî bajarî, û odeyek tijî mirovên ku biryar didin bersivê çêkin. Mîrata çandî, veguhastin, code jam.',
      guide: 'rêbera me ya ji bo qezenckirinê',
      empty: 'Niha tu hackathon nehatiye plankirin. Tu dixwazî yekê li dar bixî? Ev qayde #2 e.',
      partners: {
        title: 'Bi hevkaran re hatin lidarxistin',
        lead: 'Hackathonên cîhanî yên ku beşeke wan li {city} heye, bi yên din re.',
        spaceApps2026: 'Du roj, belaş, li ser daneyên vekirî yên NASA. Endamekî me cara duyemîn Rêberê Herêmî bû; HHS hevkarê rêxistinê yê herêmî bû, mentor û jûrî ji civakê.',
        spaceApps2025: 'Endamên HHS di tîma rêxistinê de, mentorê tîman û di jûriyê de.',
        daydream2025: 'Beşa herêmî ya Daydream, game jama cîhanî ya ji bo ciwanan. 24 saet, pênc lîstik.'
      }
    },
    workshops: {
      metaDescription: 'Kargehên pratîkî li Happy Hacking Space: AI, Git, çapkirina 3D, elektronîk û hê bêtir.',
      title: 'Kargeh',
      lead: 'AI ji bo zarok û jinan, Git wekî korsanekî, çapkirina 3D, pixel art, laboratuvarên elektronîkê. Her kargeh ji aliyê endamekî ku pêşî ew hîn bûye ve tê dayîn. Zanîn deyn e.',
      empty: 'Niha tu kargeh nehatiye plankirin. Tiştekî ku hêjayî hînkirinê ye dizanî? Yekê li dar bixe.'
    },
    amas: {
      metaTitle: 'AMA',
      metaDescription: 'Danişînên “ji min çi dixwazî bipirse” bi kesên ku civakê dixwest pê re biaxive.',
      title: 'Ji min çi dixwazî bipirse',
      lead: 'Em gazî kesekî dikin ku me hertim dixwest pê re biaxivin, û tevahiya civakê tê û zindî pirsan dike.',
      empty: 'Niha tu AMA nehatiye plankirin. Divê em paşê gazî kê bikin? Di civakê de ji me re bibêje.'
    }
  },
  visit: {
    metaTitle: 'Serdan',
    metaDescription: 'Serdana te ya pêşîn li Happy Hacking Space li {city}: kengê, li ku û çi bînî.',
    title: 'Serdana te ya pêşîn',
    lead: 'Ne serlêdan heye, ne jî heq. Çalakiyekê hilbijêre, were, bibêje ku cara te ya pêşîn e. Kesek dê cih nîşanî te bide.',
    when: 'kengê',
    directionsTo: 'Rê ber bi {place}',
    fallback: 'HHS Weekly, her Sêşemê saet 19:00.',
    where: 'li ku',
    directions: 'Rê bibîne',
    elsewhere: 'Hin çalakî li qehwexaneyan an li ser înternetê çêdibin. Rûpela her çalakiyê dibêje li ku ye.',
    bring: {
      label: 'bîne',
      curiosity: 'Meraq.',
      laptop: 'Laptopek, heke hebe. Heke tune be jî, dîsa were.',
      question: 'Pirsek ku tu lê asê mayî.'
    },
    steps: {
      join: { title: 'Tevlî civakê bibe', body: 'Civaka WhatsAppê ew cih e ku her çalakî lê tê ragihandin.' },
      pick: { title: 'Çalakiyekê hilbijêre', body: 'HHS Weekly ya Sêşeman destpêka herî hêsan e.' },
      show: { title: 'Were', body: 'Bibêje ku cara te ya pêşîn e. Di rê de sê qaydeyan bixwîne.' },
      act: { title: 'Tiştekî bike', body: 'Bugekê çareser bike, pirsekê bike, tiştê ku dizanî hîn bike. Endamtî ev e.' }
    },
    contact: {
      title: 'Pêşî bi me re têkilî dayne',
      body: 'Pirsên berî hatinê, axaftineke ku dixwazî bidî, an komeke dibistanê ku dixwazî bînî: ji <a>{email}</a> re binivîse.'
    }
  },
  blog: {
    index: {
      metaDescription: 'Nivîsên ji civaka Happy Hacking Space.',
      title: 'Blog',
      lead: 'Endam tiştên ku çêkirin û hîn bûn dinivîsin. Zanîn deyn e.',
      newsletterTitle: 'Bulten',
      newsletterLead: 'Nivîsên nû, çalakiyên bê û tiştên ku derketin, nêzî mehê carekê.',
      rss: 'An jî bi <a>RSS</a> bişopîne.',
      all: 'Hemû',
      topics: 'Mijar',
      topicNames: { security: "Ewlehî", ai: "AI û dane", code: "Kod", opensource: "Çavkaniya vekirî", community: "Civak", ideas: "Raman" },
      search: "Di nivîsan de bigere",
      language: "Ziman",
      page: "Rûpel {n} ji {total}",
      empty: "Tu nivîs li hev nayê.",
      clear: "Parzûnan paqij bike"
    },
    post: {
      author: "Nivîskar",
      topics: "Mijar",
      published: "Weşan",
      minutes: "{n} deqîqe xwendin",
      tree: "Naverok",
      newer: "Nûtir",
      older: "Kevntir",
      writeTitle: "Ji blogê re binivîse",
      writeBody: "Her kes dikare nivîsekê bişîne: raporek, çareseriya labekê, axaftinek an gotarek. Forma li ser GitHubê tije bike; berpirsek wê dixwîne û li vir tê weşandin.",
      writeCta: "Nivîsê bişîne"
    },
    philosophy: {
      metaTitle: 'Felsefe',
      metaDescription: 'Dema em hack dikin, çêdikin û keşf dikin, em di rewşa xwe ya herî baş de ne.',
      title: 'Hack bike. Çêke. Keşf bike.',
      quote: 'Hackkirin tê wateya keşfkirina sînorên ya mimkun bi ruhekî lîstikî. Çalakiyên ku jîriya lîstikî nîşan didin xwedî nirxa hackê ne.',
      origin: 'ev ji ku tê'
    }
  },
  media: {
    live: {
      metaTitle: 'Zindî',
      metaDescription: 'Weşana zindî û tomarên Happy Hacking Space.',
      title: 'Niha',
      lead: 'Her tiştê li ser vê rûpelê bi serê xwe nû dibe: derî, saet, çalakiya bê, û her push, review û merge dema ku dikeve.',
      onAir: 'Li ser weşanê',
      stream: {
        title: 'Weşana zindî ya Happy Hacking Space',
        label: 'Weşanê bar bike',
        note: 'lîstikvana Kickê bar dike, ku cookieyên xwe datîne'
      },
      statusNote: 'Rewşa li jor her 30 çirkeyan li hember Kickê tê kontrolkirin. Dema weşan tune be, hejmartina paşverû dibêje çalakiya bê kengê dest pê dike.',
      onGithub: 'Li GitHubê',
      recordings: 'Tomar',
      recordingsLead: 'Barkirinên herî nû yên kanala civakê, rasterast ji feeda wê.',
      subscribe: 'Li YouTubeê bibe abone',
      viewsOne: '{n} temaşe',
      viewsOther: '{n} temaşe',
      short: 'short',
      from: 'Ji {title}'
    },
    stickers: {
      title: 'Stîker',
      metaDescription: 'Stîkerên Happy Hacking Space.',
      lead: 'Li hevdîtinan her laptop bi van nixumandî ye. Were yekê û çendan bibe. Mişkê bibe ser da ku veqetînî.',
      names: {
        pixelated: 'Pixelated',
        believeIt: 'Believe it',
        frenz: 'Frenz',
        fanta: 'Fanta, çapa HHSê',
        minecraft: 'Minecraft, çapa HHSê'
      }
    }
  },
  about: {
    meta: {
      title: 'Derbarê me de',
      description: 'Happy Hacking Space hackerspaceke ne-qezencî ye li {city}, û ev e koka wê.'
    },
    header: {
      title: 'Malek ji bo hackerên Mezopotamyayê',
      lead: 'Hacker, destkar û keşfkerên ku li {city} û li ser înternetê bi hev re tiştan çêdikin. Li vir e ka em ji hackkirinê çi fam dikin, û ew ji ku tê.'
    },
    hacking: {
      title: 'Mebesta me ji hackkirinê',
      body: 'Keşfkirina sînorên ya mimkun bi ruhekî lîstikî. Ji hev vekirina tiştan da ku bibînî çawa dixebitin, çêkirina tiştê ku kesî nexwestiye, û parvekirina tiştê ku tu hîn bûyî. Peyv di 1955an de li ser rêhesineke modelê dest pê kir, û li vir hîn jî wateya wê ev e.',
      activities: {
        weekly: 'HHS Weekly, her Sêşemê saet 19:00, li cih û li ser înternetê.',
        fridays: 'Open Source Fridays, ku em projeyekê hildibijêrin û derdixin.',
        workshops: 'Kargehên li ser Git, Docker, çapkirina 3D, AI û elektronîkê.',
        clubs: 'Klûbên pirtûk, lîstik, werziş, îngilîzî û bernamenûsiya pêşbaziyê.',
        tools: 'Amûrên ewlehiyê yên çavkaniya vekirî, ku endam çêdikin û diparêzin.'
      }
    },
    lineage: {
      title: 'Rêza me',
      hint: 'Ber bi kêlekê ve bigerîne. Her xal çîroka xwe vedike.',
      milestones: {
        first: 'Happy Hacking Space çalakiya xwe ya pêşîn li dar dixe.',
        workshop: 'Kargeha pêşîn: endamek tiştê ku dizane hîn dike.',
        ama: 'AMAya pêşîn: kesekî ku me dixwest jê bipirsin, zindî bersiv dide.',
        hackathon: 'Hackathona pêşîn: dawiya hefteyekê û pirsgirêkeke ji vî bajarî.',
        nth: 'Çalakiya {n}em.'
      },
      next: 'paşê',
      continues: 'Rêz bi te berdewam dike.'
    },
    faq: {
      title: 'Pirs',
      items: {
        what: {
          q: 'HHS çi ye?',
          a: 'Civakeke ne-qezencî ya hacker, destkar û keşfkeran li Mezopotamyayê ku bi hev re çêdikin. {identity}'
        },
        join: {
          q: 'Ez çawa dikarim tevlî bibim?',
          a: 'Tevlî civaka WhatsAppê bibe, an were yek ji çalakiyên rûbirû. Ew qas.'
        },
        free: {
          q: 'Belaş e?',
          a: 'Erê. Tevlîbûn û piraniya çalakiyan belaş in. Dibe ku hin kargehên taybet ji te bixwazin ku lêçûna materyalan bidî.'
        },
        code: {
          q: 'Ma divê ez kodkirinê bizanibim?',
          a: 'Na. Destpêker armanca me ne. Meraqa xwe bîne û sê qaydeyan bixwîne.'
        },
        run: {
          q: 'Ez dikarim çalakiyekê li dar bixim an projeyekê dest pê bikim?',
          a: 'Erê. Ev qayde #2 e, do-ocracy: heke tu dixwazî bê kirin, bike. Qayde #3 dibêje tiştê ku hîn dibî hînî kesên din bike.'
        }
      },
      more: 'Hîn meraq dikî? <visit>Serdana pêşîn plan bike</visit> an <join>tevlî civakê bibe</join>.'
    },
    legal: {
      title: 'nasnameya fermî',
      legalName: 'Navê fermî',
      registry: 'Qeyd',
      address: 'Navnîşan',
      email: 'E-name'
    }
  },
  projects: {
    meta: {
      title: 'Proje',
      description: 'Amûrên ewlehî, OSINT û AIyê yên çavkaniya vekirî ku civaka Happy Hacking Space çêkirine.'
    },
    tools: {
      vt: { summary: 'Ji termînala xwe laboratuvarên bi zanebûn lawaz ên wekî DVWA, Juice Shop û WebGoat rake.' },
      sindoq: {
        meaning: 'qutî',
        summary: 'APIyek ji bo xebitandina koda neewle ya ku AI çêkiriye di Docker, Podman, gVisor, Firecracker, Kubernetes an cloudê de.'
      },
      gakido: { summary: 'Clientekî HTTP yê Pythonê yê bilez ku li ser HTTP/1.1, 2 û 3 xwe wekî gerokên rastîn nîşan dide.' },
      dit: {
        meaning: 'hat dîtin',
        summary: 'Bi fêrbûna makîneyê ji te re dibêje ka rûpeleke HTML, form û her qadeke wê ji bo çi ne.'
      },
      funURL: { summary: 'Kêra Swîsrî ya URLyan: parse, kontrol, guhertin, kodkirin, vekodkirin û rakirina dubareyan.' },
      pirebok: {
        meaning: 'jina sêrbaz',
        summary: 'Fuzzerekî dijber ê rêberkirî ku payloadan bi lêgerîna evolusyonî pêş dixe.'
      },
      metamaska: { summary: 'Payloadên xerab dabeş dike: SQL injection, XSS, path traversal û command injection.' },
      witness: { summary: 'Delîlên webê digire û bi yekparebûna kriptografîk mor dike, da ku tu bikaribî îspat bikî ku te ew dîtiye.' },
      osmctl: { summary: 'OpenStreetMap ji termînalê: nexşeyê bixwîne, lê bigere, biguherîne û beşdarî wê bibe.' },
      hush: { summary: 'Teleprompterekî nedîtbar di notcha MacBooka te de ku dengê te dişopîne. Herêmî dixebite.' },
      'awesome-hackathon': { summary: 'Amûr û çavkanî ji bo ku tu hackathonan çêkî, sêwirînî û qezenc bikî.' }
    },
    index: {
      lead: 'Her tiştê ku em çêdikin çavkaniya vekirî ye. Yekê hilbijêre, issueyan bixwîne, pull requestekê veke. Hemû destpêk ev e.',
      patternHint: 'Her şêwe ji navê amûrê tê çandin. Mişkê bibe ser da ku bixebite.',
      issues: {
        title: 'Tiştekî hilde',
        lead: '{count} issueyên vekirî ku hîn kesî negirtine. Yên ji destpêkeran re guncav pêşî tên. Binivîse ku tu li ser e yî, paşê pull requestekê veke.'
      },
      repos: {
        title: 'Hemû depo',
        lead: '{count} çalak, pushya herî nû pêşî. Her yekê li vir rûpeleke bi READMEya xwe heye.',
        pushed: '{time} push bû'
      },
      archived: {
        title: 'Arşîvkirî',
        lead: 'Qediyane an li aliyekî hatine danîn. Hîn tên xwendin, hîn tên fork kirin.'
      },
      merges: {
        title: 'Salek merge',
        recent: 'nû merge bûn, ji aliyê {count} kesan ve',
        byline: '{repo} ji aliyê @{author} ve'
      },
      agents: {
        title: 'Wan ji ajanê xwe bi kar bîne',
        lead: 'Her amûr ji bo Claude Code, Codex û Gemini CLI wekî skill tê.',
        mcp: 'An jî ajanê xwe bi vê malperê ve girê bide:',
        skills: 'Skill çawa dixebitin',
        all: 'Hemû depo'
      }
    },
    repo: {
      archived: 'arşîvkirî',
      pushed: '{time} push bû',
      kurdishFor: 'Bi wateya “{meaning}”',
      oak: 'çiqilê wê di dara berûyê de bibîne',
      contribute: 'li githubê beşdar bibe',
      noReadme: 'Hîn READMEya vê depoyê tune. Nivîsandina yekê pull requesteke pêşîn a baş e.',
      install: 'sazkirin',
      merged: 'nû merge bûn',
      noMerges: 'Hîn pull requesteke merge bûyî tune. Ya te dikare bibe ya pêşîn.',
      all: 'hemû proje',
      commits: {
        title: 'Di 52 hefteyan de {count} commit',
        label: 'Di 52 hefteyên dawî de {count} commit',
        week: '{count} commit',
        start: 'salek berê',
        end: 'vê hefteyê'
      }
    }
  },
  people: {
    team: {
      meta: {
        title: 'Mirov',
        description: 'Dilxwazên ku Happy Hacking Space birêve dibin, û her kesê ku bi wan re tiştan derdixe.'
      },
      title: 'Ji aliyê hackeran ve, ji bo hackeran.',
      lead: 'Em bawer dikin bi dinyayeke ku her kes tê de xwedî hêz e ku bibe ew guherîna ku dixwaze li dora xwe bibîne. {count} dilxwaz klûban birêve dibin, cih dimeşînin û Sêşeman didomînin.',
      shippers: {
        title: 'Her kesê ku li vir kod derxistiye',
        lead: 'Her kesê ku di yek ji projeyên me yên çavkaniya vekirî de commiteke wî heye. Sernav ne şert in; commit şert in. Rûyekî hilbijêre da ku pelên wî di dara berûyê de geş bibin.',
        tipOne: '@{login}: di {repos} projeyê de {commits} commit',
        tipOther: '@{login}: di {repos} projeyan de {commits} commit'
      },
      alumni: {
        title: 'Spas',
        lead: 'Wan beşek ji tiştê ku li vir heye çêkir, paşê radestî yên din kir.'
      },
      outro: 'Li vir kes nehat tayînkirin. Her yekî ji wan dît ku tiştek divê bê kirin, û kir. Ev qayde #2 e, û lîste vekirî ye.',
      photo: 'Tîma Happy Hacking Space bi hev re',
      board: {
        title: 'Desteya rêveberiyê û şêwirmend',
        roles: {
          founder: 'Damezrîner û Serokê Hackkirinê',
          cofounder: 'Hevdamezrîner û Ninja'
        },
        seat: 'Navê te li vir',
        seatRole: 'Şêwirmendê desteyê',
        seatAsk: 'Dixwazî şêwirmendiyê bikî? <a>Ji me re binivîse.</a>'
      },
      units: {
        hq: {
          title: 'Navend',
          lead: 'Cihê li {city} dimeşîne: amûr, klûb û hevdîtinên heftane.'
        },
        campus: {
          title: 'Beşa Kampusê',
          lead: 'Klûbên ku xwendekar li zanîngehên xwe birêve dibin.'
        },
        school: {
          title: 'HHS NextGen',
          lead: 'Ji bo xwendekarên lîseyê yên ku dixwazin zû dest pê bikin.'
        }
      },
      teams: {
        openSource: {
          title: 'Çavkaniya vekirî',
          lead: 'Amûran diparêze û tiştên ku mirov dişînin dinirxîne.'
        },
        academy: {
          title: 'Akademî û klûb',
          lead: 'Klûbên pirtûk, nivîsandin, ziman û lîstikan, û kesên ku wan didomînin.'
        },
        career: {
          title: 'Kariyer',
          lead: 'CV, hevpeyvînên karî û karên pêşîn.'
        },
        interns: {
          title: 'Stajyer',
          lead: 'Bi birêvebirina beşên rastîn ên HHSê hîn dibin.'
        },
        dicle: {
          title: 'HHS Dicle',
          lead: 'Zanîngeha Dîcleyê.'
        },
        sirnak: {
          title: 'HHS Şırnak',
          lead: 'Zanîngeha Şirnexê.'
        },
        highschool: {
          title: 'Berpirsiyar',
          lead: ''
        }
      },
      leadsSoon: 'Berpirsiyar di nêzîk de tên ragihandin. <a>Derbarê klûban de</a>',
      community: {
        title: 'Civak',
        lead: 'Sernav ne şert in. Her kesê li jêr tiştek derxistiye.'
      },
      more: 'Zêdetir bixwîne',
      less: 'Kêmtir nîşan bide'
    },
    support: {
      meta: {
        title: 'Piştgirî',
        description: 'Meriv çawa piştgiriya Happy Hacking Space dike: dem, jêhatîbûn, cih û hardware.'
      },
      title: 'Piştgirî',
      lead: 'Em niha bexşînên diravî qebûl nakin. Tiştê ku cih dimeşîne dem, jêhatîbûn, ode û hardware ye, û em van hemûyan bi dilxweşî digirin.',
      ways: {
        teach: { title: 'Tiştekî hîn bike', body: 'Kargehekê li dar bixe an axaftinekê bide. Her tiştê ku em dizanin, kesekî li vir hînî me kiriye.' },
        code: { title: 'Kod derxe', body: 'Her amûr çavkaniya vekirî ye. Issueyekê hilbijêre û pull requestekê veke.' },
        host: { title: 'Mêvandariya me bike', body: 'Odeyek, quncikeke qehwexaneyê an laboratuvarek ji bo êvarekê: çalakî wisa çêdibin.' },
        hardware: { title: 'Hardware deyn bide', body: 'Laptop ji bo kesên ku tune ne, kartên elektronîk, printer, parçe.' },
        sponsor: { title: 'Sponsoriya çalakiyekê bike', body: 'Çay, xwarin û xelat ji bo hackathonekê an dawiya hefteyeke kargehan.' },
        bring: { title: 'Mirovan bîne', body: 'Ji kesekî meraqdar re behsa Sêşeman bike. Piraniya me wisa hatin.' }
      },
      roles: {
        title: 'Rolên vekirî',
        body: 'Pozîsyonên bi mûçe tune ne, û niha rolên vekirî jî tune ne ku serlêdan jê re bê kirin. Her rol li vir dilxwazî ye, û piraniya wan dest pê kirin ji ber ku kesekî berî ku kes bipirse kar kir. Ev do-ocracy ye.',
        team: 'Kesên ku kirin nas bike'
      },
      institutions: {
        title: 'ji bo saziyan',
        body: '{identity} Ji bo hevkarî û pirsên fonê ji <a>{email}</a> re binivîsin.'
      }
    },
    contact: {
      meta: {
        title: 'Têkilî',
        description: 'Hemû rêyên gihîştina Happy Hacking Space.'
      },
      title: 'Têkilî',
      lead: 'Ji me re binivîse, an me li ku derê ku tu jixwe lê yî bibîne.',
      email: {
        title: 'e-name',
        body: 'Axaftin, hevkarî, serdanên dibistanan, çapemenî. Mirovek her yekê dixwîne.'
      },
      post: {
        title: 'poste',
        visit: 'li şûna wê serdanekê plan bike'
      },
      groups: {
        talk: 'axaftin',
        watch: 'temaşe bike û guhdarî bike',
        follow: 'bişopîne',
        build: 'çêke'
      },
      channels: {
        whatsapp: 'Civaka WhatsAppê',
        podcast: 'Podcast li Spotifyê'
      }
    }
  },
  policy: {
    conduct: {
      meta: {
        title: 'Rêziknameya tevgerê',
        description: 'Em li Happy Hacking Space çawa bi hev re tevdigerin, û meriv çawa pirsgirêkekê ragihîne.'
      },
      title: 'Rêziknameya tevgerê',
      lead: 'Guhertoya kurt qayde #1 e: ji hev re herî baş bin. Guhertoya dirêj li jêr e, digel awayê ragihandina pirsgirêkekê.',
      report: {
        title: 'pirsgirêkekê ragihîne',
        body: 'Ji <a>{email}</a> re binivîse, an rûbirû ji her endamekî tîmê re bibêje. Ragihandin bi nepenî tên parastin.'
      },
      rules: 'sê qayde',
      unavailable: 'Metna tevahî niha nehat barkirin.'
    },
    security: {
      meta: {
        title: 'Ewlehî',
        description: 'Meriv çawa qelsiyekê di projeyên Happy Hacking Space de ragihîne.'
      },
      title: 'Qelsiyekê ragihîne',
      lead: 'Em amûrên ewlehiyê çêdikin, loma em raporan ciddî digirin. Spas ku te pêşî ji me re got.',
      unavailable: 'Polîtîka niha nehat barkirin.'
    },
    brand: {
      meta: {
        title: 'Marqe',
        description: 'Logo, reng, tîp û stîkerên Happy Hacking Space.'
      },
      title: 'Marqe',
      lead: 'Logo, reng û tîp ji bo her kesê ku bi HHSê re an li ser HHSê tiştekî çêdike. Bi azadî bi kar bînin; ala zer bihêlin.',
      download: 'Hemûyan daxe (.zip)',
      logos: {
        title: 'Logo',
        flagColor: { label: 'Ala, rengîn', download: 'Alaya rengîn daxe' },
        flagWhite: { label: 'Ala, spî', download: 'Alaya spî daxe' },
        wordmarkWhite: { label: 'Logoya nivîskî, spî', download: 'Logoya nivîskî ya spî daxe' },
        wordmarkBlack: { label: 'Logoya nivîskî, reş', download: 'Logoya nivîskî ya reş daxe' }
      },
      alive: {
        title: 'Ala zindî ye',
        body: 'Li ser webê, ala bi xaneyên Lîstika Jiyanê tê xêzkirin û glideran, amblema hackeran, davêje. Guhertoya xaneyan ji bo ekran û tevgerê bi kar bîne; ala vektorî ji bo çapê.',
        why: 'çima glider'
      },
      colors: {
        title: 'Reng',
        notes: {
          flag: 'Tekane rengê balkêş. Xaneyên zindî, girêdan, ala bi xwe.',
          night: 'Paşxane.',
          mortar: 'Nivîs, li gorî kilsa di navbera kevirên bazaltî yên {city} de.',
          dust: 'Nivîsa duyem.',
          ash: 'Etîket û metadata.'
        }
      },
      type: {
        title: 'Tîp',
        roles: {
          doto: 'Nîşandan. Tîpeke dot-matrix ku ji heman xaneyên Lîstika Jiyanê hatiye çêkirin.',
          departure: 'Etîket, dem, termînal.',
          geist: 'Her tiştê ku tu dixwînî.'
        }
      },
      stickers: {
        title: 'Stîker',
        body: '<a>Hemû stîkeran bibîne</a>, paşê yên rastîn li hevdîtinekê bistîne.'
      }
    }
  },
  clubs: {
    meta: {
      title: 'Klûb',
      description: 'Klûbên Happy Hacking Space li Zanîngeha Dîcleyê û Zanîngeha Şirnexê, û meriv çawa li zanîngeh an lîseya xwe yekê ava dike.'
    },
    title: 'Klûb',
    lead: 'Happy Hacking Space li du zanîngehan klûbên xwe hene. Xwendekar li kampusa xwe hev dibînin, çalakiyên xwe li dar dixin û heman sê qaydeyên cihê li {city} diparêzin.',
    startCta: 'Klûbekê ava bike',
    labels: {
      university: 'zanîngeh',
      city: 'bajar',
      people: 'mirov',
      events: 'çalakî'
    },
    list: {
      dicle: {
        university: 'Zanîngeha Dîcleyê',
        city: '{city}'
      },
      sirnak: {
        university: 'Zanîngeha Şirnexê',
        city: 'Şirnex'
      }
    },
    soon: {
      title: 'Berpirsiyar di nêzîk de tên ragihandin',
      body: 'Li vir dixwînî û dixwazî alîkariya birêvebirinê bikî? <a>Ji me re binivîse</a>.'
    },
    noEvents: 'Hîn çalakî tune. Ya pêşîn dê li vir bê nîşandan.',
    highSchool: {
      title: 'Lîse jî',
      body: 'HHS NextGen heman ramanê dibe lîseyan. Lîseyek dikare bi heman awayê zanîngehekê klûbekê ava bike.',
      ledBy: 'Bi berpirsiyariya {name}.'
    },
    start: {
      title: 'Li dibistana xwe klûbekê ava bike',
      lead: 'Ne heq heye, ne jî forma serlêdanê. Çend kesên ku dixwazin tiştan çêbikin, odeyek û demeke birêkûpêk bes e.',
      steps: {
        friends: {
          title: 'Du-sê hevalan bibîne',
          body: 'Hevpolek, hevalê laboratuvarê, kesek ji beşeke din. Klûb bi çend kesên ku dixwazin bi hev re hîn bibin dest pê dike.'
        },
        write: {
          title: 'Ji me re binivîse',
          body: 'Ji me re bibêje dibistana te kîjan e, tu kî yî û dixwazî çi bikî: <a>{email}</a>. Em ê bi te re li ser biaxivin. Ji bo bersivên zûtir, di <wa>civaka me ya WhatsAppê</wa> de bipirse.'
        },
        first: {
          title: 'Hevdîtina pêşîn li dar bixe',
          body: 'Odeyekê veqetîne, laptopan bîne, tiştekî ji bo hînbûn an çêkirinê hilbijêre. Biçûk jî baş e.'
        },
        weekly: {
          title: 'Her hefte bidomîne',
          body: 'Heman roj, heman saet, her hefte. Hevdîtineke birêkûpêk ji ya mezin girîngtir e: HHS Weekly jî her Sêşemê wisa dimeşe.'
        }
      }
    },
    rules: {
      title: 'Heman sê qayde',
      lead: 'Klûb beşek ji Happy Hacking Space e, loma li ser heman qaydeyên cih dimeşe.'
    },
    offer: {
      title: 'Em çi tînin',
      items: {
        firstEvent: 'Alîkarî di plankirin û lidarxistina çalakiya te ya pêşîn de.',
        speakers: 'Axaftvan ji civakê ji bo axaftinan.',
        playbook: 'Tiştên ku ji me re bi kêr hatin, û yên ku nehatin.',
        stickers: '<a>Stîker</a>.'
      },
      not: 'Em fona klûban nadin û hardware belav nakin. Klûb bi endamên xwe dimeşe.'
    },
    close: {
      title: 'Dora dibistana te ye?',
      body: 'Ji <a>{email}</a> re binivîse: dibistana te, bajarê te û kî tevlî ye.'
    }
  },
  care: {
    parents: {
      meta: {
        title: 'Ji bo dêûbavan',
        description: 'Happy Hacking Space çi ye, ciwan li wir çi dikin, bihayê wê çi ye û meriv çawa digihîje kesên ku wê birêve dibin.'
      },
      title: 'Ji bo dêûbavan',
      lead: 'Zarokê te dixwaze were hackerspaceekê. Li vir e ka li wir çi diqewime, kî li wir in, ew ê çi bi xwe re bibe malê, û tu çawa dikarî were û bi çavên xwe bibînî.',
      proof: {
        label: 'heta niha',
        events: 'çalakî ji {year} ve',
        workshops: 'atolye û axaftin',
        people: 'kes beşdarî çavkaniya me ya vekirî bûn',
        cost: 'lîre ji bo tevlêbûnê'
      },
      evening: {
        label: 'êvarek li hhsê',
        title: 'Hevdîtina heftane çawa derbas dibe',
        lead: 'Her {day}, heman saet, heman cih. Êvar wiha derbas dibe.',
        steps: {
          arrive: { title: 'Were', body: 'Derî vedibin. Kesên nû bi xêrhatinê tên pêşwazîkirin û kesekî dibînin ku li cem rûnin.' },
          hello: { title: 'Silav bide', body: 'Gerek kurt: tu kî yî û li ser çi dixebitî. Gotina “hê tiştek tune” jî baş e.' },
          work: { title: 'Tiştan çêke', body: 'Mirov dibin cot, alîkariya hev dikin, û li ser kod, elektronîk an her tiştê ku meraq dikin dixebitin.' },
          share: { title: 'Nîşan bide', body: 'Kî bixwaze, tiştê ku çêkiriye nîşan dide. Tiştên biçûk jî tên hesibandin.' },
          home: { title: 'Biçe malê', body: 'Hevdîtin di wê saetê de diqede ku li rûpela çalakiyê hatiye nivîsandin.' }
        }
      },
      gain: {
        label: 'ew çi bi xwe re dibin',
        title: 'Jêhatiyên ku xuya dibin',
        items: {
          portfolio: { title: 'Portfolyoyeke vekirî', body: 'Karê wan bi navê wan bi xwe li GitHubê ye. Zanîngeh û kardêr dikarin bibînin ka wan çi çêkiriye, ne tenê çi xwendiye.' },
          speak: { title: 'Wêrekiya axaftinê', body: 'Pêşî projeyekê ji odeyeke tije re rave dikin, paşê atolyeyekê birêve dibin: li vir destpêkerên şermok bi vî awayî dibin mamoste.' },
          team: { title: 'Bi kesên din re xebat', body: 'Projeyên rastîn tê wateya nirxandin, demên dawî û alîkariya kesekî ku asê maye.' },
          network: { title: 'Kesên ku jê hîn bibin', body: 'Endezyar, lêkolîner û xwendekarên çend sal li pêş, her hefte di heman odeyê de, li bajarê xwe.' }
        }
      },
      visit: {
        title: 'Cara yekem bi zarokê xwe re were',
        body: 'Dêûbav li her hevdîtinê bi xêr hatin. Rûne, organîzatoran nas bike, çi bixwazî bipirse.',
        next: 'Hevdîtina bê: {when}, {place}',
        none: 'Hevdîtina bê dê li rûpela çalakiyan were nivîsandin.',
        cta: 'Binêre ka meriv çawa tê',
        write: 'An berê ji me re binivîse'
      },
      what: {
        label: 'çi ye',
        title: 'Cihek ji bo hînbûnê bi çêkirina tiştan',
        body: 'Happy Hacking Space civakeke mirovan e li {city} ku hez dikin tiştan ji hev vekin, yên nû çêbikin û hînî hev bikin. {identity}',
        hacking: 'Li vir, hackkirin tê wateya meraqê: fêrbûna ka tiştek çawa dixebite û çêkirina tiştekî ji xwe. Têkiliya wê bi ketina nav sîstemên kesên din re tune.'
      },
      do: {
        label: 'çi dikin',
        title: 'Ciwan li vir çi dikin',
        items: {
          weekly: 'Tên hevdîtina heftane, mirovan nas dikin û li ser her tiştê ku meraq dikin dixebitin.',
          workshops: 'Di kargehên pratîk de hîn dibin: Git, elektronîk, çapkirina 3D, bernamenûsî û hwd.',
          projects: 'Bi kesên din re projeyan çêdikin û wan wekî çavkaniya vekirî belav dikin.',
          teach: 'Tiştên ku hîn bûne hînî kesên din dikin. Ravekirina tiştekî riya herî baş a fêmkirina wê ye.',
          clubs: 'Tevlî klûbeke pirtûk, lîstik, werziş, îngilîzî an bernamenûsiya pêşbaziyê dibin.'
        }
      },
      facts: {
        cost: {
          label: 'biha',
          value: 'Tevlîbûn belaş e',
          body: 'Tevlîbûn û piraniya çalakiyan belaş in. Dibe ku hin kargehên taybet ji te bixwazin ku lêçûna materyalan bidî. Em bexşînên diravî qebûl nakin.'
        },
        where: {
          label: 'li ku',
          value: 'Li cihên giştî',
          body: 'Hevdîtin li qehwexaneyên giştî û li cihê me yê li {city} çêdibin. Hin çalakî li ser înternetê ne. Her <events>rûpela çalakiyê</events> cih û dema rast dide.'
        },
        who: {
          label: 'kî',
          value: 'Her kesê meraqdar',
          body: 'Tecrûbe ne lazim e. Ji bo ciwanan Beşa Lîseyê heye, û ji bo xwendekaran <clubs>klûbên zanîngehê</clubs>.'
        }
      },
      people: {
        label: 'kî birêve dibe',
        title: 'Dilxwaz, ne karmend',
        body: 'HHS ji aliyê dilxwazên civakê ve tê birêvebirin. Tu dikarî li <team>rûpela tîmê</team> bibînî ka ew kî ne, û li çalakiyekê bi her yekî ji wan re biaxivî.'
      },
      safety: {
        label: 'parastin',
        title: 'Bingeh',
        rules: 'Her kes heman qaydeyan dişopîne:',
        conduct: '<conduct>Rêziknameya tevgerê</conduct> li her çalakiyê û di cihên me yên li ser înternetê de derbasdar e.',
        more: 'Em parastinê li çalakiyan û li ser înternetê çawa birêve dibin, û meriv çawa pirsgirêkekê ragihîne: <safety>Parastin</safety>.'
      },
      contact: {
        title: 'Bi me re biaxive',
        body: 'Ji bo her pirsê ji <a>{email}</a> re binivîse, an bi zarokê xwe re were çalakiyekê û mirovên li wir nas bike.'
      },
      faq: {
        title: 'Pirs',
        items: {
          cost: {
            q: 'Pere dixwaze?',
            a: 'Tevlîbûn û piraniya çalakiyan belaş in. Dibe ku hin kargehên taybet ji te bixwazin ku lêçûna materyalan bidî. Em bexşînên diravî qebûl nakin.'
          },
          experience: {
            q: 'Ma divê zarokê min kodkirinê bizane?',
            a: 'Na. Destpêker bi xêr hatin, û piraniya mirovan bêyî ku tiştekî bizanin dest pê kirin. Meraq bes e.'
          },
          age: {
            q: 'Divê zarokê min çend salî be?',
            a: 'Temenê zarokê xwe ji {email} re binivîse, em ê ji te re bibêjin kîjan çalakî guncav in. Ji bo ciwanan Beşa Lîseyê heye, û xwendekarên zanîngehê klûbên xwe hene.'
          },
          adults: {
            q: 'Di çalakiyê de kî berpirsiyar e?',
            a: 'Her çalakî ji aliyê organîzatorên dilxwaz ên tîmê ve tê birêvebirin. Kengê bixwazî çi bixwazî ji wan bipirse, an berê li rûpela tîmê wan nas bike.'
          },
          come: {
            q: 'Ez jî dikarim bêm?',
            a: 'Erê. Çalakî vekirî ne, û hatin riyeke baş e ku tu cih bi çavên xwe bibînî.'
          },
          where: {
            q: 'Çalakî li ku û kengê çêdibin?',
            a: 'Hevdîtina heftane destpêka herî hêsan e. Rûpela her çalakiyê cih û dema rast dide; hin çalakî li ser înternetê ne.'
          },
          photos: {
            q: 'Li çalakiyan wêne tên kişandin?',
            a: 'Erê, û hin ji wan li ser vê malperê derdikevin. Her kes dikare bixwaze ku neyê kişandin, an wêneyek bê rakirin, bi nivîsandina ji {email} re.'
          },
          other: {
            q: 'Pirsa min li vir tune.',
            a: 'Ji {email} re binivîse. Kesek ji tîmê dê bixwîne û bersiv bide.'
          }
        }
      }
    },
    safety: {
      meta: {
        title: 'Parastin',
        description: 'Happy Hacking Space çawa çalakî û cihên xwe yên li ser înternetê ewle dihêle, û meriv çawa pirsgirêkekê ragihîne.'
      },
      title: 'Parastin',
      lead: 'Divê her kes li HHSê xwe ewle hîs bike, rûbirû û li ser înternetê. Li vir e ka em çi hêvî dikin, û dema tiştek ne rast be çi bikî.',
      report: {
        label: 'pirsgirêkekê ragihîne',
        body: 'Ji <a>{email}</a> re binivîse an li çalakiyê bi organîzatorekî re biaxive. Delîl ne lazim e, û ne lazim e ku tu jê bawer bî.'
      },
      principles: {
        label: 'prensîb',
        title: 'Em çi hêvî dikin',
        rules: 'Heman qayde li her derê derbasdar in:',
        conduct: '<conduct>Rêziknameya tevgerê</conduct> ya me eşkere dike ka çi nayê qebûlkirin. Li her çalakiyê û li her cihê li ser înternetê derbasdar e.'
      },
      events: {
        label: 'li çalakiyan',
        title: 'Rûbirû',
        items: {
          public: 'Hevdîtin li cihên giştî çêdibin: qehwexane û cihê me yê li {city}. Rûpela her çalakiyê cih û dema rast dide.',
          open: 'Çalakî vekirî ne. Dêûbav, heval û yên ku cara pêşîn tên, bi xêr hatin ku werin û bibînin.',
          organizers: 'Heke tiştek xelet xuya dike, yekser ji organîzatorekî re bibêje.',
          leave: 'Tu her tim dikarî dûr bikevî an derkevî. Ne mecbûr e ku kes di rewşeke ku jê hez nake de bimîne.'
        }
      },
      online: {
        label: 'li ser înternetê',
        title: 'Di cihên me yên li ser înternetê de',
        body: 'Civak li ser <whatsapp>WhatsApp</whatsapp> û <discord>Discord</discord> diaxive. Rêziknameya tevgerê li wir jî wekî di odeyê de derbasdar e.',
        items: {
          personal: 'Bi agahiyên kesane hişyar be: navnîşana te, hejmara telefonê an dibistana te. Tenê tiştê ku dixwazî parve bike.',
          dm: 'Heke kesek bi taybetî ji te re binivîse û tu xwe nerehet hîs bikî, tu dikarî bersivê nedî û ji me re bibêjî.',
          report: 'Ragihandina tiştekî li ser înternetê jî heman e: ji me re binivîse, û heke dikarî wêneyekî ekranê jî bişîne.'
        }
      },
      photos: {
        label: 'wêne û nepenî',
        title: 'Wêne',
        body: 'Em li çalakiyan wêneyan dikişînin û hin ji wan li ser vê malperê derdikevin. Heke tu naxwazî tê de bî, ji kesê ku wêneyan dikişîne re bibêje. Ji bo rakirina wêneyekê ji <a>{email}</a> re binivîse. Bêtir di <privacy>polîtîkaya nepeniyê</privacy> de.'
      },
      after: {
        label: 'piştî ragihandinê',
        title: 'Paşê çi dibe',
        items: {
          read: 'Em her ragihandinê dixwînin.',
          decide: 'Kesên ku cih birêve dibin li gorî rêziknameya tevgerê biryar didin ka çi bikin, ji axaftinekê heta xwestina ku kesek derkeve.',
          ask: 'Heke dixwazî bizanî ragihandina te gihîşt kû, ji me bipirse.'
        }
      },
      software: 'Di yek ji projeyên me de qelsiyek dît? Ev tiştekî din e: li <security>polîtîkaya ewlehiyê</security> binêre.',
      contacts: {
        label: 'têkilî',
        email: 'E-name',
        event: 'Li çalakiyê',
        eventBody: 'Her organîzatorek',
        online: 'Li ser înternetê',
        onlineBody: 'Ji organîzatorekî re peyam bişîne, an ji me re e-name bişîne'
      }
    }
  },
  legal: {
    shared: {
      updated: 'Nûkirina dawî {date}',
      contents: 'li ser vê rûpelê',
      note: {
        title: 'zimanê sade',
        body: 'Ev guhertoyeke bi zimanê sade ye. Guhertoyeke ku ji aliyê qanûnî ve girêdayî be dê paşê bê. Pirs? Ji <mail>{email}</mail> re binivîse.'
      }
    },
    privacy: {
      meta: {
        title: 'Nepenî',
        description: 'Malpera Happy Hacking Space bi daneyên te çi dike, û mafên te li gorî qanûna parastina daneyan (KVKK).'
      },
      title: 'Nepenî',
      lead: 'Tu dikarî hemû vê malperê bêyî hesabekê bixwînî, û em kesî naşopînin. Li vir bi rastî tê gotin ka ew çi bi kar tîne.',
      sections: {
        controller: {
          title: 'Em kî ne',
          p1: '{publicName} navê giştî yê {legalName} e, komeleyeke ne-qezencî ya qeydkirî ({registry}). Li gorî Qanûna Parastina Daneyên Kesane (KVKK, Qanûna Hejmar 6698), komele berpirsiyarê daneyan ê vê malperê ye.',
          p2: 'Navnîşan: {address}. E-name: <mail>{email}</mail>.'
        },
        collect: {
          title: 'Em çi berhev dikin û çima',
          p1: 'Xwendina malperê tiştekî ji te naxwaze. Ev hemû tiştên ku ew bi kar tîne ne:',
          list: {
            newsletter: '<b>Bulten.</b> Heke tu tomar bibî, em nav û navnîşana e-nameyê ya ku tu dinivîsî dişînin Loopsê, xizmeta ku bultena me dişîne, bi nîşana tomarkirina ji malperê. Em wan tenê ji bo şandina bultenê ji te re bi kar tînin. Ji bo navnîşanên Gmailê em pêşî xal û etîketên "+" radikin, da ku qutiyeke e-nameyê nikaribe gelek caran tomar bibe. Bingeha vê razîbûna te ye, ku tu dikarî her dem paşve bikişînî.',
            spam: '<b>Parastina ji spamê.</b> Dema ku forma tomarkirinê tê şandin, servera me navnîşana IPya te nêzî deh deqîqeyan di bîrê de digire, da ku di wê demê de ji yek navnîşanê zêdetirî sê tomarkirinan nehêle. Ew qet li ser dîskê nayê nivîsandin û nayê parvekirin. Di formê de qadeke veşartî jî heye û ew nîşe dike ka form çiqas vekirî ma, da ku botan bigire; ti yek ji wan nayê tomarkirin.',
            logs: '<b>Tomarên daxwazan.</b> Her rûpela ku tu vedikî di ser pêşkêşkarê me yê hostingê re derbas dibe, ku serverên wî hûrguliyên teknîkî tomar dikin, wekî navnîşana IPya te, navnîşana ku hat xwestin, dem û gerokê te. Ew ji bo xebitandin û parastina malperê tên bikaranîn. Lêgerînên ku tu li ser malperê dinivîsî wekî her daxwazeke din diçin servera me; em wan tomar nakin.',
            language: '<b>Ziman.</b> Geroka te ji her malperê re dibêje ka tu kîjan zimanan tercîh dikî. Di serdana te ya pêşîn de em vê bi kar tînin da ku malperê bi zimanê te nîşan bidin, û em wê tomar nakin.',
            email: '<b>Peyam.</b> Heke tu ji me re binivîsî, tiştê ku tu dişînî digihîje me û em wê ji bo bersivdana te bi kar tînin.',
            people: '<b>Mirov li ser malperê.</b> Rûpela tîmê nav û wêneyên endamên tîmê nîşan dide, rûpelên çalakiyan dikarin wêneyên ji çalakiyên me nîşan bidin, û herikîna çalakiyan navên bikarhêner ên giştî yên GitHubê yên kesên ku beşdarî projeyên me dibin nîşan dide. Heke tu li derekê xuya dikî û dixwazî bê guhertin an rakirin, ji me re binivîse.'
          }
        },
        storage: {
          title: 'Cookie û depoya gerokê',
          p1: 'Malper cookieyek û hêmaneke depoya gerokê datîne. Her du jî tenê ji bo ku malper bixebite hene, û ti yek ji wan te naşopîne.',
          list: {
            lang: '<code>hhs-lang</code> (cookie): tenê dema ku tu di hilbijêra ziman de zimanekî hilbijêrî tê danîn, da ku malper hilbijartina te bi bîr bîne. Koda zimanekî tê de ye û piştî salekê dema wê diqede.',
            ctf: '<code>hhs-ctf</code> (depoya herêmî): heke tu lîstika veşartî ya capture-the-flag bilîzî, ew bi bîr tîne ka te kîjan ala dîtin. Ew qet ji geroka te dernakeve.'
          }
        },
        never: {
          title: 'Em çi nakin',
          list: {
            tracking: 'Ne analîtîk, ne pîkselên şopandinê, ne jî skrîptên reklamê.',
            ads: 'Ne reklam, ne jî firotin an bi kirê dayîna daneyên te ji kesî re.',
            profiling: 'Ne profîlkirin, ne jî biryarên otomatîk li ser te.',
            fonts: 'Ne xizmetên derveyî yên tîp an skrîptan: tîp ji vê malperê tên.'
          }
        },
        thirdParties: {
          title: 'Aliyên sêyem',
          p1: 'Çend taybetmendî xizmetên din jî tev li xwe dikin. Her gava ku geroka te tiştekî ji xizmeteke din bar dike, ew xizmet navnîşana IPya te û hûrguliyên gerokê dibîne û li gorî polîtîkaya xwe ya nepeniyê bi kar tîne.',
          list: {
            loops: '<b>Loops</b> aboneyên bultenê tomar dike û bultenê dişîne. Ew li derveyî welêt e, loma tomarbûn nav û navnîşana e-nameyê ya te vediguhêze derveyî welêt.',
            hosting: '<b>Pêşkêşkarê me yê hostingê</b> malperê pêşkêş dike û tomarên daxwazan ên li jor hatine ravekirin diparêze.',
            youtube: '<b>YouTube.</b> Tomarên li ser rûpela zindî û rûpelên çalakiyan lîstikvanê, di moda nepeniya pêşxistî ya YouTubeê de (youtube-nocookie.com), tenê piştî ku tu lê bixî bar dikin. Heta wê demê, wêneyên biçûk di ser servera me re tên û geroka te bi YouTubeê re têkilî danayne.',
            kick: '<b>Kick.</b> Lîstikvana weşana zindî tenê piştî ku tu lê bixî bar dibe.',
            github: '<b>GitHub.</b> Her tiştê ku em ji GitHubê nîşan didin, wêneyên profîlê jî tê de, ji aliyê servera me ve tê anîn, loma dema ku tu malperê dixwînî geroka te bi GitHubê re têkilî danayne.',
            links: '<b>Girêdanên</b> ber bi malperên din, wekî GitHub, WhatsApp an torên civakî, te tenê dema ku tu li wan bitikînî bi wan ve girê didin.'
          }
        },
        retention: {
          title: 'Em çiqas dihêlin',
          list: {
            newsletter: '<b>Bulten:</b> heta ku tu abonetiyê betal bikî, bi girêdana di her bultenê de an bi nivîsandina ji me re. Paşê em te ji lîsteyê radikin.',
            spam: '<b>Navnîşana IPyê ji bo parastina ji spamê:</b> nêzî deh deqîqeyan, tenê di bîrê de.',
            logs: '<b>Tomarên daxwazan:</b> heta ku pêşkêşkarê me yê hostingê wan dihêle.',
            storage: '<b>Cookie û depoya herêmî:</b> di geroka te bi xwe de, heta ku dema wan biqede an tu wan paqij bikî.'
          }
        },
        rights: {
          title: 'Mafên te',
          p1: 'Xala 11an a KVKKê van mafan dide te:',
          list: {
            learn: 'fêrbûn ka em daneyên kesane yên derbarê te de pêvajo dikin an na;',
            info: 'heke em dikin, xwestina agahiyan li ser wan;',
            purpose: 'fêrbûn ka em çima wan pêvajo dikin û ma ew li gorî wê armancê tên bikaranîn;',
            recipients: 'zanîna aliyên sêyem, li hundirê welêt an li derveyî welêt, ku ew ji wan re tên veguhestin;',
            correct: 'heke kêm an xelet bin, rastkirina wan;',
            erase: 'li gorî şertên Xala 7an, jêbirin an tunekirina wan;',
            notify: 'gihandina van rastkirin û jêbirinan ji aliyên sêyem ên ku ew wergirtine re;',
            object: 'îtirazkirina li encameke li dijî te ku tenê ji analîza otomatîk derketiye;',
            compensation: 'heke ji ber pêvajoya neqanûnî zirarê bibînî, xwestina tezmînatê.'
          },
          p2: 'Ji bo bikaranîna her yek ji van mafan, ji <mail>{email}</mail> re binivîse an nameyekê bişîne navnîşana li jor. Bibêje tu kî yî û çi dixwazî. KVKK ji me dixwaze ku em di nav 30 rojan de, û wekî qayde bêpere, bersiv bidin.',
          p3: 'Heke tu ji bersiva me ne razî bî, tu dikarî gilîyê xwe ji Desteya Parastina Daneyên Kesane (Kişisel Verileri Koruma Kurulu) re bikî.'
        },
        children: {
          title: 'Zarok',
          p1: 'Çalakiyên me ji ciwanan û mezinan re vekirî ne. Malper bi xwe ji kesî tiştekî berhev nake, ciwan be an ne, heta ku tomarî bultenê nebe. Heke tu dêûbav an serperişt î û bawer dikî ku zarokê te bêyî razîbûna te tomar bûye, ji me re binivîse û em ê navnîşanê rakin.'
        },
        changes: {
          title: 'Guhertin',
          p1: 'Dema ku malper awayê bikaranîna daneyan biguherîne, em vê rûpelê û dîroka li jor nû dikin.'
        }
      }
    },
    terms: {
      meta: {
        title: 'Merc',
        description: 'Mercên bikaranîna malpera Happy Hacking Space: naverok, lîsans, çalakî, firoşgeh û berpirsiyarî.'
      },
      title: 'Merc',
      lead: 'Qaydeyên bikaranîna vê malperê, kurt û bi gotinên sade.',
      sections: {
        operator: {
          title: 'Kî malperê birêve dibe',
          p1: 'Ev malper ji aliyê {legalName} ve tê birêvebirin, komeleyeke ne-qezencî ya qeydkirî ({registry}), ku bi navê {publicName} tê nasîn.',
          p2: 'Navnîşan: {address}. E-name: <mail>{email}</mail>.'
        },
        use: {
          title: 'Bikaranîna malperê',
          p1: 'Bikaranîna malperê belaş e û hesab ne lazim e. Xwendina wê, parvekirina girêdanên wê û bikaranîna feed, salname û xalên wê yên ku makîne dikarin bixwînin, hemû bi xêr hatin.',
          p2: 'Ji kerema xwe êrîşî malperê neke, barê wê giran neke, û wê ji bo binpêkirina qanûnê bi kar neyne. Heke pirsgirêkeke ewlehiyê bibînî, bi rêya <security>polîtîkaya ewlehiyê</security> ya me ragihîne.'
        },
        content: {
          title: 'Naverok û lîsans',
          list: {
            projects: '<b>Proje</b> çavkaniya vekirî ne, her yek di bin lîsansa di depoya xwe de.',
            site: '<b>Nivîs û wêneyên malperê</b> aîdî {publicName} ne, heke berevajî wê nehatibe gotin.',
            brand: '<b>Nav û logoyên me:</b> <brand>rûpela marqeyê</brand> wan û awayê bikaranîna wan dide.'
          }
        },
        events: {
          title: 'Çalakî û rêziknameya tevgerê',
          p1: 'Beşdarbûna çalakiyên me, li ser înternetê an rûbirû, tê wateya şopandina <conduct>rêziknameya tevgerê</conduct> ya me. Ew her wiha rave dike ka meriv çawa pirsgirêkekê ragihîne.'
        },
        shop: {
          title: 'Firoşgeh',
          p1: 'Firoşgehek tê amadekirin. Dema ku pere dayîn vebe, mercên firotinê dê berî ku tiştek bê kirîn li wir bên weşandin.'
        },
        warranty: {
          title: 'Garantî tune',
          p1: 'Em çi ji destê me tê dikin da ku malper rast û xebitî bimîne, lê em wê wekî xwe pêşkêş dikin. Demên çalakiyan, rewşa derî, daneyên zindî û agahiyên din dikarin xelet an kevn bin. Nermalava me bi mercên garantiyê yên lîsansa xwe tê.'
        },
        liability: {
          title: 'Berpirsiyarî',
          p1: 'Bi qasî ku qanûn destûrê dide, {publicName} ji zirarên ku ji bikaranîna malperê an pêbaweriya bi wê derdikevin ne berpirsiyar e. Ev ti berpirsiyariyeke ku qanûn destûrê nade bê sînordarkirin sînordar nake.'
        },
        law: {
          title: 'Qanûna derbasdar',
          p1: 'Ev merc girêdayî qanûnên Komara Tirkiyeyê ne.'
        },
        changes: {
          title: 'Guhertin',
          p1: 'Dibe ku em van mercan nû bikin. Dema ku em wisa bikin, em vê rûpelê û dîroka li jor diguherînin.'
        },
        contact: {
          title: 'Têkilî',
          p1: 'Pirsên te li ser van mercan hene? Ji <mail>{email}</mail> re binivîse.'
        }
      }
    }
  },
  give: {
    meta: {
      title: 'Xêrxwazî',
      description: 'Ji bo şirket, weqf û saziyan: meriv çawa bi ode, hardware, çalakî û mirovan piştgiriya Happy Hacking Space dike.'
    },
    title: 'Xêrxwazî',
    lead: 'Ji bo şirket, weqf û saziyên ku dixwazin li {city} bêtir mirov bi kompîturan tiştan çêbikin.',
    noMoney: {
      label: 'berî her tiştî',
      title: 'Em bexşînên diravî qebûl nakin.',
      body: 'Ne bi havaleyê, ne bi kartê, ne jî bi pereyê nexd. Li şûna wê em alîkariya bi tiştan dixwazin: odeyek, laptopek, fatûreyeke xwarinê ku tu rasterast didî, êvarekê ji dema endezyarên te. Ev hesaban sade dihêle û her piştgiriyê eşkere dike.'
    },
    ledger: {
      title: 'Çi ji me re hat dayîn, û me çi xerc kir',
      lead: 'Her diyarî û her lîreya ku komele xerc dike, ji heman lîsteya ku em ji bo xwe digirin. Her ku em tiştekî lê zêde dikin, nû dibe.',
      stats: {
        given: 'hat dayîn, bi tişt û bi pere',
        spent: 'komeleyê xerc kir',
        items: 'tişt îro li cih in',
        people: 'kes û şirketan piştgirî dan'
      },
      needed: {
        title: 'Hê jî pêwîst in',
        lead: 'Tiştên ku niha li cih kêm in. Heke tu dikarî yekê bidî, ji me re binivîse, em ê ji te re bibêjin ku tu wê bînî ku derê.',
        offer: 'Ez dikarim vê bidim',
        subject: 'Ez dikarim bidim: {item}'
      },
      filters: { all: 'Hemû', given: 'Diyarî', spent: 'Xerc' },
      cols: { date: 'Dîrok', item: 'Çi', category: 'Ji bo', from: 'Ji kê', value: 'Nirx' },
      us: 'Komele',
      noValue: 'nirx nehatiye diyarkirin',
      more: 'Hemû {count} nîşan bide',
      note: 'Nirx texmînên bi lîreya Tirk in. Navên piştgiran wekî ku wan xwestiye hatine nivîsîn.',
      categories: {
        utilities: 'Fatûre û cih',
        furniture: 'Mobîlya',
        electronics: 'Elektronîk û amûr',
        education: 'Pirtûk û hînbûn',
        food: 'Xwarin û vexwarin',
        support: 'Piştgiriya giştî',
        cleaning: 'Paqijî û pêdivî',
        media: 'Amûrên medyayê',
        programs: 'Pêşbazî û bername',
        games: 'Lîstik',
        other: 'Yên din'
      }
    },
    impact: {
      title: 'Çi jixwe heye',
      lead: 'Ji arşîva çalakiyan û rêxistina giştî ya GitHubê hatine hejmartin, ne bi destan hatine nivîsandin.',
      since: 'ji {date} ve',
      events: {
        label: 'çalakî',
        body: 'Hevdîtin, kargeh, hackathon û AMAyên ku hatin lidarxistin, her yek di arşîva giştî de.'
      },
      merges: {
        label: 'pull requestên merge bûyî',
        body: 'Guhertinên mirovan, bot ne tê de, ku di koda me ya çavkaniya vekirî de hatine qebûlkirin.'
      },
      repos: {
        label: 'depoyên giştî',
        body: 'Her tiştê ku civak çêdike giştî ye.'
      },
      projects: {
        label: 'amûr',
        body: 'Amûrên çavkaniya vekirî yên bijartî ku civak çêdike û diparêze.'
      },
      contributors: {
        label: 'beşdar',
        body: 'Kesên ku di depoyeke giştî de herî kêm commiteke wan heye.'
      },
      volunteers: {
        label: 'dilxwaz',
        body: 'Kesên ku îro cih birêve dibin. Ti yek ji wan mûçe nagire.'
      },
      clubs: {
        label: 'klûbên zanîngehê',
        body: 'Li zanîngehên Dîcle û Şirnexê, û beşeke lîseyê jî.'
      }
    },
    ask: {
      title: 'Em çi dixwazin',
      lead: 'Her yek ji van rasterast dibe tiştekî ku mirovên li vir dikarin bi kar bînin. Ji me re bibêje tu dikarî çi pêşkêş bikî, em ê bibêjin li ku bi kêr tê.',
      items: {
        host: {
          title: 'Mêvandarî',
          body: 'Odeyek, salonek an laboratuvarek ji bo êvarekê an dawiya hefteyê. Cih biryar dide ka çalakiyek çêdibe yan na.'
        },
        hardware: {
          title: 'Hardware',
          body: 'Laptop ji bo kesên ku tune ne, kartên pêşvebirinê, printer, parçe. Deyn be an diyarî, ew tê bikaranîn.'
        },
        events: {
          title: 'Sponsoriya çalakiyekê bike',
          body: 'Xwarin, çay, xelat an lêçûnên cih ji bo hackathon an kargehekê, ku tu rasterast didî dabînkerê.'
        },
        people: {
          title: 'Axaftvan û mentor',
          body: 'Endezyarek ku axaftinekê bide, kargehekê li dar bixe an li hackathonekê projeyan binirxîne.'
        },
        partner: {
          title: 'Hevkarî û alîkariyên bi tiştan',
          body: 'Bernameyên saziyan, krediyên cloudê, lîsans, an peymaneke domdar bi zanîngeh an şirketekê re.'
        }
      }
    },
    where: {
      title: 'Diçe ku',
      body: 'Ji bo çalakiyên ku ji her kesê ku tê re vekirî ne, û ji bo hardwareyê ku digihîje kesên ku wekî din wê tune bûya. Em nabêjin lêçûna çalakiyekê çiqas e: ew pir diguhere û hejmareke dilsoz nade. Bipirse, em ê bibêjin çalakiyeke diyar çi hewce dike.'
    },
    thanks: {
      title: 'Em çawa spas dikin',
      body: 'Heke tu bixwazî, navê te li ser rûpela çalakiya ku te mumkin kir tê nivîsandin. Soza me ev e, û em wê digirin.'
    },
    transparency: {
      title: 'Tu bi kê re dixebitî',
      body: '{identity} Navnîşana qeydkirî û hûrgulî li ser <a>rûpela fermî</a> ne.',
      open: 'Koda me, arşîva çalakiyên me û kesên ku cih birêve dibin, hemû giştî ne.'
    },
    contact: {
      title: 'Bi e-nameyekê dest pê bike',
      body: 'Binivîse ka çi di hişê te de ye. Kesek ji tîmê bersiv dide.',
      individuals: 'Wekî kesekî piştgirî didî? <a>Li vir e çawa</a>.'
    },
    supportLink: 'Tu nûnerê şirketek an saziyekê yî? <a>Rûpela me ya xêrxwaziyê bixwîne</a>.'
  },
  shop: {
    meta: {
      title: 'Firoşgeh',
      description: 'Stîkerên Happy Hacking Space. Pere dayîn hîn venebûye: li hevdîtinekê li {city} wan bistîne an ji me re binivîse.'
    },
    title: 'Firoşgeh',
    lead: 'Stîker ji {city}, ji bo laptopa te. Niha selikê dagire; pere dayîn paşê vedibe.',
    status: {
      closed: 'pere dayîn: hîn venebûye',
      open: 'pere dayîn: vekirî ye'
    },
    products: {
      pixelated: 'Pîksel, bi awayê ku em hez dikin.',
      believeIt: 'Ji bo şeva berî demoyê.',
      frenz: 'Ji bo kesên ku tu bi wan re hack dikî.',
      fanta: 'Qutiyeke nas, bi rengên me.',
      minecraft: 'Blokî, wekî avahiyên herî baş.',
      pack: 'Hemû pênc stîker di pakêtekê de.'
    },
    meanwhile: {
      label: 'heta ku pere dayîn vebe',
      title: 'Niha wan bistîne',
      meetup: {
        title: 'Li hevdîtinekê',
        body: 'Li her hevdîtinê stîker li ser maseyê ne. Were û çendan bibe.',
        link: 'Çalakiyên bê'
      },
      mail: {
        title: 'Bi e-nameyê',
        body: 'Ji <mail>{email}</mail> re binivîse ka tu çi dixwazî û li ku yî. Em ê ji te re bibêjin tu çawa dikarî bistînî.'
      }
    },
    legal: {
      label: 'berî ku kirîn vebe',
      title: 'Pêşî kaxez',
      body: 'Berî ku kes bikaribe pere bide, em ê li vir peymana firotina ji dûr ve, forma agahdariya pêşîn û polîtîkaya vegerandinê ya ku qanûn dixwaze biweşînin. Heta wê demê ti pere nayê girtin.',
      seller: 'Firoşkar',
      registry: 'Qeyd',
      address: 'Navnîşan',
      email: 'E-name'
    }
  }
}

export default dict
