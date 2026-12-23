import type { PartialDict } from '../server'

const dict: PartialDict = {
  client: {
    nav: {
      events: 'Aktîvîteyî',
      hackathons: 'Hackathonî',
      workshops: 'Atolyeyî',
      amas: 'AMAyî',
      live: 'Zindî',
      visit: 'Ziyaret',
      projects: 'Projeyî',
      blog: 'Blog',
      philosophy: 'Felsefe',
      culture: 'Kultur',
      stickers: 'Etîketî',
      team: 'Merdimî',
      rules: 'Qaîdeyî',
      conduct: 'Kodê exlaqî',
      support: 'Destek',
      contact: 'Têkilî',
      about: 'Heqê ma de',
      aboutLegal: 'Heqê ma de û hiqûq',
      brand: 'Marka',
      security: 'Ewlehî',
      join: 'Beşdar be',
      home: 'Happy Hacking Space, pela verêne',
      openMenu: 'Menuye ake',
      closeMenu: 'Menuye pade',
      openTerminal: '$ termînalî ake',
      language: 'Ziwan',
      groups: { happen: 'çi beno', make: 'virazê', belong: 'ma', org: 'rêxistin' },
      shop: 'Dikan',
      clubs: 'Klubî',
      parents: 'Seba maye û pîyan',
      safety: 'Emnîyet',
      philanthropy: 'Xêrxwazîye',
      privacy: 'Nimitîye',
      terms: 'Şertî'
    },
    terminal: {
      label: 'Termînal',
      close: 'seba girewtişî esc',
      welcome: 'Happy Hacking Space, {city}. `help` binuse.',
      help: {
        snow: 'temaya zimistanî akere yan racne',
        theme: 'tema bivurne: main, winter, spring, summer, autumn ya zî auto',
        next: 'na hefte çi esto',
        tools: 'hacetê ke ma virazenê, yewî rê `man <tool>`',
        rules: 'qaîdeyî, yan zî poster n ake',
        log: 'merdimî GitHub de çi kenê, zindî',
        ls: 'her pele; şiyayîş rê `open <page>`',
        grep: 'aktîvîte, nuşte, proje û merdiman de bigêre',
        issues: 'karê akerdeyî ke her kes eşkeno bigîro',
        join: 'dekewe',
        stats: 'hûmarî, zindî',
        fortune: 'yew rêze, merdimanê verênan ra',
        glider: 'nîşanê hackeran',
        jazari: 'tîya de kamî verê makîneyî program kerdî',
        ctf: 'na keyepel de şeş alayî nimite yê',
        mcp: 'ajanê xo yê AIyî na keyepel rê girê de',
        finger: 'velgê yew merdimî dara berûye de roşn ke',
        fox: 'lûya ber keyberî bivîne'
      },
      log: { empty: 'Hema yew aktîvîte bar nêbîya. Hendêk dima reyna bicerebne.' },
      rules: { missing: 'Qaîdeya {n} çin a. Qaîdeyî {first} ra heta {last} yê.' },
      man: {
        missing: '{name} rê pela manualî çin a. `tools` bicerebne.',
        ask: 'Kamcîn pela manualî wazena? `man vt` bicerebne.',
        name: 'NAME',
        about: 'DERHEQ',
        install: 'BARKERDIŞ',
        source: 'ÇIME',
        meaning: ', bi kurdkî "{meaning}"'
      },
      join: { opening: '{url} akerdêno' },
      open: { missing: 'Pela winasîne çin a: {page}. {pages} bicerebne.', none: '(çin a)' },
      date: {
        base60: '{h};{m};{s} bingeyê 60î de, sey ke Babîl de nuştêne. Herre de bivîne:'
      },
      grep: {
        usage: 'Şuxulnayîş: grep <words>, mîsal `grep git workshop`.',
        none: 'Çîyêk "{query}" rê nêgîno.',
        down: 'Cigêrayîş nika nêxebitîyeno.'
      },
      issues: {
        total: '{total} issueyê akerdeyî ke kesî nêgirewtê. Ê ke newe ameyoxan rê hol ê, verê:',
        howTo: 'Binuse ke ti ser o xebitîyena, dima pull request ake. Qaîdeya #2 na ya.',
        down: 'GitHub nika cewab nêdano.'
      },
      mcp: { intro: 'Ajanê xo na keyepel rê girê de:', then: 'Dima ey ra bipers ke na hefte çi esto.' },
      ctf: {
        intro: 'Na keyepel de şeş alayî nimite yê. Format: HHS{...}. {total} ra {found} dîyayî.',
        hints: {
          '1': 'Wendekarî hacetanê xo akerde verdanê. Ti zî winî bike.',
          '2': 'Robotan rê vajîyeno ke koti nêşêrê. Ê çîyê ke înan rê vajîyeno biwane.',
          '3': 'Cayî ra bipers ke akerde yo yan nê, dima vîyarê bedenî ra ewnîye.'
        },
        submit: 'Yewe bi `submit HHS{...}` bişirawe. Her şeşê înan to dî? Kombîyayîşêk de bimusne.'
      },
      submit: {
        usage: 'Şuxulnayîş: submit HHS{...}',
        https: 'Alayî tena HTTPS ser o kontrol benê.',
        wrong: 'Ala nîya. Hackîng ra dewam bike.',
        all: 'Raşt o. Her {total} hemîne. Bê kombîyayîşêk de ma rê bimusne: to yew etîket heq kerd.',
        some: 'Raşt o. {total} ra {found} dîyayî.'
      },
      finger: { usage: 'şuxulnayîş: finger <github login>', lighting: 'Velgê {login}î dara berûye de roşn benê.' },
      whoami: 'meyman. Seba vurnayîşê ey `join` bixebitne.',
      stats: {
        events: '2022 ra nat {n} aktîvîteyî',
        merges: 'merdiman {n} pull requestî merge kerdî',
        tools: '{n} hacetê çimeyê akerdeyî',
        stars: 'depoyanê ma de {n} estareyî, zindî'
      },
      fortunes: {
        torvalds: { quote: 'Qiseykerdiş erzan o. Kodî mi rê bimusne.', by: 'Linus Torvalds, 2000' },
        raymond: { quote: 'Rew biweşane. Zaf rey biweşane.', by: 'Eric S. Raymond, The Cathedral and the Bazaar' },
        linusLaw: { quote: 'Eke çimî bes bê, her xeta asan aseno.', by: 'Qanûnê Linusî, sey ke Eric S. Raymondî name kerdo' },
        kay: { quote: 'Raya tewr hole ya texmînkerdişê ameyoxî, îcadkerdişê ey o.', by: 'Alan Kay' },
        dijkstra: { quote: 'Sadebîyayîş şertê bawerbîyayîşî yo.', by: 'Edsger W. Dijkstra' },
        knuth: { quote: 'Optîmîzasyono rewîn koka her xirabîye yo.', by: 'Donald Knuth' },
        babylon: { quote: 'Procedur no yo.', by: 'lewheyê herrinê Babîlî algorîtmayanê xo winî qedênenê, ~1800 v.Z.' },
        mentor: { quote: 'Sucê mi meraq o.', by: 'The Mentor, Phrack #7, 1986' },
        blinkenlights: { quote: 'Zo relaxen und watschen der blinkenlichten.', by: 'tabelaya odaya komputeran, serranê 1960an ê verênan' },
        stallman: { quote: 'Hackîngê to weş bo.', by: 'Richard Stallman, seba xatirwaştişê ke ey vet' }
      },
      glider: {
        about: 'Glider, Game of Lifeê Conwayî ra. 2003 de sey nîşanê hackeran pêşnîyaz bi.',
        moves: 'Her çar neslan de yew hucre verîn şono. Seba viraştişê yewê xo, pela verêne de tor ser o bixeyşne.',
        link: '/culture#emblem: hîkaye, û yew tor ke pê kay bikerê'
      },
      jazari: {
        line1: 'Îsmaîl el-Cezerî Amed de serayê Artuqiyan rê xizmet kerd. Kitabê ey,',
        line2: 'Kitabê Zanayîşê Makîneyanê Hunerînan, 1206 de Amed de qedîya.',
        line3: 'Vano ke 50 makîneyî senî virazîyenê. Yew otomato muzîkî, her rîtmo ke',
        line4: 'ti bi mixan dahol ser o eyar kerdêne cinitêne: belkî makîneya programbîyaye ya verêne.',
        line5: 'Çimeyo akerde, 820 serrî verê, na sûke de.'
      },
      door: {
        unknown: 'Nika kilîtê berî ra îşaret çin o.',
        stale: 'Kilîtî tewr peyên {state} vat. Dima ra çîyêko newe çin o.',
        staleOn: 'Kilîtî tewr peyên {date} de {state} vat. Dima ra çîyêko newe çin o.',
        open: 'Kilîtê berî akerde yo: yew kes cayî de yo. Bê.',
        closed: 'Ber kilît o. Nika kes cayî de çin o.'
      },
      fox: 'Lûye ber keyberê sûka kehane de ciwîyena, binê her pele de.',
      sudo: 'Qaîdeya #2 vana bike. Labelê winî nê.',
      notFound: '{cmd}: ferman nêdîya. `help` binuse.'
    },
    oak: {
      flatAria: 'Dara berûye ke {weeks} hefteyanê HHSî ra bîya pîle: her proje rê yew çiqle, her pull requestê merge bîyayî rê yew velg.',
      now: 'nika',
      replay: 'hefteyan reyna bimusne',
      arrowKeys: 'tuşê tîran xebitîyenê',
      weekAria: 'Dara berûye, hefteya {week} de senî bîye',
      nowAria: 'Nika',
      noEvent: 'Ê hefte de aktîvîte çin bî.',
      merged: '{n} merge bîyî.',
      findLeaves: 'velganê xo bivîne',
      placeholder: 'nameyê to yê GitHubî',
      count: {
        leaves: { one: '1 velg', other: '{n} velgî' },
        people: { one: '1 merdim', other: '{n} merdimî' },
        pullRequests: { one: '1 pull request', other: '{n} pull requestî' },
        projects: { one: '1 proje', other: '{n} projeyî' }
      },
      repoLeaves: '<repo/>: {since} ra nat {people} ra {leaves}. Çiqla ey roşn a.',
      repoEmpty: 'Hema çîyêk {repo} de merge nêbîyo.',
      mine: '<login/>, {since} ra nat {repos} ser o {leaves} kerdî pîl. Ê roşn ê.',
      moreRepos: '{repos} û {n} bînî',
      mineEmpty: 'Hema {login} ra velg çin o. Velgê to ê hefte zîl dano ke pull requestê to yo verên merge beno. <a>Yew çî bigîre</a>',
      sprouted: 'newe zîl da: {who}, {repo}: {what}',
      hover: {
        weekOf: 'Hefteya {week}',
        merge: '{who} yew pull request {repo} de merge kerd.',
        mergeFoot: 'yew velg, yew merge. seba akerdişê projeyî bitiqne',
        repo: '{since} ra nat {people} {pullRequests} merge kerdî.',
        repoFoot: 'her proje rê yew çiqle. seba akerdişî bitiqne',
        year: 'Na serre {projects} merge yê xo yê verênî girewt. Her yew na çiqla pîle ra yew çiqle ya.',
        yearFoot: 'her serre rê yew çiqla pîle',
        series: '{since} ra nat {count} kombîyayîşî. Kok dima her yewî tayê beno pîl.',
        seriesFoot: 'her rêza kombîyayîşan rê yew kok. seba aktîvîteyan bitiqne',
        acorn: 'yew berû: {kind}. seba akerdişî bitiqne',
        acornKinds: { workshop: 'atolye', hackathon: 'hackathon', event: 'qiseykerdiş yan aktîvîteyo yewreyîn' },
        wood: 'Na dare hefteya {week} de bîye pîle',
        woodEmpty: 'Gewde her hefte qalind beno, aktîvîte bibo yan nêbo.',
        woodFoot: 'aktîvîteya verêne ra nat {n} hefteyî'
      }
    },
    fox: {
      says: {
        open: 'Ber akerde yo. Nika yew kes cayî de yo.',
        locked: 'Ber kilît o, coka ez rakewena. Bê kombîyayîşo bîn.',
        unknown: 'Kilîtî nêweyre ra xeber nêdayo, coka ez nêzana ke kes cayî de yo yan nê.',
        next: 'Ameyox: {title}, {when}.',
        merged: '{who} {repo} de merge kerd.',
        mergedDetail: '{who} {repo} de merge kerd: {detail}.',
        activity: '{who}, {repo}: {what}.',
        activityDetail: '{who}, {repo}: {what} ({detail}).',
        moon: 'Ewro şan sûran ser o: {moon}, %{lit} roşn a.'
      },
      scene: {
        aria: '{city} şan de: sûr û keyberê bazaltî, Pirdo Desçim ke Dicle ser o yo, û aşma ewro şanî, {moon}.',
        ariaOpen: '{city} şan de: sûr û keyberê bazaltî, Pirdo Desçim ke Dicle ser o yo, û aşma ewro şanî, {moon}. Keyber roşn o, çike berê cayî akerde yo.',
        wake: 'Lûye hişyar ke',
        ask: 'Lûye ra bipers ke çi beno',
        caption: '{city} ewro şan, {moon}'
      },
      moon: {
        newMoon: 'aşma newe',
        waxingCrescent: 'hîlalo ke beno pîl',
        firstQuarter: 'çarekê verênî',
        waxingGibbous: 'aşma ke bena pake',
        fullMoon: 'aşma çarde',
        waningGibbous: 'aşma ke bena qije',
        lastQuarter: 'çarekê peyênî',
        waningCrescent: 'hîlalo ke beno qij'
      },
      rules: {
        zero: "Dima çinitişî zewî qirş ra girewte ya. Yew lûye yew parçe pak keno û herra akerde de yew şîlan vejîyeno.",
        excellent: 'Yew lûye şona lewê yew newe ameyoxî ke tena nişto, û lewê ey de nişena.',
        doOcracy: 'Yew sûr ra yew kerpîç kewto. Yew lûye yena û bê persayîşê kesî ey ca de nana.',
        owing: 'Yew lûye Game of Life ra yew keştîya asmênî tor ser ra şirawena yew lûya qijkeke, û a wexto ke ameye roşn bena.'
      }
    },
    live: {
      line: '<who/>, <repo/>: <what/>',
      activity: {
        pushed: 'push kerd',
        mergedPr: 'yew pull request merge kerd',
        openedPr: 'yew pull request akerd',
        reviewedPr: 'yew pull request review kerd',
        openedIssue: 'yew issue akerd',
        closedIssue: 'yew issue pade da',
        commented: 'şîrove kerd',
        starred: 'estare da',
        forked: 'fork kerd',
        released: 'versiyono newe weşana',
        created: 'viraşt'
      },
      ago: { s: '{n}s verê', m: '{n}dq verê', h: '{n}st verê', d: '{n}r verê' },
      span: { s: '{n}s', m: '{n}dq', h: '{n}st', d: '{n}r' },
      countdownDays: '{n}r',
      countdown: 'T-{time}',
      spanDays: '{d}r {h}st {m}dq',
      spanHours: '{h}st {m}dq {s}s',
      door: {
        states: { open: 'akerde', closed: 'padaye' },
        openText: 'Nika yew kes cayî de yo.',
        closedText: 'Nika kes cayî de çin o.',
        unknownText: 'Sensorê berî xeber nêdano.',
        staleText: 'Sensorê berî nêweyre ra xeber nêdayo.',
        noSignal: 'ber: îşaret çin o',
        lastSeen: 'ber: tewr peyên {state} bi',
        lastSeenOn: 'ber: {day} de tewr peyên {state} bi',
        state: 'ber {state}',
        stateFor: 'ber {state}, {span}'
      },
      cityTime: '{city} {time}',
      happeningNow: 'nika beno',
      happeningNowTitle: 'nika beno: {title}',
      nextIn: '{title}, <time/> dima',
      feedNote: 'githubî ra zindî, her 30s de newe beno',
      board: {
        cityTime: 'saeta {city}',
        door: 'ber',
        doorLastSeen: 'ber, tewr peyên {day} {state} bi',
        noSignal: 'îşaret çin o',
        nextEvent: 'aktîvîteya ameyoxe',
        stars: 'estareyî, depoyê hemeyî'
      },
      stream: {
        streaming: 'nika weşan beno',
        checking: 'weşan kontrol beno…',
        offAir: 'weşan de nîyo',
        onAir: 'weşan de',
        onAirTitle: 'weşan de: {title}',
        watching: '{n} temaşe kenê',
        started: '{ago} dest pêkerd'
      }
    },
    home: {
      copy: { copy: 'Fermanî kopya bike', copied: 'Kopya bi', copiedStatus: 'Panoya kopyakerdişî de kopya bi' },
      board: { day: 'roje', time: 'saete', event: 'aktîvîte', where: 'koti', status: 'rewş' },
      tool: { kurdishFor: 'Bi kurdkî “{meaning}”' },
      drum: {
        voices: { lowDrum: 'dahola girane', highDrum: 'dahola tenike', harp: 'çeng', flute: 'bilûre' },
        aria: 'Daholêka ke çarxe dana û çar manivelayan berz kena',
        pegs: 'Mixî: çar vengî, şîyes gamî',
        peg: '{voice}, gamê {step}',
        play: 'Daholî çarx de',
        stop: 'Daholî vindarne',
        clear: 'Her mixî bivece',
        soundNote: 'veng tena dima ke ti pêlena yeno'
      }
    },
    life: {
      sandbox: {
        patterns: {
          glider: 'glider',
          gun: 'glider gun',
          rPentomino: 'r-pentomino',
          acorn: 'acorn'
        },
        notes: {
          glider: 'Nîşanê hackeran. Panc hucreyê ke heta ebed şonê.',
          gun: 'Topê Gosperî, 1970: şablono verên ke dîyayo ke heta ebed beno pîl. Her 30 neslan de yew glider erzeno.',
          rPentomino: 'Panc hucreyê ke 1.103 neslan têmîyanî manenê.',
          acorn: 'Hewt hucreyê ke 5.206 neslan de aram benê.'
        },
        status: 'nesl {gen} / {alive} ganî',
        board: 'Torê Game of Lifeî, {alive} hucreyê ganî. Seba vurnayîşî hucreyan bitiqne.',
        run: 'Bixebitne',
        pause: 'Vinde',
        step: 'Gam',
        clear: 'Pak ke',
        draw: 'Seba xeyşnayîşî tor ser o bitiqne yan bance.'
      },
      decay: {
        generation: 'nesl {n}',
        alive: '{n} hucreyî ganî yê',
        reseed: 'reyna toxim bireşne'
      },
      clock: {
        label: 'bingeyê 60î de {h} saetî, {m} deqeyî, {s} saniyeyî',
        caption:
          'Saeta {city} ya nikayine, saetî, deqeyî û saniyeyî, sey ke katibêkê Babîlî hûmarî nuştêne. Sifir yew cayo veng o: nîşanê înan ê cayî dima ameyo.'
      }
    },
    events: {
      search: {
        label: 'Her aktîvîte de bigêre',
        noHits: 'Yew aktîvîte zî “{q}” nêvana.'
      },
      archive: {
        cell: '{titles}, {year} hefteya {week}',
        empty: 'Yew hucreya roşne nîşan bide.',
        months: { jan: 'çel', feb: 'sib', mar: 'ada', apr: 'nîs', may: 'gul', jun: 'hez', jul: 'tem', aug: 'teb', sep: 'êlu', oct: 'tşv', nov: 'tşp', dec: 'kan' }
      }
    },
    misc: {
      snow: {
        started: 'Bira vewre biwaro.',
        stopped: 'Vewre pêro sîte de racîya. `snow` ey peyser ano.'
      },
      theme: 'Tema: {theme}. Seba vurnayîşî `theme main`, `theme winter`, `theme spring`, `theme summer`, `theme autumn` ya zî `theme auto`.',
      newsletter: {
        name: 'Name',
        namePlaceholder: 'Nameyê to',
        email: 'E-poste',
        submit: 'Qeyd be',
        sending: 'Qeyd beno',
        done: 'Ti lîste de yê. Qutîya postayî de yewbînan vînenê.',
        failed: 'Qeydbîyayîş nêbi. Dima reyna bicerebne.',
        unavailable: 'Bulten hema eyar nêbîyo.',
        rateLimited: 'Zaf cerebnayîşî. Çend deqeyan vinde.',
        badEmail: 'Na adresa e-posteyî raşt nêasena.',
        noName: 'Kerem ke nameyê xo binuse.',
        emailPlaceholder: "E-postaya xo binuse",
        note: "Wexto ke biwazî eşkenî vejîyî. Ma adresa to senî gurenenê: {privacy}.",
        privacy: "polîtîkaya nımıtişî"
      },
      video: {
        play: '{title} bixebitne'
      }
    },
    shop: {
      products: {
        pixelated: 'Pixelated',
        believeIt: 'Believe it',
        frenz: 'Frenz',
        fanta: 'Fanta, versiyonê HHSî',
        minecraft: 'Minecraft, versiyonê HHSî',
        pack: 'Paketê etîketan'
      },
      priceSoon: 'fîyat nêzde',
      add: 'Sepete rê îlawe ke',
      addNamed: '{name} sepete rê îlawe ke',
      inCart: 'sepete de: {n}',
      cart: {
        title: 'sepete',
        empty: 'Hema tîya çîyêk çin o. Yew etîket weçîne.',
        count: 'çîyî: {n}',
        more: 'Yew {name} hîna',
        less: 'Yew {name} kêmêr',
        remove: '{name} wedarne',
        max: 'Her yewî ra tewr zaf {n}.',
        total: 'pêro',
        totalLater: 'Wexto ke dayîşê pereyî abo, pêro beli beno.',
        clear: 'Sepete veng ke',
        added: '{name} îlawe bi. Sepete de çîyî: {n}.',
        changed: '{name}: sepete de {n}.',
        removed: '{name} wedarîya.',
        cleared: 'Sepete veng a.'
      },
      checkout: {
        button: 'Herînayîşî temam ke',
        sending: 'Herînayîş temam beno...',
        paymentsClosed: 'Dayîşê pereyî hema nêabîyo. Heta ke abo, <meetup>etîketanê xo yew kombîyayîşî de bigîre</meetup> yan zî <mail>{email}</mail> rê binuse ke sepeteya to de çi esto.',
        notPriced: 'Fîyatê tayê înan hema çin o, coka onlîne nêbenê herînayîş. {email} rê binuse, ma do çareser bikerê.',
        badCart: 'Sepete nêwanîya. Veng ke û reyna bicerebne.',
        unknownItem: 'Yew çîyo ke sepete de yo, êdî dikan de çin o. Wedarne û reyna bicerebne.',
        badQuantity: 'Her çî eşkeno 1 ra heta {max} rey sîparîş bibo.',
        tooManyItems: 'Seba yew sîparîşî no zaf rêze yo.',
        soldOut: 'Yew çîyo ke sepete de yo qedîya. Wedarne û reyna bicerebne.',
        failed: 'Herînayîş dest pê nêkerd. Reyna bicerebne, yan {email} rê binuse.'
      }
    }
  },
  common: {
    voices: "Bi qiseyanê xo",
    skip: 'Şo naverokî',
    siteDescription: '{city} de yew hackerspace yo ke qazanc nêwazeno. Hacetê ewlehîye yê çimeyê akerdeyî, aktîvîteyî, hackathonî û atolyeyî; her kesê ke wazeno bimuso rê akerde yo.',
    footer: {
      identity: '{publicName} nameyo umûmî yê {legalName} o, yew komeleyo ke qazanc nêwazeno û qeyd bîyo ({registry}).',
      sitemap: 'Xerîtaya keyepelî',
      emblem: 'Nîşanê hackeran',
      signoff: 'Happy hacking.'
    },
    notFound: {
      title: 'Na pele merde.',
      body: 'Game of Life de, zafê şablonan winî qedîyenê. Çîyêko ke tîya ciwîyayêne cayê xo vurna yan qet çin bi. Termînalî bicerebne, yan agêre cayê ke çîyî tede ganî yê.',
      home: 'Agêre pela verêne',
      terminal: 'Termînalî ake',
      error: 'cd: no such file or directory'
    }
  },
  home: {
    status: { today: 'ewro', tomorrow: 'meşte', inDays: '{n} rojan de' },
    hero: {
      lede: 'Ma hackerê Mezopotamya û dorûverê ey ê ke pîya hack kenê. Çimeyo akerde, berê akerdeyî, her hefte {city} de.',
      join: 'Beşdarê ma be',
      oak: 'Na dara berûye {weeks} hefteyê HHSî yê, qeydan ra bîya pîle. {merges} pull requestanê merge bîyayan ra her yew, çiqla projeyê xo ser o yew kome velgan a ke şeklê ey sey <pattern/> o. Her serre yew çiqla pîle ya, her rêza kombîyayîşan yew kok a, û her atolye, hackathon û qiseykerdiş erd ser o yew berû yo. Seba ke bizanê çi yo, ser o vinde. Merge yê newey wexto ke ti ewnîyena zîl danê.'
    },
    departures: {
      title: 'Her hefte çîyêk şono.',
      lede: 'Kafeyanê {city} de kombîyayîşî, onlîne qiseykerdişî, atolyeyê ke her kes eşkeno bimusno. Yewe weçîne û bê. Kes kontrol nêkeno ke ti çi zana.',
      all: '{year} ra nat her {count} aktîvîteyî'
    },
    jazari: {
      kicker: 'Amed, 1206',
      title: 'Na sûke de yewî 820 serrî verê yew makîne program kerd.',
      p1: 'Îsmaîl el-Cezerî Amed de serayê Artuqiyan rê xizmet kerd. 1206 de, Amed de, <em>Kitabê Zanayîşê Makîneyanê Hunerînan</em> qedêna: pancas makîneyî, her yewî rê talîmatê viraştişî.',
      p2: 'Yewe ra yew grubê muzîkjenanê otomatan bî. Mixê daholêka ke çarxe dayêne manivelayî berz kerdêne û înan cinitêne; coka vurnayîşê mixan muzîk vurnayêne. Belkî makîneya programbîyaye ya verêne ya, û ey nuşt ke senî xebitîyena, ke her kes bieşko bivirazo.',
      try: 'Mixan bilewne û daholî çarx de.'
    },
    tools: {
      title: 'Ma hacetê ke ma wazayêne pê bimusê, bi akerdeyî virazenê.',
      stars: 'Depoyanê ma de <count/> estareyî, zindî hûmarîyenê.',
      more: 'Pêro {count} projeyan GitHub de bivîne',
      patternHint: 'Her şablon nameyê hacetî ra toxim beno. Seba xebitnayîşî ser o vinde.',
      agentTitle: 'Ajanê to zî eşkeno înan bişuxulno.',
      agentBody: 'Her hacet sey yew skill seba Claude Code, Codex û Gemini CLI yeno. Makîneyî zî <llms/>, <ics/> û <spaceapi/> genê.',
      mcpHint: 'Rêzeya dîyine ajanê to na keyepel rê girê dana: ey ra bipers ke na hefte çi esto, yan zî ca akerde yo yan nê.',
      skills: 'Skillî senî xebitîyenê'
    },
    rules: {
      title: 'Hîrê qaîdeyî. Çîyê bînî ê kesê ke yeno rê manenê.'
    },
    photos: {
      wall: 'Kamî ke GitHub de Happy Hacking Space rê ardim kerdo, pêro dorê huyayîşê HHS de'
    },
    kinds: {
      title: 'Kombîyayîşanê hefteyinan ra teber.',
      hackathons: { label: 'hackathonî', body: 'Yew peynîya hefteyî û na sûke ra yew problem.' },
      workshops: { label: 'atolyeyî', body: 'AI, Git, çapkerdişo 3D, elektronîk; endaman ra musnîyenê.' },
      events: { label: 'event', body: 'Klubî, qiseykerdişî, piyerestişî û rojê çimeyê akerdeyî, pêro qeyd biyê.' },
      amas: { label: 'AMAyî', body: 'Merdimê ke ma wazayêne înan ra bipersê, zindî cewab danê.' },
      posts: { label: 'nuşteyî', body: 'Endaman çi viraşt û çi musa, nuşto.' }
    },
    cta: {
      title: 'Yew rey bê.',
      body: 'Mûracaet pêro no yo. Seba ke kombîyayîşo bîn bimusê, WhatsApp de komelî rê beşdar be, dima bê silam bide. Destpêkerdoxî hedefê ma yê.',
      join: 'Komelî rê beşdar be',
      github: 'GitHub de dest pêke'
    },
    activity: {
      label: '{weeks} hefteyanê peyênan de merdiman {total} pull requestî merge kerdî',
      day: '{date}: {count} merge bîyî',
      caption: '{weeks} hefteyan de merdiman {total} pull requestî merge kerdî. Yew çarçik, yew roje.'
    },
    patterns: {
      merge: { name: 'glider', meaning: 'yew pull requestê merge bîyayî. Nîşanê hackeran: qij o, û tim şono.' },
      meetup: { name: 'blinker', meaning: 'yew kombîyayîşo hefteyin. Peryodo dîyin: tim agêreno, tim heman ca de.' },
      workshop: { name: 'spaceship', meaning: 'yew atolye. Çîyêk beno aliyê bînê kaînatî.' },
      hackathon: { name: 'R-pentomino', meaning: 'yew hackathon. Panc hucreyê ke 1.103 neslan têmîyanî manenê.' },
      event: { name: 'pi-heptomino', meaning: 'yew qiseykerdiş, AMA yan aktîvîteyo yewreyîn. Beno çîyêko ke destpêkê xo ra pîl o.' }
    }
  },
  culture: {
    metaTitle: 'Kultur',
    metaDescription: 'Nîşanê hackeran, exlaqê hackeran, û silsileya dergê viraştoxanê Mezopotamya ke Happy Hacking Space aîdê ey a.',
    title: 'Kulturê hackeran',
    lead: 'Hackerspaceyî ma de dest pê nêkerd, û hackîng zî komputeran de dest pê nêkerd. Silsileya ke ma tede vindenê na ya, û sembolê ke ma bar kenê nê yê.',
    chapters: 'Beşî',
    chapter: 'Beşo {n}',
    gliderLabel: 'Nîşanê hackeran, yew glider',
    lineage: {
      procedure: 'Katibê Babîlî herre ser o procedurê gam bi gam nuşenê û înan bi "Procedur no yo." qedênenê.',
      jazari: 'Amed de, el-Cezerî kitabêko ke pancas makîneyî û viraştişê înan tede yo qedêneno.',
      hack: 'Çekuya "hacking" protokolanê Tech Model Railroad Clubê MITî de aseno. Manaya ey çîyan ser o kay kerdiş o.',
      life: 'Game of Lifeê Conwayî weşanîyeno. Panc hucreyê ey benê glider.',
      ethic: 'Steven Levy exlaqê hackeran nuşeno. Chaos Computer Club seba daneyan di rêzeyan îlawe keno.',
      emblem: 'Eric S. Raymond gliderî sey nîşanê hackeran pêşnîyaz keno.',
      spaces: 'Şablonê dizaynê hackerspaceyan 24. Chaos Communication Congress de pêşkêş benê.'
    },
    emblem: {
      kicker: 'nîşanê hackeran',
      title: 'Panc hucreyê ke heta ebed şonê.',
      p1: '1970 de, nuşteyê Martin Gardnerî yo ke <em>Scientific American</em> de bî, Game of Lifeê John Conwayî da naskerdene: torêk ke her hucreya ey bi hûmarnayîşê cîranan ciwîyena yan mirena. Di qaîdeyî, kaykerdox çin o, tevgerê bêpeynî.',
      p2: 'Yew şekil, glider, her çar neslan de yew hucre verîn şono, heta ebed. 2003 de Eric S. Raymondî ey sey nîşanê hackeran pêşnîyaz kerd: Life û Înternet û Unix kêmî-zêde heman wext de ameyî dinya, û glider çîyo ke hackerî her hîrêyan de rindek vînenê ey o. Qaîdeyê sadeyî, neticeyê ecêbî.',
      p3: 'Wayîrê ey çin o. Her kesê ke na kultur reyde ciwîyeno eşkeno ey bişuxulno, bi yew şertê ke Raymondî vat: o merdimanê ke virazenê nîşan dano, ê ke dekewenê zere nê. Ti ey pela ma ya verêne de, peyê sernameyî de vînena.',
      p4: 'Torî bixebitne. Dima glider gunî bar ke û ewnîye ke nîşan senî beno.'
    },
    jazari: {
      kicker: 'amid, 1206',
      title: 'Na sûke de makîneya programbîyaye ya verêne.',
      p1: 'Îsmaîl el-Cezerî Amed de nêzdîyê vîst û panc serran serayê Artuqiyan rê xizmet kerd. <em>Kitabê Zanayîşê Makîneyanê Hunerînan</em> yê ey 1206 de Amed de qedîya. Saetanê awe ra heta otomatan, pancas makîneyan tarîf keno; her yewî rê talîmatî estê ke kesêko bîn bieşko bivirazo.',
      p2: 'Yew makîne keştîyêka muzîkjenanê otomatan bîye. Mixê daholêka ke çarxe dayêne manivelayî berz kerdêne û înan cinitêne; coka vurnayîşê mixan rîtm vurnayêne. Belkî makîneya programbîyaye ya verêne ya. Weşanayîşê xebitîyayîşê ey, para ke ma tewr zaf xo tede vînenê ya.'
    },
    procedure: {
      kicker: '~1800 v.Z.',
      title: '“Procedur no yo.”',
      p1: 'Dicle û Firatî ra cêrî, katibanê Babîlî lewheyanê herrinan ser o problemî gam bi gam, bingeyê 60î de hal kerdêne. Zafê înan bi heman rêze qedîyenê: “Procedur no yo.” 1972 de Donald Knuthî înan sey algorîtmayan wendî, metodê umûmîyê ke her kes bieşko pey de şêro.',
      p2: 'Bingeyê 60î hema zî destê to de yo: şeştî saniyeyî, şeştî deqeyî. Mezopotamya wextêko derg o ke proceduran nuşena.'
    },
    hack: {
      kicker: '1955',
      title: 'Hackîng yanê çîyan ser o kay kerdiş. Hema zî winî yo.',
      p1: 'Çekuye verê cû 5 Nîsane 1955 de protokolanê Tech Model Railroad Clubê MITî de aseno: her kesê ke “sîstemê elektrîkî ser o xebitîyeno yan hack keno” ganî verê cû elektrîkî bibirno. Hack karêko zîrek û kaykerdox bi.',
      p2: 'Nameyê ma de mana na ya. Wexto ke ma vanê happy hacking, mesela ma na ya: çîyêk ra pare kerdiş ke bivînê senî xebitîyeno, û hîna rind ca de nayîş. Richard Stallman vano ke “happy hacking” ey sey xatirwaştişî vet: hackîngê to weş bo.'
    },
    ethic: {
      kicker: '1984',
      title: 'Exlaqê hackeran.',
      p1: 'Steven Levy nuşt ke hackeranê verênan çi rê bawer kerdêne: resayîşê her çîyê ke musneno dinya senî xebitîyena ganî bêsînor bo, zanayîş ganî serbest bo, merdiman tena bi hackîngê înan bisinasne, û komputerî eşkenê huner bivirazê û cuye bivurnê. Chaos Computer Clubî di rêzeyî îlawe kerdî: daneyanê merdimanê bînan qirêj meke, û daneyanê umûmîyan akerde ke, daneyanê şexsîyan bipawe.',
      p2: '<a>Hîrê qaîdeyê</a> ma na ser o vindenê, û exlaqo temam uca de lîste bîyo.'
    },
    spaces: {
      kicker: '2007',
      title: 'Hackerspaceyî, sey yew şablon.',
      p1: 'Berlîn de, 24. Chaos Communication Congress de, Jens Ohlig û Lars Weilerî şablonê dizaynê hackerspaceyan pêşkêş kerdî: yew ca senî domdar, serbest, rêkûpêk û bi afernayîş kaotîk maneno. Dima ra dinya de cayê newey akerdîyayî.',
      p2: '“Yewbînan rê zaf hol bê” û do-ocracy heman kevneşopî ra yenê, cayanê sey Noisebridge ra. HHS ê {city} yo, û <a>kombîyayîşo hefteyino rêkûpêk</a> şablono ke ma pawenê yo.'
    },
    hhs: {
      title: "Happy Hacking Space, mabênê di çeman de.",
      p1: "Hadiseyê ma yo verên serra {year} de {city} de bi. {count} hadiseyan ra pey, kom bîyayîşî, atolyeyî, AMA û hackathonî hema zî hetê kesanê ke yenê û kenê ra virazîyenê.",
      p2: "Parçeyê ma yê xetî, hadise bi hadise, <a>pela derheqê ma de</a> yo. Qeydo bîn yê to yo."
    },
    eras: {
      tape: { read: "Şerîdo qulkerde, aliyêk ser ra bikişe", chart: "Qulî çiturî yenê wendiş", caption: "Eke HHS 1955 de bibîyêne, yew teleprinter do kombîyayîş hinî îlan bikerdêne: her herfe rê panc qulî. Seba wendişî şerîdî nîşan bide. Şerîd peyê mesajî de zî dewam keno; seba bînan tablo bes o." },
      bbs: { dial: "Grê bide", hangup: "Biqedne", mute: "Bê veng", caption: "1984 de ti do bi telefonî HHS rê grê bidayêne. Grê bide ser bitikne, dima HELP binuse.", prompt: ">" },
      wiki: { caption: "Pela ma 2007 de yew wîkîya hackerspace ser o hinî bîyêne. Çiyo ke tede yo pêro raşt o. Wîkîyan çîyê ke pele nêmusnayêne zî pawitêne." },
      now: { door: "Ber", open: "akerde", closed: "girewte", unknown: "sînyal çin o", next: "Hadiseyo ke yeno", none: "çîyêk plan nêbîyo", merges: "Na hefte de yew bîyî", flag: "Ala ewroyêne pele ser o niya. Berî ra bipers, bi formato ke her hackerspace pê qisey keno.", caption: "Û ewro, rasterast. Hewcedarîya demêk çin a." }
    }
  },
  rules: {
    zero: { title: "Cuya pirêze rast nêameyena ciwîyayene", meaning: "Pirêze qirşo ke dima çinitişî zewî de maneno. Amed de manaya zûrî zî dano.", body: "Heta ke qirş herrî bigîro, çîyêko newe nêroweyêno. Verî ey pak bike: derheqê kodî de, derheqê yewbînan de û derheqê na şaristanî de raştîye vace. Hîrê qaîdeyê bînî na herrî ser o vindenê.", read: "Nuştişî biwane" },
    items: {
      '1': {
        title: 'Yewbînan rê zaf hol bê',
        body: 'Her çî na ser o vindeno. Kodî ser o fikrê şima cîya bo, merdiman ser o qet. Newe ameyoxî rê hetkarî bike, sey ke yew rey yewî to rê hetkarî kerdbî.'
      },
      '2': {
        title: 'Do-ocracy',
        body: 'Eke ti wazena yew çî bibo, bike. Seba timarkerdişê çîyo şikîyaye, destpêkerdişê projeyî yan îdarekerdişê aktîvîteyî kes rê destûr lazim nîyo. Labelê wexto ke ti kena, qaîdeya #1 xo vîr ra mevece.'
      },
      '3': {
        title: 'Zanayîş deyn o',
        body: 'Çîyo ke ti zana, ê to nîyo ke ti xo het de biverdê. Atolye bimusne, READMEyî binuse, persa ke yew rey to zî bîye cewab bide.'
      }
    },
    index: {
      metaTitle: 'Qaîdeyî',
      metaDescription: 'Hîrê qaîdeyê Happy Hacking Space, û exlaqê hackeran ke înan ra yeno.',
      title: 'Hîrê qaîdeyî',
      lead: 'Kitabê qaîdeyan bi qestî kilm o. Înan xo vîr de bigîre, û ti zana ke tîya çî senî xebitîyenê.',
      ruleLabel: 'Qaîdeya {n}: ',
      poster: 'posterî ake û çap ke',
      originTitle: 'Qaîdeyî koti ra yenê',
      origin:
        '“Yewbînan rê zaf hol bê” û do-ocracy, serran o ke hackerspaceyê sey Noisebridge pê îdare benê. Binê înan de exlaqo kehan ê hackeran esto: Steven Levy 1984 de nuşt, û Chaos Computer Clubî seba daneyan di rêzeyî îlawe kerdî ke seba cayêkê ke hacetê ewlehîye virazeno hîna muhîm ê.',
      originLink: 'hîkayeya ey'
    },
    ethic: {
      access: 'Resayîşê komputeran, û her çîyê ke bieşko to rê bimusno dinya senî xebitîyena, ganî bêsînor û temam bo.',
      information: 'Her zanayîş ganî serbest bo.',
      authority: 'Otorîte rê bawer meke. Dezantralîzasyonî xurt ke.',
      judged: 'Hackerî ganî bi hackîngê xo bêrê sinasnayene, bi dîploma, serre, nijad yan pozîsyonî nê.',
      art: 'Ti eşkena komputer ser o huner û rindîye biaferne.',
      better: 'Komputerî eşkenê cuya to hîna rind bikerê.',
      litter: 'Daneyanê merdimanê bînan qirêj meke.',
      publicData: 'Daneyanê umûmîyan akerde ke, daneyanê şexsîyan bipawe.'
    },
    poster: {
      metaTitle: 'Qaîdeya #{n}: {title}',
      kicker: 'Happy Hacking Space, qaîde',
      tagline: 'Hackeran, viraştoxan, keşifkeran rê<br/>yew cayê komelî',
      print: 'Na posterî çap ke'
    }
  },
  events: {
    index: {
      metaDescription: '{city} de û onlîne, Happy Hacking Space de kombîyayîşî, atolyeyî û qiseykerdişî.',
      title: 'Aktîvîteyî',
      lead: '{since} ra nat {count} aktîvîteyî. Her kesî rê akerde yo. Saetî saeta {city} yê, UTC+3.',
      subscribe: '+ teqwîmê xo de abone be',
      departing: 'Nêzde şonê',
      status: { today: 'ewro', tomorrow: 'meşte', inDays: '{n} rojan de' },
      archiveTitle: 'Her aktîvîteya ke ma kerda',
      archiveLead: 'Her serre rê yew rêze, her hefte rê yew hucre. Hucreyanê roşnan de yewe ra zêde aktîvîteyî bîy.',
      wall: {
        title: 'Dêsê posteran',
        lead: '{posters} posteran {events} aktîvîteyî îlan kerdî. Yewe ake ke bivînî; numre mojneno ke na posterî çend aktîvîteyî îlan kerdî.'
      },
      glossary: {
        title: 'Çekuyê ke ma gurenînê',
        lead: 'Kilmnuşteyê ke to do sohbet û parvekerdişanê ma de bivînê.',
        items: {
          hhs: '<b>HHS</b>: Happy Hacking Space, yanî ma.',
          weekly: '<b>Weekly</b>: HHS Weekly, kombiyayîşê ma yo hewtane yo ca de.',
          hhh: '<b>HHH</b>: Happy Hacker Hour, kombiyayîşê ma yo aşmane yo şanî yo yew qawexane de.',
          at: '<b>@ca</b>: cayo ke yew merdim nika tede yo. “@nevada” yanî Nevada de, yew qawexane yo {city} de.'
        }
      },
      years: 'Serrî',
      year: {
        summary: '{events}, {oneOffs}',
        summaryWithSeries: '{events}, {oneOffs}, {series}',
        eventsOne: '{n} aktîvîte',
        eventsOther: '{n} aktîvîteyî',
        oneOffs: '{n} yewreyînî',
        series: '{n} rêzeyî'
      }
    },
    detail: {
      departed: '{day} şî',
      canceled: '{day} betal bî',
      departing: '{day} şono',
      seriesNumber: 'Arşîv de no aktîvîte hûmara {n} yo',
      time: '{year}, saeta {city} ra {start} ra heta {end}',
      canceledNote: 'Na aktîvîte betal bîye.',
      where: 'koti',
      directions: 'raye',
      repeats: 'tekrar beno',
      hostedBy: 'mazuban',
      attend: 'Seba beşdarbîyayîşî komelî rê beşdar be',
      addToCalendar: 'Teqwîmî rê îlawe ke',
      next: 'Bivîne ke dima çi şono',
      recording: {
        label: 'Qeydî bixebitne',
        note: 'playerê YouTubeyî bar keno'
      }
    },
    collection: {
      comingUp: 'Yenê',
      past: 'Vîyarte'
    },
    hackathons: {
      metaDescription: '{city} de hackathon û code jamê ke Happy Hacking Space îdare kerdî.',
      title: 'Hackathonî',
      lead: 'Yew peynîya hefteyî, na sûke ra yew problem, û yew oda merdimanê ke qerar danê ke cewabî virazê. Mîrasê kulturî, transport, code jamî.',
      guide: 'rehberê ma seba qezenckerdişê yewî',
      empty: 'Nika yew hackathon plan nêbîyo. Wazena yewe îdare bike? Qaîdeya #2 na ya.',
      partners: {
        title: 'Ortaxan ra pêser amade bî',
        lead: 'Hackathonê dinyayî yê ke qismêkê înan {city} de esto, bi kesanê bînan ra.',
        spaceApps2026: 'Di rojî, bêpere, ser datayanê akerdeyanê NASA. Endamêkê ma serra diyine de Lîderê Mehelî bî; HHS ortaxê organîzasyonê mehelî bî, mentorî û jurî komele ra.',
        spaceApps2025: 'Endamê HHS tîmê organîzasyonî de, mentorê tîman û jurî de.',
        daydream2025: 'Qismê mehelî yê Daydream, game jamê dinyayî yo ke ciwanan rê yo. 24 saetî, panc kayî.'
      }
    },
    workshops: {
      metaDescription: 'Happy Hacking Space de atolyeyê pratîkî: AI, Git, çapkerdişo 3D, elektronîk û hîna zaf.',
      title: 'Atolyeyî',
      lead: 'Seba domanan û seba cinîyan AI, sey korsanan Git, çapkerdişo 3D, pixel art, laboratuwarê elektronîkî. Her atolye endamêk ra musnîyena ke verê cû xo musa. Zanayîş deyn o.',
      empty: 'Nika yew atolye plan nêbîya. Çîyêko ke musnayîşî rê hêjayo zana? Yewe îdare ke.'
    },
    amas: {
      metaTitle: 'AMAyî',
      metaDescription: 'Rûniştişê “çi wazena bipers” bi merdimanê ke komel wazayêne înan reyde qisey bikero.',
      title: 'Çi wazena bipers',
      lead: 'Ma yew kesî ra veng danê ke ma tim wazayêne ey reyde qisey bikerê, û komel pêro yeno ke zindî persan bipersê.',
      empty: 'Nika yew AMA rezerve nêbîyo. Ma dima kamî ra veng bidê? Komel de ma rê vaje.'
    }
  },
  visit: {
    metaTitle: 'Ziyaret',
    metaDescription: 'Ziyaretê to yo verên, Happy Hacking Space de, {city} de: key, koti û çi bîyarê.',
    title: 'Ziyaretê to yo verên',
    lead: 'Mûracaet û pere çin o. Yew aktîvîte weçîne, bê, vaje ke reya verêne ya. Yew kes do cayî to rê bimusno.',
    when: 'key',
    directionsTo: 'Raya {place}',
    fallback: 'HHS Weekly, her Sêşeme saete 19:00 de.',
    where: 'koti',
    directions: 'Raye bigîre',
    elsewhere: 'Tayê aktîvîteyî kafeyan de yan onlîne benê. Pela her aktîvîte vana ke koti.',
    bring: {
      label: 'bîyare',
      curiosity: 'Meraq.',
      laptop: 'Eke laptopê to esto, bîyare. Eke çin o, reyna zî bê.',
      question: 'Yew perse ke ti tede menda.'
    },
    steps: {
      join: { title: 'Komelî rê beşdar be', body: 'Komelê WhatsAppî cayo ke her aktîvîte tede îlan beno.' },
      pick: { title: 'Yew aktîvîte weçîne', body: 'HHS Weekly, Sêşemeyan, destpêkerdişo tewr asan o.' },
      show: { title: 'Bê', body: 'Vaje ke reya verêne ya. Raye ser o hîrê qaîdeyan biwane.' },
      act: { title: 'Yew çî bike', body: 'Yew bug timar ke, yew perse bipers, çîyo ke zana bimusne. Endamîye na ya.' }
    },
    contact: {
      title: 'Verê cû têkilî ronê',
      body: 'Verê ameyîşî persê to estê, qiseykerdişêk wazena bidê, yan grubê mektebî wazena bîyarê: <a>{email}</a> rê binuse.'
    }
  },
  blog: {
    index: {
      metaDescription: 'Komelê Happy Hacking Space ra nuşteyî.',
      title: 'Blog',
      lead: 'Endamî nuşenê ke çi viraşt û çi musay. Zanayîş deyn o.',
      newsletterTitle: 'Bulten',
      newsletterLead: 'Nuşteyê newey, aktîvîteyê ameyoxî û çîyo ke vejîya, aşme de kêmî-zêde yew rey.',
      rss: 'Yan zî bi <a>RSS</a> taqîb bike.',
      all: 'Pêro',
      topics: 'Mewzûyî',
      topicNames: { security: "Emnîyet", ai: "AI û dane", code: "Kod", opensource: "Çimeyo akerde", community: "Komel", ideas: "Fikrî" },
      search: "Nuşteyan de bigêre",
      language: "Ziwan",
      page: "Pele {n} / {total}",
      empty: "Nuşteyêko ke bîyo pê çin o.",
      clear: "Filteran pak bike"
    },
    post: {
      author: "Nuskar",
      topics: "Mewzuyî",
      published: "Weşan",
      minutes: "{n} deqîqeyî wendiş",
      tree: "Zerreyî",
      newer: "Newetir",
      older: "Kehantir",
      writeTitle: "Blogî rê binuse",
      writeBody: "Her kes eşkeno nuşteyêk bişawo. Formê GitHubî pirr bike; berpirsîyarêk waneno û tîya weşîyeno.",
      writeCta: "Nuşte bişawe"
    },
    philosophy: {
      metaTitle: 'Felsefe',
      metaDescription: 'Ma wexto ke hack kenê, virazenê û keşif kenê, tewr rind ê.',
      title: 'Hack bike. Viraze. Keşif bike.',
      quote: 'Hackîng yanê bi ruhêkê kaykerdoxî keşifkerdişê sînoranê çîyê ke beno. Aktîvîteyê ke zekaya kaykerdoxe nîşan danê, hêjayîya hackî ra wayîr ê.',
      origin: 'no koti ra yeno'
    }
  },
  media: {
    live: {
      metaTitle: 'Zindî',
      metaDescription: 'Weşana zindîye û qeydê Happy Hacking Space.',
      title: 'Nika',
      lead: 'Na pele de her çî bi xo newe beno: ber, saete, aktîvîteya ameyoxe, û her push, review û merge wexto ke yeno.',
      onAir: 'Weşan de',
      stream: {
        title: 'Weşana zindîye ya Happy Hacking Space',
        label: 'Weşanî bar ke',
        note: 'playerê Kickî bar keno, o cookieyanê xo eyar keno'
      },
      statusNote: 'Rewşa corêne her 30 saniyeyan de Kick ra kontrol bena. Wexto ke weşan çin a, hûmarnayîşo peyser vano ke aktîvîteya ameyoxe key dest pêkena.',
      onGithub: 'GitHub de',
      recordings: 'Qeydî',
      recordingsLead: 'Kanalê komelî ra barkerdişê tewr newey, direkt feedê ey ra.',
      subscribe: 'YouTube de abone be',
      viewsOne: '{n} temaşe',
      viewsOther: '{n} temaşeyî',
      short: 'short',
      from: '{title} ra'
    },
    stickers: {
      title: 'Etîketî',
      metaDescription: 'Etîketê Happy Hacking Space.',
      lead: 'Kombîyayîşan de her laptop bi nînan pinêyayo. Bê yewî û çend heban bigîre. Seba vetişî ser o vinde.',
      names: {
        pixelated: 'Pixelated',
        believeIt: 'Believe it',
        frenz: 'Frenz',
        fanta: 'Fanta, versiyonê HHSî',
        minecraft: 'Minecraft, versiyonê HHSî'
      }
    }
  },
  about: {
    meta: {
      title: 'Heqê ma de',
      description: 'Happy Hacking Space, {city} de yew hackerspace yo ke qazanc nêwazeno, û koti ra yeno.'
    },
    header: {
      title: 'Mezopotamya de keyeyêk seba hackeran',
      lead: 'Hackerî, viraştoxî û keşifkerî ke {city} de û onlîne pîya çîyan virazenê. Tîya de vajîyeno ke hackîng ma rê çi yo, û koti ra yeno.'
    },
    hacking: {
      title: 'Hackîng ma rê çi yo',
      body: 'Bi ruhêkê kaykerdoxî keşifkerdişê sînoranê çîyê ke beno. Çîyan ra pare kerdiş ke bivînê senî xebitîyenê, viraştişê çîyêko ke kesî nêwaşto, û parekerdişê çîyê ke ti musa. Çekuye 1955 de yew modelê rayîrê asinî ser o dest pêkerd, û tîya de hema zî manaya ey na ya.',
      activities: {
        weekly: 'HHS Weekly, her Sêşeme saete 19:00 de, cayî de û onlîne.',
        fridays: 'Open Source Fridays, ke ma tede yew proje weçînenê û vejenê.',
        workshops: 'Git, Docker, çapkerdişo 3D, AI û elektronîk ser o atolyeyî.',
        clubs: 'Seba kitaban, kayan, spor, îngilîzkî û programkerdişo reqabetin klubî.',
        tools: 'Hacetê ewlehîye yê çimeyê akerdeyî, endaman ra virazîyenê û pawîyenê.'
      }
    },
    lineage: {
      title: 'Silsile',
      hint: 'Rast û çep ra bilewne. Her rêze hîkayeya xo akena.',
      milestones: {
        first: 'Happy Hacking Space aktîvîteya xo ya verêne kena.',
        workshop: 'Atolyeya verêne: yew endam çîyo ke zano musneno.',
        ama: 'AMAya verêne: yew kesê ke ma wazayêne ey ra bipersê, zindî cewab dano.',
        hackathon: 'Hackathono verên: yew peynîya hefteyî û na sûke ra yew problem.',
        nth: 'Aktîvîteya {n}.'
      },
      next: 'dima',
      continues: 'Silsile bi to dewam kena.'
    },
    faq: {
      title: 'Persî',
      items: {
        what: {
          q: 'HHS çi yo?',
          a: 'Mezopotamya de komelêkê hacker, viraştox û keşifkeran o ke qazanc nêwazeno û pîya virazeno. {identity}'
        },
        join: {
          q: 'Ez senî eşkena beşdar bibî?',
          a: 'WhatsApp de komelî rê beşdar be yan bê yew aktîvîteya fizîkî. Hende.'
        },
        free: {
          q: 'Bêpere yo?',
          a: 'Ya. Beşdarbîyayîş û zafê aktîvîteyan bêpere yê. Tayê atolyeyê xasî şenê to ra bipersê ke ti xercê materyalî bidê.'
        },
        code: {
          q: 'Ganî ez kodkerdiş bizana?',
          a: 'Nê. Destpêkerdoxî hedefê ma yê. Meraq bîyare û hîrê qaîdeyan biwane.'
        },
        run: {
          q: 'Ez eşkena yew aktîvîte îdare bikerî yan yew proje dest pêkerî?',
          a: 'Ya. Qaîdeya #2 na ya, do-ocracy: eke wazena bibo, bike. Qaîdeya #3 vana çîyo ke musena bimusne.'
        }
      },
      more: 'Hema meraq kena? <visit>Ziyaretêko verên plan bike</visit> yan <join>komelî rê beşdar be</join>.'
    },
    legal: {
      title: 'nasnameyo hiqûqî',
      legalName: 'Nameyo hiqûqî',
      registry: 'Sicil',
      address: 'Adrese',
      email: 'E-poste'
    }
  },
  projects: {
    meta: {
      title: 'Projeyî',
      description: 'Hacetê ewlehîye, OSINT û AI yê çimeyê akerdeyî ke komelê Happy Hacking Space viraştê.'
    },
    tools: {
      vt: { summary: 'Termînalê xo ra laboratuwarê bi qestî zeîfî sey DVWA, Juice Shop û WebGoat bixebitne.' },
      sindoq: {
        meaning: 'qutî',
        summary: 'Seba xebitnayîşê kodê bêîtîmad û AIyî ra vejîyayeyî yew API: Docker, Podman, gVisor, Firecracker, Kubernetes yan cloud de.'
      },
      gakido: { summary: 'Clientêkê HTTPyî yê Pythonî yo lez ke HTTP/1.1, 2 û 3 ser o xo sey browseranê raştan nîşan dano.' },
      dit: {
        meaning: 'dî',
        summary: 'Bi musayîşê makîne vano ke yew pela HTML, form û her qadê ey seba çi yê.'
      },
      funURL: { summary: 'Seba URLan kardîyê Swîsreyî: analîz, kontrol, vurnayîş, encode, decode û dubareyan wedarnayîş.' },
      pirebok: {
        meaning: 'cadî',
        summary: 'Fuzzerêko adversarial û rayberkerde yo ke payloadan bi cigêrayîşo evolusyonî vurneno.'
      },
      metamaska: { summary: 'Payloadanê xirabinan kategorîze keno: SQL injection, XSS, path traversal û command injection.' },
      witness: { summary: 'Delîlanê webî qeyd keno û bi tamîyeto krîptografîk mor keno, ke ti bieşkê îspat bikerê ke to dî.' },
      osmctl: { summary: 'Termînal ra OpenStreetMap: xerîta biwane, tede bigêre, bivurne û peyser beşdarî bike.' },
      hush: { summary: 'Teleprompterêko nêasayeyî notchê MacBookê to de ke vengê to taqîb keno. Lokal xebitîyeno.' },
      'awesome-hackathon': { summary: 'Seba viraştiş, dizayn û qezenckerdişê hackathonan hacet û çimeyî.' }
    },
    index: {
      lead: 'Her çîyo ke ma virazenê çimeyo akerde yo. Yewe weçîne, issueyan biwane, pull request ake. Destpêkerdiş pêro no yo.',
      patternHint: 'Her şablon nameyê hacetî ra toxim beno. Seba xebitnayîşî ser o vinde.',
      issues: {
        title: 'Yew çî bigîre',
        lead: '{count} issueyê akerdeyî ke hema kesî nêgirewtê. Ê ke newe ameyoxan rê hol ê, verê yenê. Binuse ke ti ser o xebitîyena, dima pull request ake.'
      },
      repos: {
        title: 'Her depo',
        lead: '{count} aktîf, pushê tewr newe verê. Her yewî rê tîya bi READMEyê ey yew pele esta.',
        pushed: '{time} push bi'
      },
      archived: {
        title: 'Arşîvbîyayeyî',
        lead: 'Qedîyayeyî yan yew het de verdayeyî. Hema zî wendbar, hema zî forkbar.'
      },
      merges: {
        title: 'Merge yê yew serre',
        recent: 'nêweyre merge bîyî, {count} merdiman ra',
        byline: '{repo}, @{author} ra'
      },
      agents: {
        title: 'Ajanê xo ra înan bişuxulne',
        lead: 'Her hacet sey yew skill seba Claude Code, Codex û Gemini CLI yeno.',
        mcp: 'Yan zî ajanê xo na keyepel rê girê de:',
        skills: 'Skillî senî xebitîyenê',
        all: 'Depoyê hemeyî'
      }
    },
    repo: {
      archived: 'arşîvbîyaye',
      pushed: '{time} push bi',
      kurdishFor: 'Bi kurdkî “{meaning}”',
      oak: 'çiqla ey dara berûye de bivîne',
      contribute: 'github de beşdarî bike',
      noReadme: 'Na depo de hema README çin o. Nuştişê yewî pull requestêko verêno hol o.',
      install: 'barkerdiş',
      merged: 'nêweyre merge bîyî',
      noMerges: 'Hema pull requestê merge bîyayî çin ê. Ê to bieşko bibo verên.',
      all: 'projeyê hemeyî',
      commits: {
        title: '52 hefteyan de {count} commitî',
        label: '52 hefteyanê peyênan de {count} commitî',
        week: '{count} commitî',
        start: 'yew serre verê',
        end: 'na hefte'
      }
    }
  },
  people: {
    team: {
      meta: {
        title: 'Merdimî',
        description: 'Dilxwazê ke Happy Hacking Space îdare kenê, û her kesê ke înan reyde çîyan vejeno.'
      },
      title: 'Hackeran ra, seba hackeran.',
      lead: 'Ma bawer kenê yew dinya ke tede her merdim hêz gêno ke bibo ê vurîyayîşî ke wazeno dorûverê xo de bivîno. {count} dilxwazî ver bi klubanê ra şonê, cayî îdare kenê û Sêşemeyan dewam kenê.',
      shippers: {
        title: 'Her kesê ke tîya kod vet',
        lead: 'Her kesê ke projeyêkê ma yê çimeyê akerdeyî de commitê ey esto. Unwanî îxtîyarî yê; commitî nê. Seba roşnkerdişê velganê ey dara berûye de, yew rî weçîne.',
        tipOne: '@{login}: {repos} proje de {commits} commitî',
        tipOther: '@{login}: {repos} projeyan de {commits} commitî'
      },
      alumni: {
        title: 'Weşbî',
        lead: 'Înan parêkê çîyê ke tîya esto viraşt, dima da destê bînan.'
      },
      outro: 'Tîya kes tayîn nêbîyo. Her yewî çîyêko ke lazim bî dî û kerd. Qaîdeya #2 na ya, û lîste akerde ya.',
      photo: 'Ekîbê Happy Hacking Space pîya',
      board: {
        title: 'Heyetê îdareyî û şêwirmendî',
        roles: {
          founder: 'Ronayox û Serekê Hackîngî',
          cofounder: 'Hevronayox û Ninja'
        },
        seat: 'Nameyê to tîya',
        seatRole: 'Şêwirmendê heyetî',
        seatAsk: 'Wazena şêwirmendîye bikerê? <a>Ma rê binuse.</a>'
      },
      units: {
        hq: {
          title: 'Merkez',
          lead: 'Cayê {city} îdare keno: hacetî, klubî û kombîyayîşê hefteyî.'
        },
        campus: {
          title: 'Beşê Kampusî',
          lead: 'Klubê ke wendekarî unîversîteyanê xo de îdare kenê.'
        },
        school: {
          title: 'HHS NextGen',
          lead: 'Seba wendekaranê lîseyî yê ke wazenê erken dest pêkerê.'
        }
      },
      teams: {
        openSource: {
          title: 'Çimeyo akerde',
          lead: 'Hacetan paweno û çîyê ke merdimî şirawenê kontrol keno.'
        },
        academy: {
          title: 'Akademî û klubî',
          lead: 'Klubê kitaban, nuştişî, ziwanan û kayan, û merdimê ke înan dewam kenê.'
        },
        career: {
          title: 'Karîyer',
          lead: 'CV, mulaqatî û karê verênî.'
        },
        interns: {
          title: 'Stajyerî',
          lead: 'Bi îdarekerdişê parçeyanê raştikanê HHSî musenê.'
        },
        dicle: {
          title: 'HHS Dicle',
          lead: 'Unîversîteya Dîcle.'
        },
        sirnak: {
          title: 'HHS Şırnak',
          lead: 'Unîversîteya Şirnexî.'
        },
        highschool: {
          title: 'Berpirsîyarî',
          lead: ''
        }
      },
      leadsSoon: 'Berpirsîyarî nêzde îlan benê. <a>Heqê kluban de</a>',
      community: {
        title: 'Komel',
        lead: 'Unwanî şert nîyê. Her kesê ke cêr de yo, yew çî vet.'
      },
      more: 'Hîna biwane',
      less: 'Kêmêr bimusne'
    },
    support: {
      meta: {
        title: 'Destek',
        description: 'Senî eşkena destekê Happy Hacking Space bidê: wext, zanayîş, ca û hardware.'
      },
      title: 'Destek',
      lead: 'Ma nika bexşîşê pereyî qebul nêkenê. Çîyo ke cayî xebitneno wext, zanayîş, oda û hardware yo, û ma hemîne bi keyfweşîye gênê.',
      ways: {
        teach: { title: 'Yew çî bimusne', body: 'Yew atolye îdare ke yan qisey bike. Her çîyo ke ma zanê, tîya yewî ma rê musna.' },
        code: { title: 'Kod bivece', body: 'Her hacet çimeyo akerde yo. Yew issue weçîne û pull request ake.' },
        host: { title: 'Mazubanîya ma bike', body: 'Yew şan rê yew oda, quncêkê kafeyî yan laboratuwarêk: aktîvîteyî winî benê.' },
        hardware: { title: 'Hardware deyn bide', body: 'Merdimanê ke laptopê înan çin o rê laptop, kartî, printerî, parçeyî.' },
        sponsor: { title: 'Sponsorîya aktîvîteyî bike', body: 'Seba hackathonêk yan peynîya hefteyêka atolyeyan çay, werd û xelatî.' },
        bring: { title: 'Merdiman bîyare', body: 'Yew merdimêkê meraqdarî rê Sêşemeyan ra qal bike. Zafê ma winî ameyî.' }
      },
      roles: {
        title: 'Rolê akerdeyî',
        body: 'Pozîsyonê bi meaşî çin ê, û nika rolê akerdeyî yê ke mûracaet bêrê kerdene zî çin ê. Her rol tîya dilxwaz o, û zafê înan dest pêkerd çike yewî verê ke kes biwazo kar kerd. Do-ocracy na ya.',
        team: 'Merdimanê ke kerd nas bike'
      },
      institutions: {
        title: 'seba kurûman',
        body: '{identity} Seba hevkarî û destekê fînansî persan <a>{email}</a> rê bişirawe.'
      }
    },
    contact: {
      meta: {
        title: 'Têkilî',
        description: 'Her raya resayîşê Happy Hacking Space.'
      },
      title: 'Têkilî',
      lead: 'Ma rê binuse, yan ma uca bivîne ke ti hema uca yê.',
      email: {
        title: 'e-poste',
        body: 'Qiseykerdişî, hevkarî, ziyaretê mektebî, çapemenî. Her yewe yew merdim waneno.'
      },
      post: {
        title: 'poste',
        visit: 'ciyê ey de ziyaretêk plan bike'
      },
      groups: {
        talk: 'qisey',
        watch: 'temaşe bike û goşdarî bike',
        follow: 'taqîb',
        build: 'viraştiş'
      },
      channels: {
        whatsapp: 'Komelê WhatsAppî',
        podcast: 'Spotify de podcast'
      }
    }
  },
  policy: {
    conduct: {
      meta: {
        title: 'Kodê exlaqî',
        description: 'Happy Hacking Space de ma senî yewbînî rê muamele kenê, û yew problem senî rapor beno.'
      },
      title: 'Kodê exlaqî',
      lead: 'Versiyono kilm qaîdeya #1 a: yewbînan rê zaf hol bê. Versiyono derg cêr de yo, reyde raporkerdişê problemî.',
      report: {
        title: 'yew problem rapor bike',
        body: '<a>{email}</a> rê binuse, yan yew endamê ekîbî rê rûyerû vaje. Raporî nimite manenê.'
      },
      rules: 'hîrê qaîdeyî',
      unavailable: 'Metno temam nika bar nêbî.'
    },
    security: {
      meta: {
        title: 'Ewlehî',
        description: 'Projeyanê Happy Hacking Space de yew zeîfîye senî rapor bena.'
      },
      title: 'Yew zeîfîye rapor bike',
      lead: 'Ma hacetê ewlehîye virazenê, coka raporan cidî gênê. Weşbî ke to verê cû ma rê vat.',
      unavailable: 'Polîtîka nika bar nêbîye.'
    },
    brand: {
      meta: {
        title: 'Marka',
        description: 'Logo, reng, tîp û etîketê Happy Hacking Space.'
      },
      title: 'Marka',
      lead: 'Seba her kesê ke HHS reyde yan HHS ser o çîyêk virazeno: logo, reng û tîp. Serbest bişuxulne; ala zerd verde.',
      download: 'Hemîne daxe (.zip)',
      logos: {
        title: 'Logoyî',
        flagColor: { label: 'Ala, bi reng', download: 'Ala daxe, bi reng' },
        flagWhite: { label: 'Ala, sipî', download: 'Ala daxe, sipî' },
        wordmarkWhite: { label: 'Wordmark, sipî', download: 'Wordmarkî daxe, sipî' },
        wordmarkBlack: { label: 'Wordmark, sîya', download: 'Wordmarkî daxe, sîya' }
      },
      alive: {
        title: 'Ala ganî ya',
        body: 'Web de, ala bi hucreyanê Game of Lifeî xeyşîyena û glideran erzena, nîşanê hackeran. Seba ekran û hereketî versiyonê hucreyan bişuxulne; seba çapî ala vektorî bişuxulne.',
        why: 'çira glider'
      },
      colors: {
        title: 'Rengî',
        notes: {
          flag: 'Rengo vejîyaye yo tek. Hucreyê ganî, girêyî, ala bi xo.',
          night: 'Paşxane.',
          mortar: 'Metin, kirêçê ke mîyanê kerrayanê bazaltî yê {city} de yo ra.',
          dust: 'Metino dîyin.',
          ash: 'Etîket û metadata.'
        }
      },
      type: {
        title: 'Tîp',
        roles: {
          doto: 'Nîşandayîş. Tîpêko dot-matrix ke heman hucreyanê Game of Lifeî ra virazîyayo.',
          departure: 'Etîketî, saetî, termînal.',
          geist: 'Her çîyo ke ti wanena.'
        }
      },
      stickers: {
        title: 'Etîketî',
        body: '<a>Etîketanê hemeyan bivîne</a>, dima ê raştan kombîyayîşêk de bigîre.'
      }
    }
  },
  clubs: {
    meta: {
      title: 'Klubî',
      description: 'Unîversîteya Dîcle û Unîversîteya Şirnexî de klubê Happy Hacking Space, û unîversîte yan lîseya xo de senî yew klub awan bena.'
    },
    title: 'Klubî',
    lead: 'Happy Hacking Space di unîversîteyan de klubê xo estê. Wendekarî kampusê xo de pîya yenê, aktîvîteyanê xo îdare kenê û hîrê qaîdeyê cayê {city} pawenê.',
    startCta: 'Yew klub awan ke',
    labels: {
      university: 'unîversîte',
      city: 'şar',
      people: 'merdimî',
      events: 'aktîvîteyî'
    },
    list: {
      dicle: {
        university: 'Unîversîteya Dîcle',
        city: '{city}'
      },
      sirnak: {
        university: 'Unîversîteya Şirnexî',
        city: 'Şirnex'
      }
    },
    soon: {
      title: 'Berpirsîyarî nêzde îlan benê',
      body: 'Tîya wanena û wazena îdarekerdişî de hetkarî bikerê? <a>Ma rê binuse</a>.'
    },
    noEvents: 'Hema aktîvîte çin a. A verêne do tîya bimusnîyo.',
    highSchool: {
      title: 'Lîseyî zî',
      body: 'HHS NextGen eynî fikrî beno lîseyan. Yew lîse eşkena sey yew unîversîte klub awan bikero.',
      ledBy: '{name} îdare keno.'
    },
    start: {
      title: 'Mektebê xo de yew klub awan ke',
      lead: 'Ne pere esto, ne zî formê mûracaetî. Çend merdimê ke wazenê çîyan bivirazê, yew oda û yew wextê rêzkerdeyî bes o.',
      steps: {
        friends: {
          title: 'Di-hîrê embazan bivîne',
          body: 'Embazê sinifî, embazê laboratuwarî, yewna beş ra yew kes. Klub bi çend merdimanê ke wazenê pîya bimusê dest pêkeno.'
        },
        write: {
          title: 'Ma rê binuse',
          body: 'Mektebê xo, ti kam a û çi wazena bikerê ma rê vaje: <a>{email}</a>. Ma do to reyde qisey bikerê. Seba cewabanê lezan, <wa>komelê ma yê WhatsAppî</wa> de bipers.'
        },
        first: {
          title: 'Kombîyayîşo verên bike',
          body: 'Yew oda veqetne, laptopan bîyare, seba musayîş yan viraştişî yew çî weçîne. Qij bo zî hol o.'
        },
        weekly: {
          title: 'Her hefte dewam bike',
          body: 'Eynî roje, eynî saete, her hefte. Kombîyayîşo rêzkerde kombîyayîşo gird ra muhîm o: HHS Weekly zî her Sêşeme winî xebitîyeno.'
        }
      }
    },
    rules: {
      title: 'Eynî hîrê qaîdeyî',
      lead: 'Klub parçeyê Happy Hacking Space yo, coka bi qaîdeyanê cayî xebitîyeno.'
    },
    offer: {
      title: 'Ma çi anê',
      items: {
        firstEvent: 'Planker û îdarekerdişê aktîvîteya to ya verêne de hetkarî.',
        speakers: 'Komel ra qiseykerî seba qiseykerdişan.',
        playbook: 'Çîyo ke ma rê xebitîya, û çîyo ke nêxebitîya.',
        stickers: '<a>Etîketî</a>.'
      },
      not: 'Ma kluban rê pere nêdanê û hardware nêbeşnenê. Klub bi endamanê xo xebitîyeno.'
    },
    close: {
      title: 'Nika dora mektebê to ya?',
      body: '<a>{email}</a> rê binuse: mektebê to, şarê to û kam tede yo.'
    }
  },
  care: {
    parents: {
      meta: {
        title: 'Seba maye û pîyan',
        description: 'Happy Hacking Space çi yo, ciwanî uca çi kenê, fîyatê ey çend o û merdimanê ke ey îdare kenê rê senî resenê.'
      },
      title: 'Seba maye û pîyan',
      lead: 'Domanê to wazeno ke yew hackerspace bêro. Tîya de vajîyeno ke uca çi beno, kam uca yo, o do çi xo reyde bero keye, û ti senî eşkena bêrê û çimanê xo bivînê.',
      proof: {
        label: 'heta nika',
        events: 'aktîvîteyî {year} ra nat',
        workshops: 'atolye û qiseykerdişî',
        people: 'merdimî çimeyo akerde yê ma rê xebitîyay',
        cost: 'lîre seba beşdarbîyayîşî'
      },
      evening: {
        label: 'yew şan hhs de',
        title: 'Kombîyayîşo hefteyî senî vîyereno',
        lead: 'Her {day}, eynî saete, eynî ca. Şan wina vîyereno.',
        steps: {
          arrive: { title: 'Bê', body: 'Berî akerdîyenê. Merdimê neweyî silam genê û yew merdim vînenê ke pîya roşê.' },
          hello: { title: 'Silam bide', body: 'Yew geyrayîşo kilm: ti kam a û ti ser çi xebitîyena. Vatişê “hema çîyê çin o” zî beno.' },
          work: { title: 'Çîyan virazê', body: 'Merdimî benê cite, yewbînan rê ardim kenê, û kod, elektronîk yan çîyo ke meraq kenê ser o xebitîyenê.' },
          share: { title: 'Bimocne', body: 'Kam ke biwazo, çîyo ke viraşto mocneno. Çîyê qijkekî zî hesibîyenê.' },
          home: { title: 'Şo keye', body: 'Kombîyayîş saeta ke pela aktîvîte de nusîyaya, a saete qedîyeno.' }
        }
      },
      gain: {
        label: 'çi xo reyde benê',
        title: 'Hunerê ke asenê',
        items: {
          portfolio: { title: 'Yew portfolyoyo akerde', body: 'Xebata înan bi nameyê înan GitHub de ya. Unîversîteyî û karberî eşkenê bivînê ke înan çi viraşto, ney tena çi wendo.' },
          speak: { title: 'Cesaretê qiseykerdişî', body: 'Verê cû yew oda rê yew proje îzah kerdiş, dima yew atolye îdare kerdiş: tîya destpêkerê şermokî winî benê mamoste.' },
          team: { title: 'Bînan reyde xebitîyayîş', body: 'Projeyê raştikênî yanî çimşanayîş, wextê qedîyayîşî û ardimdayîşê yewna merdimî ke ca de mendo.' },
          network: { title: 'Merdimê ke ci ra bimusê', body: 'Muhendisî, cigêrayoxî û wendekarê ke çend serrî ver de yê, her hefte eynî oda de, şaristanê xo de.' }
        }
      },
      visit: {
        title: 'Reya verêne domanê xo reyde bê',
        body: 'Maye û pî her kombîyayîş rê xeyr ameyî. Roşe, organîzatoran nas bike, çi biwazê biperse.',
        next: 'Kombîyayîşo bîn: {when}, {place}',
        none: 'Kombîyayîşo bîn do pela aktîvîteyan de bivejîyo.',
        cta: 'Bivîne senî yeno uca',
        write: 'Yan verê cû ma rê binuse'
      },
      what: {
        label: 'çi yo',
        title: 'Yew ca ke tede bi viraştişê çîyan musîyeno',
        body: 'Happy Hacking Space, {city} de komelê merdimanê o ke hes kenê çîyan ra pare bikerê, çîyê newe bivirazê û yewbînan bimusnê. {identity}',
        hacking: 'Tîya de hackîng meraq o: musayîşo ke yew çî senî xebitîyeno û viraştişê çîyêkê xo. Ey ra kewtişê sîstemanê merdimanê bînan rê qet eleqe çin o.'
      },
      do: {
        label: 'çi kenê',
        title: 'Ciwanî tîya çi kenê',
        items: {
          weekly: 'Yenê kombîyayîşo hefteyî, merdiman nas kenê û çîyo ke meraq kenê ser o xebitîyenê.',
          workshops: 'Atolyeyanê pratîkan de musenê: Git, elektronîk, çapkerdişo 3D, programkerdiş û çîyê bînî.',
          projects: 'Bînan reyde projeyan virazenê û înan sey çimeyo akerde vila kenê.',
          teach: 'Çîyo ke musayê musnenê. Rehberkerdişê yew çîyî, fehmkerdişê ey rê rayîro tewr hol o.',
          clubs: 'Klubêkê kitaban, kayan, sporî, îngilîzkî yan programkerdişo reqabetin rê beşdar benê.'
        }
      },
      facts: {
        cost: {
          label: 'fîyat',
          value: 'Beşdarbîyayîş bêpere yo',
          body: 'Beşdarbîyayîş û zafê aktîvîteyan bêpere yê. Tayê atolyeyê xasî şenê to ra bipersê ke ti xercê materyalî bidê. Ma bexşîşê pereyî qebul nêkenê.'
        },
        where: {
          label: 'koti',
          value: 'Cayanê umûmîyan de',
          body: 'Kombîyayîşî kafeyanê umûmîyan de û cayê ma yê {city} de benê. Tayê aktîvîteyî onlîne yê. Her <events>pela aktîvîte</events> ca û wext raşt vana.'
        },
        who: {
          label: 'kam',
          value: 'Her kesê meraqdar',
          body: 'Tecrube lazim nîyo. Seba ciwanan Beşê Lîseyî esto, seba wendekaran zî <clubs>klubê unîversîteyan</clubs>.'
        }
      },
      people: {
        label: 'kam îdare keno',
        title: 'Dilxwazî, ne karmendî',
        body: 'HHS dilxwazanê komelî ra îdare beno. Ti eşkena <team>pela ekîbî</team> de bivînê ke ê kam ê, û yew aktîvîte de her yewî reyde qisey bikerê.'
      },
      safety: {
        label: 'emnîyet',
        title: 'Esasî',
        rules: 'Her kes eynî qaîdeyan taqîb keno:',
        conduct: 'Yew <conduct>kodê exlaqî</conduct> her aktîvîte de û cayanê ma yê onlîneyan de derbasdar o.',
        more: 'Ma aktîvîteyan de û onlîne emnîyetî senî idare kenê, û yew problem senî rapor beno: <safety>Emnîyet</safety>.'
      },
      contact: {
        title: 'Ma reyde qisey bike',
        body: 'Seba her perse <a>{email}</a> rê binuse, yan domanê xo reyde bê yew aktîvîte û merdimanê uca nas bike.'
      },
      faq: {
        title: 'Persî',
        items: {
          cost: {
            q: 'Pere wazeno?',
            a: 'Beşdarbîyayîş û zafê aktîvîteyan bêpere yê. Tayê atolyeyê xasî şenê to ra bipersê ke ti xercê materyalî bidê. Ma bexşîşê pereyî qebul nêkenê.'
          },
          experience: {
            q: 'Ganî domanê mi kodkerdiş bizano?',
            a: 'Nê. Destpêkerdoxî xêr ameyî, û zafê merdiman bê ke çîyêk bizanê dest pêkerd. Meraq bes o.'
          },
          age: {
            q: 'Ganî domanê mi çend serre bo?',
            a: 'Serranê domanê xo {email} rê binuse, ma do to rê vajîme ke kamcîn aktîvîteyî ey rê weş ê. Ciwanan rê Beşê Lîseyî esto, wendekaranê unîversîteyî zî klubê xo estê.'
          },
          adults: {
            q: 'Aktîvîte de kam berpirsîyar o?',
            a: 'Her aktîvîte organîzatoranê dilxwazanê ekîbî ra îdare beno. Her wext her çî înan ra biperse, yan verê cû pela ekîbî de înan nas bike.'
          },
          come: {
            q: 'Ez zî eşkena bêrî?',
            a: 'Ya. Aktîvîteyî akerde yê, û ameyîş seba ke ti cayî bi çimanê xo bivînê rayîrêko hol o.'
          },
          where: {
            q: 'Aktîvîteyî koti û key benê?',
            a: 'Kombîyayîşo hefteyî destpêkerdişo tewr asan o. Pela her aktîvîte ca û wext raşt vana; tayê aktîvîteyî onlîne yê.'
          },
          photos: {
            q: 'Aktîvîteyan de foto antînê?',
            a: 'Ya, û tayê înan na keyepel de asenê. Her kes eşkeno biwazo ke fotoyan de nêbo, yan yew foto wedarîyo; seba ney {email} rê binuso.'
          },
          other: {
            q: 'Persa mi tîya de çin a.',
            a: '{email} rê binuse. Ekîb ra yew kes do biwano û cewab bido.'
          }
        }
      }
    },
    safety: {
      meta: {
        title: 'Emnîyet',
        description: 'Happy Hacking Space aktîvîteyan û cayanê xo yê onlîneyan senî emnîyetin weno, û yew problem senî rapor beno.'
      },
      title: 'Emnîyet',
      lead: 'Ganî her kes HHS de xo emnîyet de hîs bikero, rûyerû û onlîne. Tîya de vajîyeno ke ma çi pawenê, û wexto ke yew çî xelet o ti çi bikerê.',
      report: {
        label: 'yew problem rapor bike',
        body: '<a>{email}</a> rê binuse yan aktîvîte de yew organîzator reyde qisey bike. Delîl lazim nîyo, û lazim nîyo ke ti eminê zî bê.'
      },
      principles: {
        label: 'prensîbî',
        title: 'Ma çi pawenê',
        rules: 'Eynî qaîdeyî her ca de derbasdar ê:',
        conduct: '<conduct>Kodê exlaqî</conduct> yê ma vano ke çi qebul nêbeno. Her aktîvîte de û her cayê onlîneyî de derbasdar o.'
      },
      events: {
        label: 'aktîvîteyan de',
        title: 'Rûyerû',
        items: {
          public: 'Kombîyayîşî cayanê umûmîyan de benê: kafeyan de û cayê ma yê {city} de. Pela her aktîvîte ca û wext raşt vana.',
          open: 'Aktîvîteyî akerde yê. Maye û pîyî, embazî û ê ke reya verêne yenê, xêr ameyî ke bêrê û bivînê.',
          organizers: 'Eke yew çî xelet aseno, hema yew organîzatorî rê vaje.',
          leave: 'Ti her tim eşkena dûrî bikewê yan şêrê. Kes mecbur nîyo ke yew halo ke hes nêkeno de bimano.'
        }
      },
      online: {
        label: 'onlîne',
        title: 'Cayanê ma yê onlîneyan de',
        body: 'Komel <whatsapp>WhatsApp</whatsapp> û <discord>Discord</discord> ser o qisey keno. Kodê exlaqî uca zî sey oda derbasdar o.',
        items: {
          personal: 'Malumatê şexsîyan de diqet bike: adresa to, nûmreya telefonî yan mektebê to. Tena çîyo ke wazena pare bikerê, pare bike.',
          dm: 'Eke yew kes to rê xususî mesaj bişirawo û ti xo rehet hîs mekerê, ti eşkena cewab medê û ma rê vajê.',
          report: 'Raporkerdişê yew çîyê onlîneyî zî eynî yo: ma rê binuse, û eke eşkena yew ekrangoreyî zî bişirawe.'
        }
      },
      photos: {
        label: 'fotoyî û nimitîye',
        title: 'Fotoyî',
        body: 'Ma aktîvîteyan de foto antenê û tayê înan na keyepel de asenê. Eke ti nêwazena tede bê, kesê ke foto anceno rê vaje. Seba wedarîyayîşê yew fotoyî <a>{email}</a> rê binuse. Hîna zaf <privacy>polîtîkaya nimitîye</privacy> de.'
      },
      after: {
        label: 'dima raporî',
        title: 'Dima çi beno',
        items: {
          read: 'Ma her raporî wanenê.',
          decide: 'Merdimê ke cayî îdare kenê goreyê kodê exlaqî qerar danê ke çi bikerê, yew qiseykerdiş ra heta ke yewî ra biwazê ke şêro.',
          ask: 'Eke wazena bizanê ke raporê to çi bi, ma ra bipers.'
        }
      },
      software: 'Projeyanê ma ra yewî de yew zeîfîye dîye? No çîyêko bîn o: <security>polîtîkaya ewlehîye</security> bivîne.',
      contacts: {
        label: 'têkilî',
        email: 'E-poste',
        event: 'Aktîvîte de',
        eventBody: 'Her organîzator',
        online: 'Onlîne',
        onlineBody: 'Yew organîzatorî rê mesaj bişirawe, yan ma rê e-poste bişirawe'
      }
    }
  },
  legal: {
    shared: {
      updated: 'Rojanekerdişo peyên {date}',
      contents: 'na pele de',
      note: {
        title: 'ziwano sade',
        body: 'No versiyonêko bi ziwano sade yo. Versiyonêko ke hetê qanûnî ra girêdaye yo, do dima bêro. Persî? <mail>{email}</mail> rê binuse.'
      }
    },
    privacy: {
      meta: {
        title: 'Nimitîye',
        description: 'Keyepelê Happy Hacking Space daneyanê to reyde çi keno, û goreyê qanûnê pawitişê daneyan (KVKK) heqê to.'
      },
      title: 'Nimitîye',
      lead: 'Ti eşkena na keyepel pêrine bê hesab biwanê, û ma kesî taqîb nêkenê. Tîya de raşt vajîyeno ke a çi xebitnena.',
      sections: {
        controller: {
          title: 'Ma kam ê',
          p1: '{publicName} nameyo umûmî yê {legalName} o, yew komeleyo ke qazanc nêwazeno û qeyd bîyo ({registry}). Goreyê Qanûnê Pawitişê Daneyanê Şexsîyan (KVKK, Qanûna Hûmara 6698), komele seba na keyepel berpirsîyarê daneyan o.',
          p2: 'Adres: {address}. E-poste: <mail>{email}</mail>.'
        },
        collect: {
          title: 'Ma çi arêdanê û çira',
          p1: 'Wendişê keyepelî to ra çîyêk nêwazeno. Çîyo ke a xebitnena pêro no yo:',
          list: {
            newsletter: '<b>Bulten.</b> Eke ti qeyd bê, ma name û adresa e-posteyî ya ke ti nusena şirawenê Loops, servîsê ke bultenê ma şiraweno, bi nîşana qeydê keyepelî. Ma înan tena seba şirawitişê bultenî to rê xebitnenê. Seba adresanê Gmailî ma verê cû noqteyan û etîketanê "+" wedarnenê, ke yew qutîya posta nêeşko zaf rey qeyd bo. Esasê ney razîbîyayîşê to yo, ke ti eşkena her wext peyser bigîrê.',
            spam: '<b>Pawitişo spamî ra.</b> Wexto ke formê qeydî şirawîyeno, serverê ma adresa IPya to kêmî-zêde des deqeyan hafiza de weno, ke ê wextî de yew adres ra hîrê qeydan ra zafêr nêverdo. A qet dîskî ser o nênusîyena û pare nêbena. Form de yew warê nimitî zî esto û not keno ke form çiqas akerde mend, ke botan bigîro; înan ra yew zî qeyd nêbeno.',
            logs: '<b>Qeydê waştişan.</b> Her pela ke ti akena, hostingdarê ma ser ra ravêrena; serverê ey detayê teknîkî qeyd kenê, sey adresa IPya to, adresa ke waşîyaya, wext û browserê to. Ê seba xebitnayîş û pawitişê keyepelî xebitîyenê. Cigêrayîşê ke ti keyepel de nusena sey her waştişêkê bînî şonê serverê ma; ma înan qeyd nêkenê.',
            language: '<b>Ziwan.</b> Browserê to her keyepelî rê vano ke ti kamcîn ziwanan tercîh kena. Ziyaretê to yê verênî de ma ey xebitnenê ke keyepelî bi ziwanê to bimusnê, û ma ey qeyd nêkenê.',
            email: '<b>Mesajî.</b> Eke ti ma rê binusê, çîyo ke ti şirawena resen ma û ma ey seba cewabdayîşê to xebitnenê.',
            people: '<b>Merdimî keyepel de.</b> Pela ekîbî nameyan û fotoyanê endamanê ekîbî musnena, pelê aktîvîteyan eşkenê aktîvîteyanê ma ra fotoyan bimusnê, û herikîyayîşê aktîvîteyan nameyê karberanê GitHubî yê umûmîyê merdimanê ke projeyanê ma de beşdar benê musneno. Eke ti yew ca de asena û wazena bivurîyo yan wedarîyo, ma rê binuse.'
          }
        },
        storage: {
          title: 'Cookie û depoya browserî',
          p1: 'Keyepel yew cookie û yew çîyê depoya browserî ronano. Her di zî tena seba ke keyepel bixebitîyo estê, û înan ra yew zî to taqîb nêkeno.',
          list: {
            lang: '<code>hhs-lang</code> (cookie): tena wexto ke ti weçînoxê ziwanî de yew ziwan weçînena ronîyeno, ke keyepel weçînayîşê to xo vîr de bigîro. Kodê yew ziwanî tede yo û yew serre dima wextê ey qedîyeno.',
            ctf: '<code>hhs-ctf</code> (depoya lokale): eke ti kaya nimitîye ya capture-the-flag kay bikerê, xo vîr de gêna ke to kamcîn ala dîyê. A qet browserê to ra nêvejîyena.'
          }
        },
        never: {
          title: 'Ma çi nêkenê',
          list: {
            tracking: 'Ne analîtîk, ne pîkselê taqîbî, ne zî skrîptê reklamî.',
            ads: 'Ne reklam, ne zî rotiş yan kirî dayîşê daneyanê to kesî rê.',
            profiling: 'Ne profîlkerdiş, ne zî qerarê otomatîkî heqê to de.',
            fonts: 'Ne servîsê teberî yê fontan yan skrîptan: fontî na keyepel ra yenê.'
          }
        },
        thirdParties: {
          title: 'Hetê hîreyinî',
          p1: 'Tayê xisusîyetî servîsanê bînan zî kenê mîyanê xo. Her wext ke browserê to yewna servîs ra çîyêk bar keno, o servîs adresa IPya to û detayanê browserî vîneno û goreyê polîtîkaya xo ya nimitîye xebitneno.',
          list: {
            loops: '<b>Loops</b> aboneyanê bultenî qeyd keno û bultenî şiraweno. O welat ra teber de yo, coka qeydbîyayîş name û adresa e-posteyî ya to beno teber.',
            hosting: '<b>Hostingdarê ma</b> keyepelî pêşkêş keno û qeydanê waştişan ê ke cor de vajîyayê weno.',
            youtube: '<b>YouTube.</b> Qeydê ke pela zindî û pelanê aktîvîteyan de yê playerî, modê nimitîye yo raverberdeyî yê YouTubeyî de (youtube-nocookie.com), tena dima ke ti play bitepişnê bar kenê. Heta ê wextî, resmê qijkekî serverê ma ser ra yenê û browserê to YouTube rê têkilî nêronano.',
            kick: '<b>Kick.</b> Playerê weşana zindî tena dima ke ti play bitepişnê bar beno.',
            github: '<b>GitHub.</b> Her çîyo ke ma GitHub ra musnenê, resmê profîlî zî tede, serverê ma ra anîyeno, coka wexto ke ti keyepelî wanena browserê to GitHub rê têkilî nêronano.',
            links: '<b>Girêyê</b> keyepelanê bînan rê, sey GitHub, WhatsApp yan şebekeyê sosyalî, to tena wexto ke ti înan taqîb bikerê înan rê girê danê.'
          }
        },
        retention: {
          title: 'Ma çiqas wenê',
          list: {
            newsletter: '<b>Bulten:</b> heta ke ti aboneyîye betal bikerê, bi girêyê her bultenî de yan bi nuştişê ma rê. Dima ma to lîste ra wedarnenê.',
            spam: '<b>Adresa IPyî seba pawitişo spamî ra:</b> kêmî-zêde des deqeyî, tena hafiza de.',
            logs: '<b>Qeydê waştişan:</b> heta ke hostingdarê ma înan weno.',
            storage: '<b>Cookie û depoya lokale:</b> browserê to bi xo de, heta ke wextê înan biqedîyo yan ti înan pak bikerê.'
          }
        },
        rights: {
          title: 'Heqê to',
          p1: 'Maddeya 11. ya KVKKyî nê heqan dana to:',
          list: {
            learn: 'musayîşo ke ma daneyê şexsîyê to proses kenê yan nê;',
            info: 'eke ma kenê, waştişê malumatî heqê înan de;',
            purpose: 'musayîşo ke ma çira înan proses kenê û ê goreyê ê armancî xebitîyenê yan nê;',
            recipients: 'zanayîşê hetanê hîreyinan, welat de yan teber de, ke ê înan rê şirawîyenê;',
            correct: 'eke kêm yan xelet bê, raştkerdişê înan;',
            erase: 'goreyê şertanê Maddeya 7., esternayîş yan wedarîyayîşê înan;',
            notify: 'nê raştkerdiş û esternayîşan hetanê hîreyinan ê ke înan girewtî rê resnayîş;',
            object: 'îtîrazkerdişê yew neticeyo ke to ver o û tena analîzo otomatîk ra vejîyeno;',
            compensation: 'eke prosesê bêqanûnî ra zerar bivînê, waştişê tazmînatî.'
          },
          p2: 'Seba xebitnayîşê nê heqan ra yewî, <mail>{email}</mail> rê binuse yan adresa cor rê yew mektub bişirawe. Vaje ke ti kam a û çi wazena. KVKK ma ra wazena ke ma mîyanê 30 rojan de, û sey qaîde bêpere, cewab bidê.',
          p3: 'Eke ti cewabê ma ra razî nêbê, ti eşkena Heyetê Pawitişê Daneyanê Şexsîyan (Kişisel Verileri Koruma Kurulu) rê şikayet bikerê.'
        },
        children: {
          title: 'Domanî',
          p1: 'Aktîvîteyê ma ciwanan û pîlan rê akerde yê. Keyepel bi xo kesî ra çîyêk arê nêdano, ciwan bo yan nê, eke bultenî rê qeyd nêbo. Eke ti maye, pî yan wesî ya û bawer kena ke domanê to bê razîbîyayîşê to qeyd bîyo, ma rê binuse û ma do adresî wedarnê.'
        },
        changes: {
          title: 'Vurîyayîşî',
          p1: 'Wexto ke keyepel xebitnayîşê daneyan bivurno, ma na pele û tarîxa cor rojane kenê.'
        }
      }
    },
    terms: {
      meta: {
        title: 'Şertî',
        description: 'Şertê xebitnayîşê keyepelê Happy Hacking Space: muhtewa, lîsansî, aktîvîteyî, dikan û berpirsîyarîye.'
      },
      title: 'Şertî',
      lead: 'Qaîdeyê xebitnayîşê na keyepel, kilm û bi çekuyanê sadeyan.',
      sections: {
        operator: {
          title: 'Keyepelî kam îdare keno',
          p1: 'Na keyepel {legalName} ra îdare bena, yew komeleyo ke qazanc nêwazeno û qeyd bîyo ({registry}), ke bi nameyê {publicName} nas beno.',
          p2: 'Adres: {address}. E-poste: <mail>{email}</mail>.'
        },
        use: {
          title: 'Xebitnayîşê keyepelî',
          p1: 'Xebitnayîşê keyepelî bêpere yo û hesab lazim nîyo. Wendişê ey, pareyerdişê girêyanê ey û xebitnayîşê feed, teqwîm û endpointanê ey ê ke makîneyî eşkenê biwanê, pêro xêr ameyî.',
          p2: 'Kerem ke keyepelî ra êrîş meke, barê ey giran meke, û ey seba şikitişê qanûnî mexebitne. Eke yew problemê ewlehîye bivînê, <security>polîtîkaya ewlehîye</security> ya ma ser ra rapor bike.'
        },
        content: {
          title: 'Muhtewa û lîsansî',
          list: {
            projects: '<b>Projeyî</b> çimeyo akerde yê, her yew bin lîsansê depoya xo de.',
            site: '<b>Nuşte û fotoyê keyepelî</b> yê {publicName} yê, eke çîyêko bîn nêvajîyo.',
            brand: '<b>Name û logoyê ma:</b> <brand>pela marka</brand> înan û senî xebitîyenê musnena.'
          }
        },
        events: {
          title: 'Aktîvîteyî û kodê exlaqî',
          p1: 'Beşdarbîyayîşê aktîvîteyanê ma, onlîne yan rûyerû, manaya ey taqîbkerdişê <conduct>kodê exlaqî</conduct> yê ma yo. Ey de zî vajîyeno ke yew problem senî rapor beno.'
        },
        shop: {
          title: 'Dikan',
          p1: 'Yew dikan hadre beno. Wexto ke dayîşê pereyî abo, şertê rotişî do verê ke çîyêk bêro herînayîş uca vila bibê.'
        },
        warranty: {
          title: 'Garantî çin a',
          p1: 'Ma hetê xo ra her çî kenê ke keyepel raşt û xebitîyaye bimano, labelê ma ey sey xo pêşkêş kenê. Wextê aktîvîteyan, halê berî, daneyê zindî û malumatê bînî eşkenê xelet yan kehan bê. Softwareyê ma bi şertanê garantî yê lîsansê xo yeno.'
        },
        liability: {
          title: 'Berpirsîyarîye',
          p1: 'Heta ke qanûn destûr dano, {publicName} zeraranê ke xebitnayîşê keyepelî yan bawerîya pê ra vejîyenê ra berpirsîyar nîyo. No yew berpirsîyarîya ke qanûn destûr nêdano sînordar bibo, sînordar nêkeno.'
        },
        law: {
          title: 'Qanûno derbasdar',
          p1: 'Nê şertî bi qanûnanê Komara Tirkîya girêdaye yê.'
        },
        changes: {
          title: 'Vurîyayîşî',
          p1: 'Beno ke ma nê şertan rojane bikerê. Wexto ke ma kenê, ma na pele û tarîxa cor vurnenê.'
        },
        contact: {
          title: 'Têkilî',
          p1: 'Heqê nê şertan de persê to estê? <mail>{email}</mail> rê binuse.'
        }
      }
    }
  },
  give: {
    meta: {
      title: 'Xêrxwazîye',
      description: 'Seba şîrketan, weqfan û kurûman: bi oda, hardware, aktîvîte û merdiman destekê Happy Hacking Space senî dîyeno.'
    },
    title: 'Xêrxwazîye',
    lead: 'Seba şîrketan, weqfan û kurûmanê ke wazenê {city} de hîna zaf merdimî bi komputeran çîyan bivirazê.',
    noMoney: {
      label: 'verê her çîyî',
      title: 'Ma bexşîşê pereyî qebul nêkenê.',
      body: 'Ne bi hewale, ne bi kart, ne zî bi pereyo nexd. Ca de ney ma destekê aynî wazenê: yew oda, yew laptop, yew fatûraya werdî ke ti direkt dana, yew şanî wextê muhendisanê to ra. No hesaban sade weno û her destekî aşkera keno.'
    },
    ledger: {
      title: 'Ma rê çi dîyayo, ma çi xerc kerdo',
      lead: 'Her dîyarî û her lîraya ke komele xerc keno. Na lîste, a lîste ya ke ma seba xo tepişenê; ma se ke çîyêk îlawe kenê, newe bena.',
      stats: {
        given: 'dîyayo, bi çîyan û bi pereyan',
        spent: 'komele xerc kerdo',
        items: 'çî ewro cayî de yê',
        people: 'merdim û şîrketan destek dayo'
      },
      needed: {
        title: 'Hîna lazim ê',
        lead: 'Çîyê ke nika cayî de kêmî yê. Eke ti şenê yewî bidê, ma rê binuse, ma do to rê vajê ke ti biyarê kotî.',
        offer: 'Ez şena eno bida',
        subject: 'Ez şena bida: {item}'
      },
      filters: { all: 'Pêro', given: 'Dîyarî', spent: 'Xerc' },
      cols: { date: 'Tarîx', item: 'Çi', category: 'Seba çi', from: 'Kamî ra', value: 'Qîymet' },
      us: 'Komele',
      noValue: 'qîymet nêameyo dayîş',
      more: 'Pêroyê {count}an bimojne',
      note: 'Qîymetî texmînê bi lîraya Tirkan ê. Nameyê destekdaran senî ke înan waşto, winî nusîyayê.',
      categories: {
        utilities: 'Fatûrayî û ca',
        furniture: 'Mobîlya',
        electronics: 'Elektronîk û aletî',
        education: 'Kitabî û musayîş',
        food: 'Werd û şimitiş',
        support: 'Destekê umûmî',
        cleaning: 'Pakî û malzeme',
        media: 'Hacetê medya',
        programs: 'Pêşbazî û programî',
        games: 'Kayî',
        other: 'Bînî'
      }
    },
    impact: {
      title: 'Çi esto',
      lead: 'Arşîvê aktîvîteyan û organîzasyonê GitHubî yo umûmî ra hûmarîyayo, bi dest nênusîyayo.',
      since: '{date} ra nat',
      events: {
        label: 'aktîvîteyî',
        body: 'Kombîyayîş, atolye, hackathon û AMAyê ke virazîyayî, her yew arşîvo umûmî de.'
      },
      merges: {
        label: 'pull requestê merge bîyayeyî',
        body: 'Vurîyayîşê merdiman, botî tede nîyê, ke kodê ma yê çimeyo akerde de qebul bîyê.'
      },
      repos: {
        label: 'depoyê umûmîyî',
        body: 'Her çîyo ke komel virazeno umûmî yo.'
      },
      projects: {
        label: 'hacetî',
        body: 'Hacetê çimeyo akerde yê weçînîtî ke komel virazeno û paweno.'
      },
      contributors: {
        label: 'beşdarî',
        body: 'Merdimê ke yew depoyo umûmî de tewr kêm yew commitê înan esto.'
      },
      volunteers: {
        label: 'dilxwazî',
        body: 'Merdimê ke ewro cayî îdare kenê. Înan ra yew zî meaş nêgêno.'
      },
      clubs: {
        label: 'klubê unîversîteyan',
        body: 'Unîversîteyanê Dîcle û Şirnexî de, û yew beşê lîseyî zî.'
      }
    },
    ask: {
      title: 'Ma çi wazenê',
      lead: 'Her yew nînan ra direkt beno çîyêk ke merdimê tîyayî eşkenê bixebitnê. Ma rê vaje ke ti eşkena çi bidê, ma do vajê ke koti de bi kar yeno.',
      items: {
        host: {
          title: 'Mazubanîye',
          body: 'Seba yew şanî yan peynîya hefteyî yew oda, yew salon yan yew laboratuwar. Ca qerar dano ke yew aktîvîte beno yan nê.'
        },
        hardware: {
          title: 'Hardware',
          body: 'Merdimanê ke laptopê înan çin o rê laptop, kartê raverberdişî, printerî, parçeyî. Deyn bo yan dîyarî, xebitîyeno.'
        },
        events: {
          title: 'Sponsorîya yew aktîvîte bike',
          body: 'Seba yew hackathon yan atolye werd, çay, xelatî yan xercê cayî, ke ti direkt dana tedarikkerî.'
        },
        people: {
          title: 'Qiseykerî û mentorî',
          body: 'Yew muhendis ke qiseykerdişêk bido, yew atolye îdare bikero yan yew hackathon de projeyan kontrol bikero.'
        },
        partner: {
          title: 'Hevkarîye û destekê aynî',
          body: 'Programê kurûman, kredîyê cloudî, lîsansî, yan yew peymano dewamdar yew unîversîte yan şîrket reyde.'
        }
      }
    },
    where: {
      title: 'Koti şono',
      body: 'Aktîvîteyanê ke her kesê ke yeno rê akerde yê, û hardwareyo ke resen merdimanê ke bêyî ey bimanênê. Ma nêvanê ke yew aktîvîte bi çiqas pere virazîyena: zaf vurîyena, coka yew hûmara raşte nêdana. Bipers, ma do vajê ke yew aktîvîteya belîye rê çi lazim o.'
    },
    thanks: {
      title: 'Ma senî sipas kenê',
      body: 'Eke ti biwazê, nameyê to pela aktîvîteya ke to mumkin kerde de nusîyeno. Sozê ma no yo, û ma ey cayî anê.'
    },
    transparency: {
      title: 'Ti kam reyde xebitîyena',
      body: '{identity} Adresa qeydkerdeye û detayî <a>pela hiqûqî</a> de yê.',
      open: 'Kodê ma, arşîvê aktîvîteyanê ma û merdimê ke cayî îdare kenê, pêro umûmî yê.'
    },
    contact: {
      title: 'Bi yew e-poste dest pêke',
      body: 'Çîyo ke aqilê to de yo binuse. Ekîb ra yew merdim cewab dano.',
      individuals: 'Sey yew kesî destek dana? <a>Tîya de senî yo</a>.'
    },
    supportLink: 'Ti yew şîrket yan kurûmî temsîl kena? <a>Pela ma ya xêrxwazîye biwane</a>.'
  },
  shop: {
    meta: {
      title: 'Dikan',
      description: 'Etîketê Happy Hacking Space. Dayîşê pereyî hema nêabîyo: {city} de yew kombîyayîşî de înan bigîre yan ma rê binuse.'
    },
    title: 'Dikan',
    lead: '{city} ra etîketî, seba laptopê to. Nika sepete pirr ke; dayîşê pereyî dima abeno.',
    status: {
      closed: 'dayîşê pereyî: hema nêabîyo',
      open: 'dayîşê pereyî: akerde yo'
    },
    products: {
      pixelated: 'Pîkselî, sey ke ma hes kenê.',
      believeIt: 'Seba şewa verê demoyî.',
      frenz: 'Seba merdimanê ke ti înan reyde hack kena.',
      fanta: 'Yew qutîya nasîyaye, bi renganê ma.',
      minecraft: 'Blokin, sey viraştişanê tewr holan.',
      pack: 'Her panc etîketî yew paket de.'
    },
    meanwhile: {
      label: 'heta ke dayîşê pereyî abo',
      title: 'Nika înan bigîre',
      meetup: {
        title: 'Yew kombîyayîşî de',
        body: 'Her kombîyayîş de etîketî maseyî ser o yê. Bê û çend heban bigîre.',
        link: 'Aktîvîteyê ameyoxî'
      },
      mail: {
        title: 'Bi e-poste',
        body: '<mail>{email}</mail> rê binuse ke ti çi wazena û ti koti de yê. Ma do to rê vajê ke ti senî eşkena bigîrê.'
      }
    },
    legal: {
      label: 'verê ke herînayîş abo',
      title: 'Verê cû kaxidî',
      body: 'Verê ke kes bieşko pere bido, ma do tîya peymanê rotişê dûrî, formê malumatdayîşê verênî û polîtîkaya peyserdayîşî ke qanûn wazeno vila bikerê. Heta ê wextî qet pere nêgêrîyeno.',
      seller: 'Rotox',
      registry: 'Qeyd',
      address: 'Adres',
      email: 'E-poste'
    }
  }
}

export default dict
