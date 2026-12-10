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
      groups: { happen: 'çi beno', make: 'virazê', belong: 'ma', org: 'rêxistin' }
    },
    terminal: {
      label: 'Termînal',
      close: 'seba girewtişî esc',
      welcome: 'Happy Hacking Space, {city}. `help` binuse.',
      help: {
        next: 'na hefte çi esto',
        tools: 'hacetê ke ma virazenê, yewî rê `man <tool>`',
        rules: 'hîrê qaîdeyî, yan zî poster n ake',
        log: 'merdimî GitHub de çi kenê, zindî',
        ls: 'her pele; şiyayîş rê `open <page>`',
        grep: 'aktîvîte, nuşte, proje û merdiman de bigêre',
        issues: 'karê akerdeyî ke her kes eşkeno bigîro',
        join: 'dekewe',
        stats: 'hûmarî, zindî',
        fortune: 'yew rêze, merdimanê verênan ra',
        glider: 'nîşanê hackeran',
        jazari: 'tîya de kamî verê makîneyî program kerdî',
        ctf: 'na keyepel de hîrê alayî nimite yê',
        mcp: 'ajanê xo yê AIyî na keyepel rê girê de',
        finger: 'velgê yew merdimî dara berûye de roşn ke',
        fox: 'lûya ber keyberî bivîne'
      },
      log: { empty: 'Hema yew aktîvîte bar nêbîya. Hendêk dima reyna bicerebne.' },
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
        intro: 'Na keyepel de hîrê alayî nimite yê. Format: HHS{...}. {total} ra {found} dîyayî.',
        hints: {
          '1': 'Wendekarî hacetanê xo akerde verdanê. Ti zî winî bike.',
          '2': 'Robotan rê vajîyeno ke koti nêşêrê. Ê çîyê ke înan rê vajîyeno biwane.',
          '3': 'Cayî ra bipers ke akerde yo yan nê, dima vîyarê bedenî ra ewnîye.'
        },
        submit: 'Yewe bi `submit HHS{...}` bişirawe. Her hîrêyê înan to dî? Kombîyayîşêk de bimusne.'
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
        line1: 'Îsmaîl el-Cezerî Diyarbekir de serayê Artuqiyan rê xizmet kerd. Kitabê ey,',
        line2: 'Kitabê Zanayîşê Makîneyanê Hunerînan, 1206 de Amid de qedîya.',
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
        noName: 'Kerem ke nameyê xo binuse.'
      },
      video: {
        play: '{title} bixebitne'
      }
    }
  },
  common: {
    skip: 'Şo naverokî',
    siteDescription: '{city} de yew hackerspace yo ke qazanc nêwazeno. Hacetê ewlehîye yê çimeyê akerdeyî, aktîvîteyî, hackathonî û atolyeyî; her kesê ke wazeno bimuso rê akerde yo.',
    footer: {
      identity: '{publicName} nameyo umûmî yê {legalName} o, yew komeleyo ke qazanc nêwazeno û Tirkîya de qeyd bîyo ({registry}).',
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
      kicker: 'Amid, 1206',
      title: 'Na sûke de yewî 820 serrî verê yew makîne program kerd.',
      p1: 'Îsmaîl el-Cezerî Diyarbekir de serayê Artuqiyan rê xizmet kerd. 1206 de, Amid de, <em>Kitabê Zanayîşê Makîneyanê Hunerînan</em> qedêna: pancas makîneyî, her yewî rê talîmatê viraştişî.',
      p2: 'Yewe ra yew grubê muzîkjenanê otomatan bî. Mixê daholêka ke çarxe dayêne manivelayî berz kerdêne û înan cinitêne; coka vurnayîşê mixan muzîk vurnayêne. Belkî makîneya programbîyaye ya verêne ya, û ey nuşt ke senî xebitîyena, ke her kes bieşko bivirazo.',
      try: 'Mixan bilewne û daholî çarx de.'
    },
    tools: {
      title: 'Ma hacetê ke ma wazayêne pê bimusê, bi akerdeyî virazenê.',
      stars: 'Depoyanê ma de <count/> estareyî, zindî hûmarîyenê.',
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
      hint: 'Seba ke bivînê senî bî, yew foto ser o vinde.',
      group: 'Komel, dima yew aktîvîte, fotoyêkê grubî de',
      laptop: 'Di hackerî yew laptopo ke bi etîketan pinêyayo ser o xebitîyenê',
      talk: 'Yew qiseykerdox qiseykerdişî de yew slayt nîşan dano',
      table: 'Hackerî yew maseya derge de dorê laptopan de kom bîyê',
      trophy: 'Yew beşdaro ke huyeno û yew kupa girewta',
      stage: 'Wendekarî sehne ser o projeyê xo pêşkêş kenê'
    },
    kinds: {
      title: 'Kombîyayîşanê hefteyinan ra teber.',
      hackathons: { label: 'hackathonî', body: 'Yew peynîya hefteyî û na sûke ra yew problem.' },
      workshops: { label: 'atolyeyî', body: 'AI, Git, çapkerdişo 3D, elektronîk; endaman ra musnîyenê.' },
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
      jazari: 'Amid de, el-Cezerî kitabêko ke pancas makîneyî û viraştişê înan tede yo qedêneno.',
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
      p3: 'Wayîrê ey çin o. Her kesê ke na kultur reyde ciwîyeno eşkeno ey bişuxulno, bi yew şertê ke Raymondî vat: o merdimanê ke virazenê nîşan dano, ê ke dekewenê zere nê. Ti ey footerê ma de û pey pela ma ya verêne de vînena.',
      p4: 'Torî bixebitne. Dima glider gunî bar ke û ewnîye ke nîşan senî beno.'
    },
    jazari: {
      kicker: 'amid, 1206',
      title: 'Na sûke de makîneya programbîyaye ya verêne.',
      p1: 'Îsmaîl el-Cezerî Diyarbekir de nêzdîyê vîst û panc serran serayê Artuqiyan rê xizmet kerd. <em>Kitabê Zanayîşê Makîneyanê Hunerînan</em> yê ey 1206 de Amid de qedîya. Saetanê awe ra heta otomatan, pancas makîneyan tarîf keno; her yewî rê talîmatî estê ke kesêko bîn bieşko bivirazo.',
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
    }
  },
  rules: {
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
      lead: '{since} ra nat {count} aktîvîteyî. Hemîne bêpere, hemîne akerde. Saetî saeta {city} yê, UTC+3.',
      subscribe: '+ teqwîmê xo de abone be',
      departing: 'Nêzde şonê',
      status: { today: 'ewro', tomorrow: 'meşte', inDays: '{n} rojan de' },
      archiveTitle: 'Her aktîvîteya ke ma kerda',
      archiveLead: 'Her serre rê yew rêze, her hefte rê yew hucre. Hucreyanê roşnan de yewe ra zêde aktîvîteyî bîy.',
      years: 'Serrî',
      year: {
        summary: '{events}, {oneOffs}',
        summaryWithSeries: '{events}, {oneOffs}, {series}',
        eventsOne: '{n} aktîvîte',
        eventsOther: '{n} aktîvîteyî',
        oneOffs: '{n} yewreyînî',
        series: '{n} rêzeyê dewamkerdoxî'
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
      next: 'Bivîne ke dima çi şono'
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
      empty: 'Nika yew hackathon plan nêbîyo. Wazena yewe îdare bike? Qaîdeya #2 na ya.'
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
      rss: 'Yan zî bi <a>RSS</a> taqîb bike.'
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
      description: 'Happy Hacking Space, {city} de, Tirkîya de yew hackerspace yo ke qazanc nêwazeno, û koti ra yeno.'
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
      title: 'Merdimî',
      lead: '{count} dilxwazî ver bi klubanê ra şonê, cayî îdare kenê û Sêşemeyan dewam kenê. Seba ke înan rind nas bikerê, yew rîyî ser o vinde.',
      departments: {
        HQ: 'Merkez',
        HHSHD: 'Beşê Lîse',
        HHSCD: 'HHS Dicle'
      },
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
      outro: 'Tîya kes tayîn nêbîyo. Her yewî çîyêko ke lazim bî dî û kerd. Qaîdeya #2 na ya, û lîste akerde ya.'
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
  }
}

export default dict
