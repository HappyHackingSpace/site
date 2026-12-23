import type { PartialDict } from '../server'

const dict: PartialDict = {
  client: {
    nav: {
      events: 'Events',
      hackathons: 'Hackathons',
      workshops: 'Workshops',
      amas: 'AMAs',
      live: 'Live',
      visit: 'Besuch',
      projects: 'Projekte',
      blog: 'Blog',
      philosophy: 'Philosophie',
      culture: 'Kultur',
      stickers: 'Sticker',
      team: 'Leute',
      rules: 'Regeln',
      conduct: 'Verhaltenskodex',
      support: 'Unterstützen',
      contact: 'Kontakt',
      about: 'Über uns',
      aboutLegal: 'Über uns und Impressum',
      brand: 'Marke',
      security: 'Sicherheit',
      join: 'Mitmachen',
      home: 'Startseite von Happy Hacking Space',
      openMenu: 'Menü öffnen',
      closeMenu: 'Menü schließen',
      openTerminal: '$ Terminal öffnen',
      language: 'Sprache',
      groups: { happen: 'erleben', make: 'machen', belong: 'dazugehören', org: 'verein' },
      shop: 'Shop',
      clubs: 'Clubs',
      parents: 'Für Eltern',
      safety: 'Schutz und Sicherheit',
      philanthropy: 'Förderung',
      privacy: 'Datenschutz',
      terms: 'Nutzungsbedingungen'
    },
    terminal: {
      label: 'Terminal',
      close: 'esc zum Schließen',
      welcome: 'Happy Hacking Space, {city}. Tippe `help`.',
      help: {
        snow: 'das Winterthema ein- oder ausschalten',
        theme: 'Thema wechseln: main, winter, spring, summer, autumn oder auto',
        next: 'was diese Woche los ist',
        tools: 'unsere Tools, mit `man <tool>` für eins',
        rules: 'die Regeln, oder öffne Poster n',
        log: 'was Leute gerade auf GitHub machen, live',
        ls: 'alle Seiten; `open <page>` zum Hingehen',
        grep: 'Events, Beiträge, Projekte und Leute durchsuchen',
        issues: 'offene Aufgaben, die jeder übernehmen kann',
        join: 'reinkommen',
        stats: 'Zahlen, live',
        fortune: 'ein Satz von denen, die vor uns da waren',
        glider: 'das Hacker-Emblem',
        jazari: 'wer hier zuerst Maschinen programmiert hat',
        ctf: 'auf dieser Seite sind sechs Flags versteckt',
        mcp: 'verbinde deinen KI-Agenten mit dieser Seite',
        finger: 'die Blätter einer Person in der Eiche aufleuchten lassen',
        fox: 'finde den Fuchs am Tor'
      },
      log: { empty: 'Noch keine Aktivität geladen. Versuch es gleich nochmal.' },
      rules: { missing: 'Keine Regel {n}. Die Regeln gehen von {first} bis {last}.' },
      man: {
        missing: 'Kein Handbucheintrag für {name}. Versuch `tools`.',
        ask: 'Welche Handbuchseite willst du? Versuch `man vt`.',
        name: 'NAME',
        about: 'ÜBER',
        install: 'INSTALL',
        source: 'QUELLE',
        meaning: ', kurdisch für „{meaning}“'
      },
      join: { opening: 'Öffne {url}' },
      open: { missing: 'Keine solche Seite: {page}. Versuch {pages}.', none: '(keine)' },
      date: {
        base60: '{h};{m};{s} zur Basis 60, wie in Babylon geschrieben. Sieh es dir in Ton an:'
      },
      grep: {
        usage: 'Aufruf: grep <words>, zum Beispiel `grep git workshop`.',
        none: 'Nichts passt zu „{query}“.',
        down: 'Die Suche ist gerade nicht verfügbar.'
      },
      issues: {
        total: '{total} offene Issues, die noch niemand übernommen hat. Neueste einsteigerfreundliche zuerst:',
        howTo: 'Kommentiere, dass du dran bist, dann öffne einen Pull Request. Das ist Regel #2.',
        down: 'GitHub antwortet gerade nicht.'
      },
      mcp: { intro: 'Verbinde deinen Agenten mit dieser Seite:', then: 'Dann frag ihn, was diese Woche los ist.' },
      ctf: {
        intro: 'Auf dieser Website sind sechs Flags versteckt. Format: HHS{...}. Gefunden: {found} von {total}.',
        hints: {
          '1': 'Entwickler haben ihre Werkzeuge immer offen. Du solltest das auch.',
          '2': 'Robotern wird gesagt, wo sie nicht hindürfen. Lies, was man ihnen sagt.',
          '3': 'Frag den Space, ob er offen ist, und schau dann hinter den Body.'
        },
        submit: 'Reich eine mit `submit HHS{...}` ein. Alle sechs gefunden? Zeig es bei einem Treffen.'
      },
      submit: {
        usage: 'Aufruf: submit HHS{...}',
        https: 'Flags können nur über HTTPS geprüft werden.',
        wrong: 'Keine Flag. Hack weiter.',
        all: 'Richtig. Das sind alle {total}. Zeig es uns bei einem Treffen: Du hast dir einen Sticker verdient.',
        some: 'Richtig. {found} von {total} gefunden.'
      },
      finger: { usage: 'Aufruf: finger <github-login>', lighting: 'Die Blätter von {login} in der Eiche leuchten jetzt.' },
      whoami: 'Gast. Führ `join` aus, um das zu ändern.',
      stats: {
        events: '{n} Events seit 2022',
        merges: '{n} gemergte Pull Requests von Menschen',
        tools: '{n} Open-Source-Tools',
        stars: '{n} Sterne über alle unsere Repositories, live'
      },
      fortunes: {
        torvalds: { quote: 'Reden ist billig. Zeig mir den Code.', by: 'Linus Torvalds, 2000' },
        raymond: { quote: 'Veröffentliche früh. Veröffentliche oft.', by: 'Eric S. Raymond, The Cathedral and the Bazaar' },
        linusLaw: { quote: 'Bei genügend Augen sind alle Bugs flach.', by: 'Linus’ Gesetz, benannt von Eric S. Raymond' },
        kay: { quote: 'Die beste Art, die Zukunft vorherzusagen, ist, sie zu erfinden.', by: 'Alan Kay' },
        dijkstra: { quote: 'Einfachheit ist die Voraussetzung für Zuverlässigkeit.', by: 'Edsger W. Dijkstra' },
        knuth: { quote: 'Vorzeitige Optimierung ist die Wurzel allen Übels.', by: 'Donald Knuth' },
        babylon: { quote: 'Dies ist das Verfahren.', by: 'so enden die Algorithmen auf babylonischen Tontafeln, um 1800 v. Chr.' },
        mentor: { quote: 'Mein Verbrechen ist die Neugier.', by: 'The Mentor, Phrack #7, 1986' },
        blinkenlights: { quote: 'Zo relaxen und watschen der blinkenlichten.', by: 'Schild in einem Rechnerraum, frühe 1960er' },
        stallman: { quote: 'Mögest du fröhliches Hacken haben.', by: 'Richard Stallman, über den Abschiedsgruß, den er prägte' }
      },
      glider: {
        about: 'Der Glider aus Conways Spiel des Lebens, 2003 als Hacker-Emblem vorgeschlagen.',
        moves: 'Er bewegt sich alle vier Generationen eine Zelle diagonal. Zeichne auf dem Raster der Startseite deinen eigenen.',
        link: '/culture#emblem: die Geschichte, und ein Spielfeld zum Ausprobieren'
      },
      jazari: {
        line1: 'Ismail al-Dschazari diente dem Artuqidenhof in Amed. Sein Buch des Wissens',
        line2: 'von sinnreichen mechanischen Vorrichtungen wurde 1206 in Amed vollendet.',
        line3: 'Es erklärt, wie man 50 Maschinen baut. Ein Musikautomat spielte jeden Rhythmus,',
        line4: 'den man mit Stiften auf einer Walze setzte: wohl eine der ersten programmierbaren Maschinen.',
        line5: 'Open Source, vor 820 Jahren, in dieser Stadt.'
      },
      door: {
        unknown: 'Gerade kein Signal vom Türschloss.',
        stale: 'Das Schloss meldete zuletzt {state}. Seitdem nichts Neues.',
        staleOn: 'Das Schloss meldete zuletzt {state} am {date}. Seitdem nichts Neues.',
        open: 'Die Tür ist offen: Jemand ist im Space. Komm vorbei.',
        closed: 'Die Tür ist abgeschlossen. Gerade ist niemand da.'
      },
      fox: 'Der Fuchs wohnt am Tor der Altstadt, unten auf jeder Seite.',
      sudo: 'Regel #2 sagt: einfach machen. Aber nicht so.',
      notFound: '{cmd}: Befehl nicht gefunden. Tippe `help`.'
    },
    oak: {
      flatAria: 'Eine Eiche, gewachsen aus {weeks} Wochen HHS: ein Ast pro Projekt, ein Blatt pro gemergtem Pull Request.',
      now: 'jetzt',
      replay: 'die Wochen abspielen',
      arrowKeys: 'Pfeiltasten gehen auch',
      weekAria: 'Die Eiche in der Woche vom {week}',
      nowAria: 'Jetzt',
      noEvent: 'Kein Event in dieser Woche.',
      merged: '{n} gemergt.',
      findLeaves: 'finde deine Blätter',
      placeholder: 'dein GitHub-Benutzername',
      count: {
        leaves: { one: '1 Blatt', other: '{n} Blätter' },
        people: { one: '1 Person', other: '{n} Personen' },
        pullRequests: { one: '1 Pull Request', other: '{n} Pull Requests' },
        projects: { one: '1 Projekt', other: '{n} Projekte' }
      },
      repoLeaves: '<repo/>: {leaves} von {people} seit {since}. Sein Ast leuchtet.',
      repoEmpty: 'In {repo} wurde noch nichts gemergt.',
      mine: '<login/> hat seit {since} {leaves} an {repos} wachsen lassen. Sie leuchten.',
      moreRepos: '{repos} und {n} weitere',
      mineEmpty: 'Noch keine Blätter von {login}. Deins sprießt in der Woche, in der dein erster Pull Request gemergt wird. <a>Nimm dir was vor</a>',
      sprouted: 'gerade gesprossen: {who} {what} {repo}',
      hover: {
        weekOf: 'Woche vom {week}',
        merge: '{who} hat einen Pull Request in {repo} gemergt.',
        mergeFoot: 'ein Blatt, ein Merge. Klick, um das Projekt zu öffnen',
        repo: '{pullRequests} gemergt von {people} seit {since}.',
        repoFoot: 'ein Ast pro Projekt. Klick, um es zu öffnen',
        year: '{projects} hatten dieses Jahr ihren ersten Merge. Jedes ist ein Ast an diesem Hauptast.',
        yearFoot: 'ein Hauptast pro Jahr',
        series: '{count} Treffen seit {since}. Die Wurzel wächst nach jedem ein Stück.',
        seriesFoot: 'eine Wurzel pro Treffenreihe. Klick für Events',
        acorn: 'eine Eichel: ein {kind}. Klick, um es zu öffnen',
        acornKinds: { workshop: 'Workshop', hackathon: 'Hackathon', event: 'Vortrag oder einmaliges Event' },
        wood: 'Dieses Holz wuchs in der Woche vom {week}',
        woodEmpty: 'Der Stamm wird jede Woche dicker, mit oder ohne Events.',
        woodFoot: '{n} Wochen seit dem ersten Event'
      }
    },
    fox: {
      says: {
        open: 'Die Tür ist offen. Gerade ist jemand im Space.',
        locked: 'Die Tür ist zu, also mache ich ein Nickerchen. Komm zum nächsten Treffen.',
        unknown: 'Das Schloss hat sich länger nicht gemeldet, ich weiß also nicht, ob jemand da ist.',
        next: 'Als Nächstes: {title}, {when}.',
        merged: '{who} hat in {repo} gemergt.',
        mergedDetail: '{who} hat in {repo} gemergt: {detail}.',
        activity: '{who} {what} {repo}.',
        activityDetail: '{who} {what} {repo}: {detail}.',
        moon: 'Heute Nacht über den Mauern: {moon}, {lit}% beleuchtet.'
      },
      scene: {
        aria: '{city} bei Nacht: die Basaltmauern und das Tor, die Zehn-Augen-Brücke über den Tigris und der Mond heute Nacht, {moon}.',
        ariaOpen: '{city} bei Nacht: die Basaltmauern und das Tor, die Zehn-Augen-Brücke über den Tigris und der Mond heute Nacht, {moon}. Das Tor leuchtet, weil die Tür des Space offen ist.',
        wake: 'Weck den Fuchs',
        ask: 'Frag den Fuchs, was los ist',
        caption: '{city} heute Nacht, {moon}'
      },
      moon: {
        newMoon: 'Neumond',
        waxingCrescent: 'zunehmende Sichel',
        firstQuarter: 'erstes Viertel',
        waxingGibbous: 'zunehmender Mond',
        fullMoon: 'Vollmond',
        waningGibbous: 'abnehmender Mond',
        lastQuarter: 'letztes Viertel',
        waningCrescent: 'abnehmende Sichel'
      },
      rules: {
        zero: "Nach der Ernte ist das Feld voller Stoppeln. Ein Fuchs räumt ein Stück frei, und auf dem freien Boden kommt ein Trieb heraus.",
        excellent: 'Ein Fuchs geht zu einem Neuling, der allein sitzt, und setzt sich neben ihn.',
        doOcracy: 'In einer Mauer fehlt ein Stein. Ein Fuchs kommt und setzt ihn wieder ein, ohne jemanden zu fragen.',
        owing: 'Ein Fuchs schickt ein Raumschiff aus dem Spiel des Lebens über ein Spielfeld zu einem jüngeren Fuchs, der aufleuchtet, als es ankommt.'
      }
    },
    live: {
      line: '<who/> <what/> <repo/>',
      activity: {
        pushed: 'pushte nach',
        mergedPr: 'mergte einen Pull Request in',
        openedPr: 'öffnete einen Pull Request in',
        reviewedPr: 'reviewte einen Pull Request in',
        openedIssue: 'öffnete ein Issue in',
        closedIssue: 'schloss ein Issue in',
        commented: 'kommentierte in',
        starred: 'gab einen Stern an',
        forked: 'forkte',
        released: 'veröffentlichte ein Release von',
        created: 'erstellte'
      },
      ago: { s: 'vor {n} s', m: 'vor {n} min', h: 'vor {n} h', d: 'vor {n} T' },
      span: { s: '{n} s', m: '{n} min', h: '{n} h', d: '{n} T' },
      countdownDays: '{n} T',
      countdown: 'T-{time}',
      spanDays: '{d} T {h} h {m} min',
      spanHours: '{h} h {m} min {s} s',
      door: {
        states: { open: 'offen', closed: 'zu' },
        openText: 'Gerade ist jemand im Space.',
        closedText: 'Gerade ist niemand im Space.',
        unknownText: 'Der Türsensor meldet sich nicht.',
        staleText: 'Der Türsensor hat sich länger nicht gemeldet.',
        noSignal: 'Tür: kein Signal',
        lastSeen: 'Tür: zuletzt {state}',
        lastSeenOn: 'Tür: zuletzt {state} am {day}',
        state: 'Tür {state}',
        stateFor: 'Tür {state}, {span}'
      },
      cityTime: '{city} {time}',
      happeningNow: 'läuft gerade',
      happeningNowTitle: 'läuft gerade: {title}',
      nextIn: '{title} in <time/>',
      feedNote: 'live von GitHub, alle 30 s aktualisiert',
      board: {
        cityTime: 'Zeit in {city}',
        door: 'Tür',
        doorLastSeen: 'Tür, zuletzt {state} {day}',
        noSignal: 'kein Signal',
        nextEvent: 'nächstes Event',
        stars: 'Sterne, alle Repos'
      },
      stream: {
        streaming: 'jetzt live',
        checking: 'prüfe den Stream…',
        offAir: 'nicht auf Sendung',
        onAir: 'auf Sendung',
        onAirTitle: 'auf Sendung: {title}',
        watching: '{n} schauen zu',
        started: 'gestartet {ago}'
      }
    },
    home: {
      copy: { copy: 'Befehl kopieren', copied: 'Kopiert', copiedStatus: 'In die Zwischenablage kopiert' },
      board: { day: 'Tag', time: 'Zeit', event: 'Event', where: 'Ort', status: 'Status' },
      tool: { kurdishFor: 'Kurdisch für „{meaning}“' },
      drum: {
        voices: { lowDrum: 'tiefe Trommel', highDrum: 'hohe Trommel', harp: 'Harfe', flute: 'Flöte' },
        aria: 'Eine rotierende Stiftwalze, die vier Hebel anhebt',
        pegs: 'Stifte: vier Stimmen mal sechzehn Schritte',
        peg: '{voice}, Schritt {step}',
        play: 'Walze drehen',
        stop: 'Walze anhalten',
        clear: 'Alle Stifte ziehen',
        soundNote: 'Ton erst nach deinem Klick'
      }
    },
    life: {
      sandbox: {
        patterns: {
          glider: 'Glider',
          gun: 'Glider-Kanone',
          rPentomino: 'R-Pentomino',
          acorn: 'Eichel'
        },
        notes: {
          glider: 'Das Hacker-Emblem. Fünf Zellen, die ewig weiterlaufen.',
          gun: 'Gospers Kanone, 1970: das erste gefundene Muster, das ewig wächst. Sie feuert alle 30 Generationen einen Glider ab.',
          rPentomino: 'Fünf Zellen, die 1.103 Generationen lang chaotisch bleiben.',
          acorn: 'Sieben Zellen, die 5.206 Generationen brauchen, bis sie zur Ruhe kommen.'
        },
        status: 'Gen. {gen} / {alive} lebendig',
        board: 'Spielfeld des Spiels des Lebens, {alive} lebende Zellen. Klick auf Zellen, um sie umzuschalten.',
        run: 'Start',
        pause: 'Pause',
        step: 'Schritt',
        clear: 'Leeren',
        draw: 'Klick oder zieh auf dem Spielfeld, um zu zeichnen.'
      },
      decay: {
        generation: 'Generation {n}',
        alive: '{n} Zellen lebendig',
        reseed: 'neu aussäen'
      },
      clock: {
        label: '{h} Stunden, {m} Minuten, {s} Sekunden zur Basis 60',
        caption:
          'Die Uhrzeit in {city} gerade jetzt, Stunden, Minuten und Sekunden, so geschrieben, wie ein babylonischer Schreiber Zahlen schrieb. Eine Null ist eine Lücke: Ihr Platzhalterzeichen kam erst später.'
      }
    },
    events: {
      search: {
        label: 'Alle Events durchsuchen',
        noHits: 'Kein Event erwähnt „{q}“.'
      },
      archive: {
        cell: '{titles}, Woche {week} von {year}',
        empty: 'Zeig auf eine leuchtende Zelle.',
        months: { jan: 'jan', feb: 'feb', mar: 'mär', apr: 'apr', may: 'mai', jun: 'jun', jul: 'jul', aug: 'aug', sep: 'sep', oct: 'okt', nov: 'nov', dec: 'dez' }
      }
    },
    misc: {
      snow: {
        started: 'Lass es schneien.',
        stopped: 'Der Schnee ist auf der ganzen Seite aus. `snow` holt ihn zurück.'
      },
      theme: 'Thema: {theme}. Wechseln mit `theme main`, `theme winter`, `theme spring`, `theme summer`, `theme autumn` oder `theme auto`.',
      newsletter: {
        name: 'Name',
        namePlaceholder: 'Dein Name',
        email: 'E-Mail',
        submit: 'Anmelden',
        sending: 'Wird angemeldet',
        done: 'Du bist auf der Liste. Bis bald im Posteingang.',
        failed: 'Anmeldung fehlgeschlagen. Versuch es später nochmal.',
        unavailable: 'Der Newsletter ist noch nicht eingerichtet.',
        rateLimited: 'Zu viele Versuche. Warte ein paar Minuten.',
        badEmail: 'Diese E-Mail-Adresse sieht nicht richtig aus.',
        noName: 'Bitte schreib deinen Namen.',
        emailPlaceholder: "Deine E-Mail-Adresse",
        note: "Jederzeit abbestellbar. Wie wir mit deiner Adresse umgehen: {privacy}.",
        privacy: "Datenschutzerklärung"
      },
      video: {
        play: '{title} abspielen'
      }
    },
    shop: {
      products: {
        pixelated: 'Pixelated',
        believeIt: 'Believe it',
        frenz: 'Frenz',
        fanta: 'Fanta, HHS-Edition',
        minecraft: 'Minecraft, HHS-Edition',
        pack: 'Sticker-Pack'
      },
      priceSoon: 'Preis folgt',
      add: 'In den Warenkorb',
      addNamed: '{name} in den Warenkorb legen',
      inCart: 'im Warenkorb: {n}',
      cart: {
        title: 'Warenkorb',
        empty: 'Noch nichts drin. Such dir einen Sticker aus.',
        count: 'Artikel: {n}',
        more: 'Noch ein {name}',
        less: 'Ein {name} weniger',
        remove: '{name} entfernen',
        max: 'Höchstens {n} von jedem.',
        total: 'Summe',
        totalLater: 'Die Summe steht fest, sobald Zahlungen möglich sind.',
        clear: 'Warenkorb leeren',
        added: '{name} hinzugefügt. Artikel im Warenkorb: {n}.',
        changed: '{name}: {n} im Warenkorb.',
        removed: '{name} entfernt.',
        cleared: 'Der Warenkorb ist leer.'
      },
      checkout: {
        button: 'Zur Kasse',
        sending: 'Weiter zur Kasse...',
        paymentsClosed:
          'Zahlungen sind noch nicht möglich. Bis dahin <meetup>hol dir deine Sticker bei einem Treffen ab</meetup> oder schreib an <mail>{email}</mail>, was in deinem Warenkorb liegt.',
        notPriced: 'Für manche davon gibt es noch keinen Preis, deshalb kann man sie nicht online bezahlen. Schreib an {email}, und wir klären das.',
        badCart: 'Der Warenkorb konnte nicht gelesen werden. Leere ihn und versuch es noch einmal.',
        unknownItem: 'Etwas im Warenkorb gibt es im Shop nicht mehr. Entferne es und versuch es noch einmal.',
        badQuantity: 'Jeder Artikel kann 1 bis {max} Mal bestellt werden.',
        tooManyItems: 'Das sind zu viele Positionen für eine Bestellung.',
        soldOut: 'Etwas im Warenkorb ist ausverkauft. Entferne es und versuch es noch einmal.',
        failed: 'Der Bezahlvorgang ist nicht gestartet. Versuch es noch einmal oder schreib an {email}.'
      }
    }
  },
  common: {
    voices: "In ihren eigenen Worten",
    skip: 'Zum Inhalt springen',
    siteDescription: 'Ein gemeinnütziger Hackerspace in {city}. Open-Source-Sicherheitstools, Events, Hackathons und Workshops, offen für alle, die lernen wollen.',
    footer: {
      identity: '{publicName} ist der öffentliche Name von {legalName}, einem eingetragenen gemeinnützigen Verein ({registry}).',
      sitemap: 'Sitemap',
      emblem: 'Das Hacker-Emblem',
      signoff: 'Happy hacking.'
    },
    notFound: {
      title: 'Diese Seite ist ausgestorben.',
      body: 'Im Spiel des Lebens enden die meisten Muster so. Was hier gelebt hat, ist umgezogen oder hat nie existiert. Versuch das Terminal, oder geh dorthin zurück, wo noch etwas lebt.',
      home: 'Zur Startseite',
      terminal: 'Terminal öffnen',
      error: 'cd: Datei oder Verzeichnis nicht gefunden'
    }
  },
  home: {
    status: { today: 'heute', tomorrow: 'morgen', inDays: 'in {n} Tagen' },
    hero: {
      lede: 'Wir sind Hacker aus Mesopotamien und Umgebung, die zusammen hacken. Offener Code, offene Türen, jede Woche in {city}.',
      join: 'Mach mit',
      oak: 'Diese Eiche sind {weeks} Wochen HHS, gewachsen aus den Aufzeichnungen. Jeder der {merges} gemergten Pull Requests ist ein Blätterbüschel in Form eines <pattern/> am Ast seines Projekts. Jedes Jahr ist ein Hauptast, jede Treffenreihe eine Wurzel, und jeder Workshop, jeder Hackathon und jeder Vortrag eine Eichel am Boden. Fahr über etwas, um zu sehen, was es ist. Neue Merges sprießen, während du zuschaust.'
    },
    departures: {
      title: 'Jede Woche fährt etwas ab.',
      lede: 'Treffen in Cafés in {city}, Vorträge online, Workshops, die jeder halten kann. Such dir eins aus und komm hin. Niemand prüft, was du kannst.',
      all: 'Alle {count} Events seit {year}'
    },
    jazari: {
      kicker: 'Amed, 1206',
      title: 'Jemand in dieser Stadt hat vor 820 Jahren eine Maschine programmiert.',
      p1: 'Ismail al-Dschazari diente dem Artuqidenhof in Amed. 1206 vollendete er in Amed das <em>Buch des Wissens von sinnreichen mechanischen Vorrichtungen</em>: fünfzig Maschinen, jede mit einer Bauanleitung.',
      p2: 'Eine davon war eine Kapelle automatischer Musiker. Stifte auf einer drehenden Walze hoben Hebel, die sie spielen ließen, also änderte sich die Musik, wenn man die Stifte umsteckte. Sie ist wohl eine der ersten programmierbaren Maschinen, und er schrieb auf, wie sie funktioniert, damit jeder sie bauen kann.',
      try: 'Steck die Stifte um und dreh die Walze.'
    },
    tools: {
      title: 'Wir bauen die Tools, mit denen wir selbst lernen wollten, offen.',
      stars: '<count/> Sterne über alle unsere Repositories, live gezählt.',
      more: 'Alle {count} auf GitHub',
      patternHint: 'Jedes Muster entsteht aus dem Namen des Tools. Fahr drüber, um es laufen zu lassen.',
      agentTitle: 'Dein Agent kann sie auch benutzen.',
      agentBody: 'Jedes Tool gibt es als Skill für Claude Code, Codex und Gemini CLI. Maschinen bekommen außerdem <llms/>, <ics/> und <spaceapi/>.',
      mcpHint: 'Die zweite Zeile verbindet deinen Agenten mit dieser Seite: Frag ihn, was diese Woche los ist oder ob der Space offen ist.',
      skills: 'So funktionieren die Skills'
    },
    rules: {
      title: 'Drei Regeln. Alles andere entscheiden die, die auftauchen.'
    },
    photos: {
      wall: 'Alle, die auf GitHub zu Happy Hacking Space beigetragen haben, rund um das HHS-Smiley'
    },
    kinds: {
      title: 'Neben den wöchentlichen Treffen.',
      hackathons: { label: 'Hackathons', body: 'Ein Wochenende und ein Problem aus dieser Stadt.' },
      workshops: { label: 'Workshops', body: 'KI, Git, 3D-Druck, Elektronik, gehalten von Mitgliedern.' },
      events: { label: 'Events', body: 'Clubs, Vorträge, Treffen und Open-Source-Tage, alle festgehalten.' },
      amas: { label: 'AMAs', body: 'Leute, die wir schon immer fragen wollten, antworten live.' },
      posts: { label: 'Beiträge', body: 'Was Mitglieder gebaut und gelernt haben, aufgeschrieben.' }
    },
    cta: {
      title: 'Komm einmal vorbei.',
      body: 'Das ist die ganze Bewerbung. Tritt der Community auf WhatsApp bei, um vom nächsten Treffen zu erfahren, und sag dann Hallo. Gerade um Anfänger geht es.',
      join: 'Der Community beitreten',
      github: 'Auf GitHub anfangen'
    },
    activity: {
      label: '{total} Pull Requests, von Menschen gemergt in den letzten {weeks} Wochen',
      day: '{date}: {count} gemergt',
      caption: '{total} Pull Requests, von Menschen gemergt in {weeks} Wochen. Ein Quadrat, ein Tag.'
    },
    patterns: {
      merge: { name: 'Glider', meaning: 'ein gemergter Pull Request. Das Hacker-Emblem: klein, und es bleibt in Bewegung.' },
      meetup: { name: 'Blinker', meaning: 'ein wöchentliches Treffen. Periode zwei: Es kommt immer wieder, immer am selben Ort.' },
      workshop: { name: 'Raumschiff', meaning: 'ein Workshop. Er trägt etwas ans andere Ende des Universums.' },
      hackathon: { name: 'R-Pentomino', meaning: 'ein Hackathon. Fünf Zellen, die 1.103 Generationen lang chaotisch bleiben.' },
      event: { name: 'Pi-Heptomino', meaning: 'ein Vortrag, AMA oder einmaliges Event. Es wächst zu etwas Größerem heran, als es angefangen hat.' }
    }
  },
  culture: {
    metaTitle: 'Kultur',
    metaDescription: 'Das Hacker-Emblem, die Hackerethik und die lange Reihe von Tüftlern in Mesopotamien, zu der Happy Hacking Space gehört.',
    title: 'Hackerkultur',
    lead: 'Hackerspaces haben nicht mit uns angefangen, und Hacken nicht mit Computern. Das ist die Tradition, in der wir stehen, und das sind die Symbole, die wir tragen.',
    chapters: 'Kapitel',
    chapter: 'Kapitel {n}',
    gliderLabel: 'Das Hacker-Emblem, ein Glider',
    lineage: {
      procedure: 'Babylonische Schreiber schreiben Schritt-für-Schritt-Verfahren auf Ton und beenden sie mit „Dies ist das Verfahren.“',
      jazari: 'In Amed vollendet al-Dschazari ein Buch über fünfzig Maschinen und wie man sie baut.',
      hack: 'Das Wort „hacking“ taucht in den Protokollen des Tech Model Railroad Club am MIT auf. Es bedeutet Tüfteln.',
      life: 'Conways Spiel des Lebens wird veröffentlicht. Fünf seiner Zellen werden zu einem Glider.',
      ethic: 'Steven Levy schreibt die Hackerethik auf. Der Chaos Computer Club ergänzt zwei Sätze über Daten.',
      emblem: 'Eric S. Raymond schlägt den Glider als Hacker-Emblem vor.',
      spaces: 'Auf dem 24. Chaos Communication Congress werden die Hackerspace Design Patterns vorgestellt.'
    },
    emblem: {
      kicker: 'das Hacker-Emblem',
      title: 'Fünf Zellen, die ewig weiterlaufen.',
      p1: '1970 stellte Martin Gardners Kolumne im <em>Scientific American</em> John Conways Spiel des Lebens vor: ein Raster, in dem jede Zelle lebt oder stirbt, je nachdem, wie viele Nachbarn sie hat. Zwei Regeln, kein Spieler, endloses Verhalten.',
      p2: 'Eine Form, der Glider, bewegt sich alle vier Generationen eine Zelle diagonal, für immer. 2003 schlug Eric S. Raymond ihn als Hacker-Emblem vor: Das Spiel des Lebens entstand etwa zur selben Zeit wie das Internet und Unix, und der Glider steht für das, was Hacker an allen dreien schön finden. Einfache Regeln, überraschende Ergebnisse.',
      p3: 'Er gehört niemandem. Jeder, der die Kultur teilt, darf ihn benutzen, mit einer Bedingung, die Raymond klar formuliert hat: Er steht für Menschen, die bauen, nicht für Menschen, die einbrechen. Du findest ihn am Ende der Überschrift unserer Startseite.',
      p4: 'Lass das Spielfeld laufen. Dann lade die Glider-Kanone und sieh zu, wie das Emblem geboren wird.'
    },
    jazari: {
      kicker: 'amid, 1206',
      title: 'Die erste programmierbare Maschine in dieser Stadt.',
      p1: 'Ismail al-Dschazari diente dem Artuqidenhof in Amed etwa fünfundzwanzig Jahre lang. Sein <em>Buch des Wissens von sinnreichen mechanischen Vorrichtungen</em> wurde 1206 in Amed vollendet. Es beschreibt fünfzig Maschinen, von Wasseruhren bis zu Automaten, jede mit einer Anleitung, damit jemand anderes sie bauen kann.',
      p2: 'Eine Maschine war ein Boot mit automatischen Musikern. Stifte auf einer drehenden Walze hoben Hebel, die sie spielen ließen, also änderte sich der Rhythmus, wenn man die Stifte umsteckte. Sie ist wohl eine der ersten programmierbaren Maschinen. Dass er veröffentlichte, wie sie funktioniert, erkennen wir am meisten wieder.'
    },
    procedure: {
      kicker: 'um 1800 v. Chr.',
      title: '„Dies ist das Verfahren.“',
      p1: 'Flussabwärts an Tigris und Euphrat lösten babylonische Schreiber Aufgaben auf Tontafeln, Schritt für Schritt, zur Basis 60. Viele enden mit demselben Satz: „Dies ist das Verfahren.“ 1972 las Donald Knuth sie als Algorithmen, allgemeine Methoden, aufgeschrieben, damit jeder ihnen folgen kann.',
      p2: 'Die Basis 60 trägst du immer noch am Handgelenk: sechzig Sekunden, sechzig Minuten. Mesopotamien schreibt schon eine Weile Verfahren auf.'
    },
    hack: {
      kicker: '1955',
      title: 'Hacken hieß Tüfteln. Das tut es immer noch.',
      p1: 'Das Wort taucht zuerst am 5. April 1955 in den Protokollen des Tech Model Railroad Club am MIT auf: Wer „an der elektrischen Anlage arbeitet oder hackt“, soll vorher den Strom abschalten. Ein Hack war eine clevere, verspielte Arbeit.',
      p2: 'Diese Bedeutung steckt in unserem Namen. Wenn wir happy hacking sagen, meinen wir: etwas auseinandernehmen, um zu sehen, wie es funktioniert, und es besser wieder zusammensetzen. Richard Stallman sagt, er habe „happy hacking“ als Abschiedsgruß geprägt: Mögest du fröhliches Hacken haben.'
    },
    ethic: {
      kicker: '1984',
      title: 'Die Hackerethik.',
      p1: 'Steven Levy schrieb auf, woran die ersten Hacker glaubten: Der Zugang zu allem, was dir zeigt, wie die Welt funktioniert, sollte unbegrenzt sein, Informationen sollten frei sein, beurteile Leute nach ihrem Hacken und nach nichts anderem, und Computer können Kunst schaffen und Leben verändern. Der Chaos Computer Club ergänzte zwei Sätze: Mülle nicht in den Daten anderer Leute, und öffentliche Daten nützen, private Daten schützen.',
      p2: 'Unsere <a>drei Regeln</a> bauen darauf auf, und dort steht auch die ganze Ethik.'
    },
    spaces: {
      kicker: '2007',
      title: 'Hackerspaces als Muster.',
      p1: 'Auf dem 24. Chaos Communication Congress in Berlin stellten Jens Ohlig und Lars Weiler die Hackerspace Design Patterns vor: wie man einen Space nachhaltig, unabhängig, regelmäßig und kreativ chaotisch hält. Danach eröffneten Spaces auf der ganzen Welt.',
      p2: '„Be excellent to each other“ und Do-ocracy stammen aus derselben Tradition, über Spaces wie Noisebridge. HHS ist der Space in {city}, und das <a>regelmäßige wöchentliche Treffen</a> ist das Muster, an das wir uns halten.'
    },
    hhs: {
      title: "Happy Hacking Space, zwischen zwei Flüssen.",
      p1: "Unser erstes Event fand {year} in {city} statt. {count} Events später machen immer noch die Meetups, Workshops, AMAs und Hackathons, die auftauchen und anpacken.",
      p2: "Unser Teil der Linie, Event für Event, steht auf der <a>Über-uns-Seite</a>. Der nächste Eintrag gehört dir."
    },
    eras: {
      tape: { read: "Lochstreifen, seitlich scrollen", chart: "So liest man die Löcher", caption: "Hätte es HHS 1955 gegeben, hätte ein Fernschreiber das Treffen so angekündigt: fünf Löcher pro Buchstabe. Zeig auf den Streifen, um ihn zu lesen. Nach der Nachricht geht der Streifen weiter, und für den Rest reicht die Tabelle." },
      bbs: { dial: "Einwählen", hangup: "Auflegen", mute: "Ohne Ton", caption: "1984 hättest du dich bei HHS eingewählt. Drück auf Einwählen und tipp dann HELP.", prompt: ">" },
      wiki: { caption: "Unsere Seite, wie sie 2007 in einem Hackerspace-Wiki ausgesehen hätte. Alles darin stimmt. Wikis haben auch Dinge aufbewahrt, die die Seite nicht zeigte." },
      now: { door: "Tür", open: "offen", closed: "zu", unknown: "kein Signal", next: "Nächstes Event", none: "nichts geplant", merges: "Diese Woche gemergt", flag: "Die heutige Flag steht nicht auf der Seite. Frag die Tür, im Format, das jeder Hackerspace spricht.", caption: "Und heute, live. Ganz ohne Epoche." }
    }
  },
  rules: {
    zero: { title: "Ein Leben aus Pirêze lässt sich nicht aufrichtig leben", meaning: "„Pirêze hayat doxrî yaşanmaz.“ Pirêze sind die Stoppeln, die nach der Ernte auf dem Feld bleiben. In Amed heißt das Wort auch Lüge.", body: "Solange die Stoppeln den Boden bedecken, kann nichts Neues wachsen. Räum sie zuerst ab: Sag, was wahr ist, über den Code, übereinander und über diese Stadt. Die anderen drei Regeln stehen auf diesem Boden.", read: "Den Essay lesen" },
    items: {
      '1': {
        title: 'Seid exzellent zueinander',
        body: 'Alles andere baut darauf auf. Streitet über Code, nie über Menschen. Hilf Neuen so, wie dir einmal jemand geholfen hat.'
      },
      '2': {
        title: 'Do-ocracy',
        body: 'Wenn du willst, dass etwas passiert, mach es. Niemand braucht eine Erlaubnis, um das Kaputte zu reparieren, das Projekt zu starten oder das Event zu machen. Aber denk dabei an Regel #1.'
      },
      '3': {
        title: 'Wissen verpflichtet',
        body: 'Was du weißt, gehört nicht dir allein. Halte den Workshop, schreib die README, beantworte die Frage, die du selbst mal hattest.'
      }
    },
    index: {
      metaTitle: 'Regeln',
      metaDescription: 'Die drei Regeln von Happy Hacking Space und die Hackerethik, aus der sie kommen.',
      title: 'Drei Regeln',
      lead: 'Das Regelwerk ist absichtlich kurz. Merk dir diese, und du weißt, wie es hier läuft.',
      ruleLabel: 'Regel {n}: ',
      poster: 'Poster öffnen und ausdrucken',
      originTitle: 'Woher die Regeln kommen',
      origin:
        '„Be excellent to each other“ und Do-ocracy sind seit Jahren die Art, wie Hackerspaces wie Noisebridge funktionieren. Darunter liegt die ältere Hackerethik: Steven Levy schrieb sie 1984 auf, und der Chaos Computer Club ergänzte zwei Sätze über Daten, die für einen Space, der Sicherheitstools baut, noch wichtiger sind.',
      originLink: 'die Geschichte dahinter'
    },
    ethic: {
      access: 'Der Zugang zu Computern und allem, was einem zeigen kann, wie die Welt funktioniert, sollte unbegrenzt und vollständig sein.',
      information: 'Alle Informationen müssen frei sein.',
      authority: 'Misstraue Autoritäten, fördere Dezentralisierung.',
      judged: 'Beurteile Hacker nach dem, was sie tun, und nicht nach Abschlüssen, Alter, Herkunft oder Stellung.',
      art: 'Man kann mit einem Computer Kunst und Schönheit schaffen.',
      better: 'Computer können dein Leben zum Besseren verändern.',
      litter: 'Mülle nicht in den Daten anderer Leute.',
      publicData: 'Öffentliche Daten nützen, private Daten schützen.'
    },
    poster: {
      metaTitle: 'Regel #{n}: {title}',
      kicker: 'Happy Hacking Space, Regel',
      tagline: 'Ein Gemeinschaftsort für<br/>Hacker, Bastler, Entdecker',
      print: 'Dieses Poster drucken'
    }
  },
  events: {
    index: {
      metaDescription: 'Treffen, Workshops und Vorträge von Happy Hacking Space in {city} und online.',
      title: 'Events',
      lead: '{count} Events seit {since}. Offen für alle. Zeiten in Ortszeit {city}, UTC+3.',
      subscribe: '+ im Kalender abonnieren',
      departing: 'Bald geht’s los',
      status: { today: 'heute', tomorrow: 'morgen', inDays: 'in {n} Tagen' },
      archiveTitle: 'Jedes Event, das wir gemacht haben',
      archiveLead: 'Eine Zeile pro Jahr, eine Zelle pro Woche. Hellere Zellen hatten mehr als ein Event.',
      wall: {
        title: 'Die Plakatwand',
        lead: '{posters} Plakate haben {events} Events angekündigt. Zeig auf eines, um es zu sehen; die Zahl sagt, wie viele Events es angekündigt hat.'
      },
      glossary: {
        title: 'Wörter, die wir benutzen',
        lead: 'Abkürzungen aus unseren Chats und Beiträgen.',
        items: {
          hhs: '<b>HHS</b>: Happy Hacking Space, also wir.',
          weekly: '<b>Weekly</b>: HHS Weekly, unser wöchentliches Treffen im Space.',
          hhh: '<b>HHH</b>: Happy Hacker Hour, unser monatliches Abendtreffen in einem Café.',
          at: '<b>@Ort</b>: wo jemand gerade ist. „@nevada“ heißt im Nevada, einem Café in {city}.'
        }
      },
      years: 'Jahre',
      year: {
        summary: '{events}, {oneOffs}',
        summaryWithSeries: '{events}, {oneOffs}, {series}',
        eventsOne: '{n} Event',
        eventsOther: '{n} Events',
        oneOffs: '{n} einmalig',
        series: '{n} Reihen'
      }
    },
    detail: {
      departed: 'abgefahren {day}',
      canceled: 'abgesagt {day}',
      departing: 'Abfahrt {day}',
      seriesNumber: 'Nummer {n} dieses Events im Archiv',
      time: '{year}, {start} bis {end} Uhr, Ortszeit {city}',
      canceledNote: 'Dieses Event wurde abgesagt.',
      where: 'Ort',
      directions: 'Wegbeschreibung',
      repeats: 'wiederholt sich',
      hostedBy: 'organisiert von',
      attend: 'Tritt der Community bei, um teilzunehmen',
      addToCalendar: 'Zum Kalender hinzufügen',
      next: 'Sieh, was als Nächstes abfährt',
      recording: { label: 'Aufzeichnung abspielen', note: 'lädt den YouTube-Player' }
    },
    collection: {
      comingUp: 'Demnächst',
      past: 'Vergangen'
    },
    hackathons: {
      metaDescription: 'Hackathons und Code Jams von Happy Hacking Space in {city}.',
      title: 'Hackathons',
      lead: 'Ein Wochenende, ein Problem aus dieser Stadt und ein Raum voller Leute, die beschließen, die Lösung zu bauen. Kulturerbe, Verkehr, Code Jams.',
      guide: 'unser Leitfaden, um einen zu gewinnen',
      empty: 'Gerade ist kein Hackathon geplant. Willst du einen machen? Das ist Regel #2.',
      partners: {
        title: 'Mit Partnern organisiert',
        lead: 'Weltweite Hackathons mit einer Ausgabe in {city}, gemeinsam mit anderen.',
        spaceApps2026: 'Zwei Tage, kostenlos, mit den offenen Daten der NASA. Ein Mitglied war im zweiten Jahr Local Lead, HHS war lokaler Organisationspartner, Mentoren und Jury kamen aus der Community.',
        spaceApps2025: 'HHS-Mitglieder im Orga-Team, als Mentoren der Teams und in der Jury.',
        daydream2025: 'Die lokale Ausgabe von Daydream, dem weltweiten Game Jam für Jugendliche. 24 Stunden, fünf Spiele.'
      }
    },
    workshops: {
      metaDescription: 'Praxisnahe Workshops bei Happy Hacking Space: KI, Git, 3D-Druck, Elektronik und mehr.',
      title: 'Workshops',
      lead: 'KI für Kinder und für Frauen, Git wie ein Pirat, 3D-Druck, Pixel Art, Elektroniklabore. Jeder Workshop wird von einem Mitglied gehalten, das es selbst zuerst gelernt hat. Wissen verpflichtet.',
      empty: 'Gerade ist kein Workshop geplant. Du kannst etwas, das sich zu lehren lohnt? Mach einen.'
    },
    amas: {
      metaTitle: 'AMAs',
      metaDescription: 'Ask-me-anything-Runden mit Leuten, mit denen die Community reden wollte.',
      title: 'Ask me anything',
      lead: 'Wir rufen jemanden an, mit dem wir schon immer reden wollten, und die ganze Community stellt live Fragen.',
      empty: 'Gerade ist kein AMA geplant. Wen sollen wir als Nächstes anrufen? Sag es uns in der Community.'
    }
  },
  visit: {
    metaTitle: 'Besuch',
    metaDescription: 'Dein erster Besuch bei Happy Hacking Space in {city}: wann, wo und was du mitbringen solltest.',
    title: 'Dein erster Besuch',
    lead: 'Es gibt keine Bewerbung und keine Gebühr. Such dir ein Event aus, komm hin, sag, dass du zum ersten Mal da bist. Jemand zeigt dir alles.',
    when: 'wann',
    directionsTo: 'Wegbeschreibung zu {place}',
    fallback: 'HHS Weekly, jeden Dienstag um 19:00.',
    where: 'wo',
    directions: 'Route anzeigen',
    elsewhere: 'Manche Events finden in Cafés oder online statt. Auf jeder Eventseite steht, wo.',
    bring: {
      label: 'mitbringen',
      curiosity: 'Neugier.',
      laptop: 'Einen Laptop, wenn du einen hast. Wenn nicht, komm trotzdem.',
      question: 'Eine Frage, bei der du feststeckst.'
    },
    steps: {
      join: { title: 'Tritt der Community bei', body: 'In der WhatsApp-Community wird jedes Event angekündigt.' },
      pick: { title: 'Such dir ein Event aus', body: 'HHS Weekly am Dienstag ist der einfachste Einstieg.' },
      show: { title: 'Komm vorbei', body: 'Sag, dass du zum ersten Mal da bist. Lies auf dem Weg die drei Regeln.' },
      act: { title: 'Mach was', body: 'Fix einen Bug, stell eine Frage, bring anderen bei, was du kannst. Das ist Mitgliedschaft.' }
    },
    contact: {
      title: 'Schreib uns vorher',
      body: 'Fragen vor deinem Besuch, ein Vortrag, den du halten willst, oder eine Schulklasse, die du mitbringen möchtest: Schreib an <a>{email}</a>.'
    }
  },
  blog: {
    index: {
      metaDescription: 'Texte aus der Community von Happy Hacking Space.',
      title: 'Blog',
      lead: 'Mitglieder schreiben auf, was sie gebaut und gelernt haben. Wissen verpflichtet.',
      newsletterTitle: 'Der Newsletter',
      newsletterLead: 'Neue Beiträge, kommende Events und was erschienen ist, etwa einmal im Monat.',
      rss: 'Oder folge uns per <a>RSS</a>.',
      all: 'Alle',
      topics: 'Themen',
      topicNames: { security: "Sicherheit", ai: "KI und Daten", code: "Code", opensource: "Open Source", community: "Community", ideas: "Ideen" },
      search: "Beiträge durchsuchen",
      language: "Sprache",
      page: "Seite {n} von {total}",
      empty: "Keine passenden Beiträge.",
      clear: "Filter zurücksetzen"
    },
    post: {
      author: "Autor",
      topics: "Themen",
      published: "Veröffentlicht",
      minutes: "{n} Min. Lesezeit",
      tree: "Inhalt",
      newer: "Neuer",
      older: "Älter",
      writeTitle: "Für den Blog schreiben",
      writeBody: "Jede und jeder kann einen Beitrag schicken: einen Bericht, eine Lab-Lösung, einen Vortrag, einen Essay. Füll das Formular auf GitHub aus; jemand aus dem Team liest ihn, dann erscheint er hier.",
      writeCta: "Beitrag schicken"
    },
    philosophy: {
      metaTitle: 'Philosophie',
      metaDescription: 'Am besten sind wir, wenn wir hacken, basteln, entdecken.',
      title: 'Hacken. Basteln. Entdecken.',
      quote: 'Hacken heißt, mit spielerischem Geist die Grenzen des Möglichen zu erkunden. Tätigkeiten, die spielerische Intelligenz zeigen, haben Hack-Value.',
      origin: 'woher das kommt'
    }
  },
  media: {
    live: {
      metaTitle: 'Live',
      metaDescription: 'Der Livestream von Happy Hacking Space und die Aufzeichnungen.',
      title: 'Gerade jetzt',
      lead: 'Alles auf dieser Seite aktualisiert sich von selbst: die Tür, die Uhr, das nächste Event und jeder Push, jedes Review und jeder Merge, sobald er ankommt.',
      onAir: 'Auf Sendung',
      stream: {
        title: 'Livestream von Happy Hacking Space',
        label: 'Stream laden',
        note: 'lädt den Kick-Player, der eigene Cookies setzt'
      },
      statusNote: 'Der Status oben wird alle 30 Sekunden bei Kick abgefragt. Wenn nicht gesendet wird, zeigt der Countdown, wann das nächste Event beginnt.',
      onGithub: 'Auf GitHub',
      recordings: 'Aufzeichnungen',
      recordingsLead: 'Die neuesten Uploads aus dem Kanal der Community, direkt aus seinem Feed.',
      subscribe: 'Auf YouTube abonnieren',
      viewsOne: '{n} Aufruf',
      viewsOther: '{n} Aufrufe',
      short: 'Short',
      from: 'Aus {title}'
    },
    stickers: {
      title: 'Sticker',
      metaDescription: 'Sticker von Happy Hacking Space.',
      lead: 'Bei einem Treffen ist jeder Laptop damit beklebt. Komm zu einem und nimm dir ein paar mit. Fahr drüber, um sie abzuziehen.',
      names: {
        pixelated: 'Verpixelt',
        believeIt: 'Glaub dran',
        frenz: 'Frenz',
        fanta: 'Fanta, HHS-Edition',
        minecraft: 'Minecraft, HHS-Edition'
      }
    }
  },
  about: {
    meta: {
      title: 'Über uns',
      description: 'Happy Hacking Space ist ein gemeinnütziger Hackerspace in {city}, und das ist seine Herkunft.'
    },
    header: {
      title: 'Ein Zuhause für Hacker in Mesopotamien',
      lead: 'Hacker, Bastler und Entdecker, die in {city} und online zusammen Dinge bauen. Hier steht, was wir mit Hacken meinen und woher es kommt.'
    },
    hacking: {
      title: 'Was wir mit Hacken meinen',
      body: 'Mit spielerischem Geist die Ränder des Möglichen erkunden. Dinge auseinandernehmen, um zu sehen, wie sie funktionieren, das bauen, wonach niemand gefragt hat, und teilen, was man gelernt hat. Das Wort entstand 1955 an einer Modelleisenbahn, und hier bedeutet es immer noch genau das.',
      activities: {
        weekly: 'HHS Weekly, jeden Dienstag um 19:00, im Space und online.',
        fridays: 'Open Source Fridays, an denen wir uns ein Projekt vornehmen und liefern.',
        workshops: 'Workshops zu Git, Docker, 3D-Druck, KI und Elektronik.',
        clubs: 'Clubs für Bücher, Spiele, Sport, Englisch und Wettbewerbsprogrammierung.',
        tools: 'Open-Source-Sicherheitstools, gebaut und gepflegt von Mitgliedern.'
      }
    },
    lineage: {
      title: 'Die Ahnenreihe',
      hint: 'Scroll seitwärts. Jeder Eintrag öffnet seine Geschichte.',
      milestones: {
        first: 'Happy Hacking Space macht sein erstes Event.',
        workshop: 'Der erste Workshop: Ein Mitglied bringt bei, was es kann.',
        ama: 'Das erste AMA: Jemand, den wir fragen wollten, antwortet live.',
        hackathon: 'Der erste Hackathon: ein Wochenende und ein Problem aus dieser Stadt.',
        nth: 'Das {n}. Event.'
      },
      next: 'nächstes',
      continues: 'Die Reihe geht mit dir weiter.'
    },
    faq: {
      title: 'Fragen',
      items: {
        what: {
          q: 'Was ist HHS?',
          a: 'Eine gemeinnützige Community von Hackern, Bastlern und Entdeckern in Mesopotamien, die zusammen bauen. {identity}'
        },
        join: {
          q: 'Wie kann ich mitmachen?',
          a: 'Tritt der WhatsApp-Community bei oder komm zu einem der Events vor Ort. Das ist alles.'
        },
        free: {
          q: 'Ist es kostenlos?',
          a: 'Ja. Mitmachen und die meisten Events sind kostenlos. Bei manchen besonderen Workshops wird eventuell ein Beitrag zu den Materialkosten erbeten.'
        },
        code: {
          q: 'Muss ich programmieren können?',
          a: 'Nein. Gerade um Anfänger geht es. Bring Neugier mit und lies die drei Regeln.'
        },
        run: {
          q: 'Kann ich ein Event machen oder ein Projekt starten?',
          a: 'Ja. Das ist Regel #2, Do-ocracy: Wenn du willst, dass es passiert, mach es. Regel #3 sagt: Bring anderen bei, was du lernst.'
        }
      },
      more: 'Noch neugierig? <visit>Plan einen ersten Besuch</visit> oder <join>tritt der Community bei</join>.'
    },
    legal: {
      title: 'rechtliche identität',
      legalName: 'Offizieller Name',
      registry: 'Register',
      address: 'Adresse',
      email: 'E-Mail'
    }
  },
  projects: {
    meta: {
      title: 'Projekte',
      description: 'Open-Source-Tools für Sicherheit, OSINT und KI, gebaut von der Community von Happy Hacking Space.'
    },
    tools: {
      vt: { summary: 'Starte absichtlich verwundbare Labs wie DVWA, Juice Shop und WebGoat aus deinem Terminal.' },
      sindoq: {
        meaning: 'Kiste',
        summary: 'Eine API, um nicht vertrauenswürdigen, KI-generierten Code in Docker, Podman, gVisor, Firecracker, Kubernetes oder der Cloud auszuführen.'
      },
      gakido: { summary: 'Ein schneller Python-HTTP-Client, der echte Browser über HTTP/1.1, 2 und 3 imitiert.' },
      dit: {
        meaning: 'gefunden',
        summary: 'Sagt dir mit Machine Learning, wofür eine HTML-Seite, ein Formular und jedes seiner Felder da sind.'
      },
      funURL: { summary: 'Ein Schweizer Taschenmesser für URLs: parsen, validieren, ändern, kodieren, dekodieren und deduplizieren.' },
      pirebok: {
        meaning: 'Hexe',
        summary: 'Ein geführter adversarialer Fuzzer, der Payloads mit evolutionärer Suche weiterentwickelt.'
      },
      metamaska: { summary: 'Klassifiziert bösartige Payloads: SQL-Injection, XSS, Path Traversal und Command Injection.' },
      witness: { summary: 'Sichert Beweise aus dem Web und versiegelt sie kryptografisch, damit du belegen kannst, dass du sie gesehen hast.' },
      osmctl: { summary: 'OpenStreetMap im Terminal: die Karte lesen, durchsuchen, bearbeiten und zu ihr beitragen.' },
      hush: { summary: 'Ein unsichtbarer Teleprompter in der Notch deines MacBooks, der deiner Stimme folgt. Läuft lokal.' },
      'awesome-hackathon': { summary: 'Tools und Ressourcen, die dir helfen, Hackathons zu bauen, zu gestalten und zu gewinnen.' }
    },
    index: {
      lead: 'Alles, was wir bauen, ist Open Source. Such dir eins aus, lies die Issues, öffne einen Pull Request. Das ist das ganze Onboarding.',
      patternHint: 'Jedes Muster entsteht aus dem Namen des Tools. Fahr drüber, um es laufen zu lassen.',
      issues: {
        title: 'Nimm dir was vor',
        lead: '{count} offene Issues, die noch niemand übernommen hat. Einsteigerfreundliche kommen zuerst. Kommentiere, dass du dran bist, dann öffne einen Pull Request.'
      },
      repos: {
        title: 'Alle Repositories',
        lead: '{count} aktiv, neuester Push zuerst. Jedes hat hier eine eigene Seite mit seiner README.',
        pushed: 'gepusht {time}'
      },
      archived: {
        title: 'Archiviert',
        lead: 'Fertig oder beiseitegelegt. Weiterhin lesbar, weiterhin forkbar.'
      },
      merges: {
        title: 'Ein Jahr voller Merges',
        recent: 'kürzlich gemergt, von {count} Leuten',
        byline: '{repo} von @{author}'
      },
      agents: {
        title: 'Nutz sie aus deinem Agenten',
        lead: 'Jedes Tool gibt es als Skill für Claude Code, Codex und Gemini CLI.',
        mcp: 'Oder verbinde deinen Agenten mit dieser Seite:',
        skills: 'So funktionieren die Skills',
        all: 'Alle Repositories'
      }
    },
    repo: {
      archived: 'archiviert',
      pushed: 'gepusht {time}',
      kurdishFor: 'Kurdisch für „{meaning}“',
      oak: 'seinen Ast in der Eiche ansehen',
      contribute: 'auf GitHub mitmachen',
      noReadme: 'Dieses Repository hat noch keine README. Eine zu schreiben ist ein guter erster Pull Request.',
      install: 'installieren',
      merged: 'kürzlich gemergt',
      noMerges: 'Noch keine gemergten Pull Requests. Deiner könnte der erste sein.',
      all: 'alle Projekte',
      commits: {
        title: '{count} Commits in 52 Wochen',
        label: '{count} Commits in den letzten 52 Wochen',
        week: '{count} Commits',
        start: 'vor einem Jahr',
        end: 'diese Woche'
      }
    }
  },
  people: {
    team: {
      meta: {
        title: 'Leute',
        description: 'Die Ehrenamtlichen, die Happy Hacking Space betreiben, und alle, die mit ihnen etwas liefern.'
      },
      title: 'Von Hackern, für Hacker.',
      lead:
        'Wir glauben an eine Welt, in der jeder Mensch die Kraft hat, selbst die Veränderung zu sein, die er um sich herum sehen will. {count} Ehrenamtliche leiten die Clubs, betreiben den Space und halten die Dienstage am Laufen.',
      shippers: {
        title: 'Alle, die hier Code geliefert haben',
        lead: 'Alle mit einem Commit in einem unserer Open-Source-Projekte. Titel sind freiwillig, Commits nicht. Wähl ein Gesicht, um seine Blätter in der Eiche aufleuchten zu lassen.',
        tipOne: '@{login}: {commits} Commits in {repos} Projekt',
        tipOther: '@{login}: {commits} Commits in {repos} Projekten'
      },
      alumni: {
        title: 'Danke',
        lead: 'Sie haben einen Teil von dem gebaut, was hier steht, und es dann weitergegeben.'
      },
      outro: 'Niemand hier wurde ernannt. Alle haben gesehen, dass etwas zu tun war, und es getan. Das ist Regel #2, und die Liste ist offen.',
      photo: 'Das Team von Happy Hacking Space beisammen',
      board: {
        title: 'Vorstand und Beirat',
        roles: { founder: 'Gründer und Chief Hacking Officer', cofounder: 'Mitgründer und Ninja' },
        seat: 'Dein Name hier',
        seatRole: 'Beiratsmitglied',
        seatAsk: 'Lust, uns zu beraten? <a>Schreib uns.</a>'
      },
      units: {
        hq: { title: 'Zentrale', lead: 'Betreibt den Space in {city}: die Werkzeuge, die Clubs und die wöchentlichen Treffen.' },
        campus: { title: 'Hochschulabteilung', lead: 'Clubs, die Studierende an ihren eigenen Universitäten leiten.' },
        school: { title: 'HHS NextGen', lead: 'Für Schülerinnen und Schüler, die früh anfangen wollen.' }
      },
      teams: {
        openSource: { title: 'Open Source', lead: 'Pflegt die Tools und reviewt, was Leute einschicken.' },
        academy: {
          title: 'Akademie und Clubs',
          lead: 'Lese-, Schreib-, Sprach- und Spieleclubs, und die Leute, die dafür sorgen, dass sie sich weiter treffen.'
        },
        career: { title: 'Karriere', lead: 'Lebensläufe, Vorstellungsgespräche und erste Jobs.' },
        interns: { title: 'Praktikanten', lead: 'Lernen, indem sie echte Teile von HHS betreiben.' },
        dicle: { title: 'HHS Dicle', lead: 'Dicle-Universität.' },
        sirnak: { title: 'HHS Şırnak', lead: 'Universität Şırnak.' },
        highschool: { title: 'Leitung', lead: '' }
      },
      leadsSoon: 'Die Leitung wird bald bekannt gegeben. <a>Über die Clubs</a>',
      community: { title: 'Community', lead: 'Titel sind optional. Alle hier unten haben etwas geliefert.' },
      more: 'Mehr lesen',
      less: 'Weniger anzeigen'
    },
    support: {
      meta: {
        title: 'Unterstützen',
        description: 'Wie du Happy Hacking Space unterstützen kannst: Zeit, Können, Räume und Hardware.'
      },
      title: 'Unterstützen',
      lead: 'Geldspenden nehmen wir zurzeit nicht an. Was den Space am Laufen hält, sind Zeit, Können, Räume und Hardware, und all das nehmen wir gern.',
      ways: {
        teach: { title: 'Bring etwas bei', body: 'Halte einen Workshop oder einen Vortrag. Alles, was wir wissen, hat uns hier jemand beigebracht.' },
        code: { title: 'Liefer Code', body: 'Jedes Tool ist Open Source. Such dir ein Issue aus und öffne einen Pull Request.' },
        host: { title: 'Nimm uns auf', body: 'Ein Raum, eine Café-Ecke oder ein Labor für einen Abend: So entstehen Events.' },
        hardware: { title: 'Leih Hardware', body: 'Laptops für Leute, die keinen haben, Boards, Drucker, Bauteile.' },
        sponsor: { title: 'Sponsere ein Event', body: 'Tee, Essen und Preise für einen Hackathon oder ein Workshop-Wochenende.' },
        bring: { title: 'Bring Leute mit', body: 'Erzähl einer neugierigen Person von den Dienstagen. So sind die meisten von uns gekommen.' }
      },
      roles: {
        title: 'Offene Rollen',
        body: 'Es gibt keine bezahlten Stellen und gerade keine offenen Rollen, auf die man sich bewerben kann. Jede Rolle hier ist ehrenamtlich, und die meisten sind entstanden, weil jemand die Arbeit gemacht hat, bevor jemand gefragt hat. Das ist Do-ocracy.',
        team: 'Lern die Leute kennen, die es getan haben'
      },
      institutions: {
        title: 'für Institutionen',
        body: '{identity} Anfragen zu Partnerschaften und Förderungen bitte an <a>{email}</a>.'
      }
    },
    contact: {
      meta: {
        title: 'Kontakt',
        description: 'Alle Wege, Happy Hacking Space zu erreichen.'
      },
      title: 'Kontakt',
      lead: 'Schreib uns, oder finde uns dort, wo du ohnehin schon bist.',
      email: {
        title: 'e-mail',
        body: 'Vorträge, Partnerschaften, Schulbesuche, Presse. Ein Mensch liest jede davon.'
      },
      post: {
        title: 'post',
        visit: 'lieber einen Besuch planen'
      },
      groups: {
        talk: 'reden',
        watch: 'schauen und hören',
        follow: 'folgen',
        build: 'bauen'
      },
      channels: {
        whatsapp: 'WhatsApp-Community',
        podcast: 'Podcast auf Spotify'
      }
    }
  },
  policy: {
    conduct: {
      meta: {
        title: 'Verhaltenskodex',
        description: 'Wie wir bei Happy Hacking Space miteinander umgehen und wie du ein Problem meldest.'
      },
      title: 'Verhaltenskodex',
      lead: 'Die Kurzfassung ist Regel #1: Seid exzellent zueinander. Die lange Fassung steht unten, zusammen mit dem Weg, ein Problem zu melden.',
      report: {
        title: 'ein Problem melden',
        body: 'Schreib an <a>{email}</a> oder sag es einem Teammitglied persönlich. Meldungen werden vertraulich behandelt.'
      },
      rules: 'die drei Regeln',
      unavailable: 'Der vollständige Text konnte gerade nicht geladen werden.'
    },
    security: {
      meta: {
        title: 'Sicherheit',
        description: 'Wie du eine Schwachstelle in Projekten von Happy Hacking Space meldest.'
      },
      title: 'Eine Schwachstelle melden',
      lead: 'Wir bauen Sicherheitstools, also nehmen wir Meldungen ernst. Danke, dass du es uns zuerst sagst.',
      unavailable: 'Die Richtlinie konnte gerade nicht geladen werden.'
    },
    brand: {
      meta: {
        title: 'Marke',
        description: 'Logos, Farben, Schrift und Sticker von Happy Hacking Space.'
      },
      title: 'Marke',
      lead: 'Logos, Farben und Schrift für alle, die etwas mit oder über HHS machen. Nutz sie frei; lass die Flagge gelb.',
      download: 'Alles herunterladen (.zip)',
      logos: {
        title: 'Logos',
        flagColor: { label: 'Flagge, farbig', download: 'Flagge herunterladen, farbig' },
        flagWhite: { label: 'Flagge, weiß', download: 'Flagge herunterladen, weiß' },
        wordmarkWhite: { label: 'Wortmarke, weiß', download: 'Wortmarke herunterladen, weiß' },
        wordmarkBlack: { label: 'Wortmarke, schwarz', download: 'Wortmarke herunterladen, schwarz' }
      },
      alive: {
        title: 'Die Flagge lebt',
        body: 'Im Web wird die Flagge aus Zellen des Spiels des Lebens gezeichnet und schießt Glider ab, das Hacker-Emblem. Nimm die Zellenversion für Bildschirme und Animation, die Vektorflagge für Druck.',
        why: 'warum Glider'
      },
      colors: {
        title: 'Farben',
        notes: {
          flag: 'Der eine Akzent. Lebende Zellen, Links, die Flagge selbst.',
          night: 'Hintergrund.',
          mortar: 'Text, nach dem Kalkmörtel zwischen den Basaltsteinen von {city}.',
          dust: 'Sekundärer Text.',
          ash: 'Labels und Metadaten.'
        }
      },
      type: {
        title: 'Schrift',
        roles: {
          doto: 'Display. Eine Punktmatrix-Schrift aus denselben Zellen wie das Spiel des Lebens.',
          departure: 'Labels, Zeiten, das Terminal.',
          geist: 'Alles, was du liest.'
        }
      },
      stickers: {
        title: 'Sticker',
        body: '<a>Sieh dir alle Sticker an</a> und hol dir die echten bei einem Treffen.'
      }
    }
  },
  clubs: {
    meta: {
      title: 'Clubs',
      description:
        'Die Clubs von Happy Hacking Space an der Dicle-Universität und der Universität Şırnak, und wie du einen an deiner eigenen Uni oder Schule gründest.'
    },
    title: 'Clubs',
    lead:
      'Happy Hacking Space hat Clubs an zwei Universitäten. Studierende treffen sich auf ihrem eigenen Campus, organisieren ihre eigenen Events und halten sich an dieselben drei Regeln wie der Space in {city}.',
    startCta: 'Club gründen',
    labels: { university: 'Universität', city: 'Stadt', people: 'Leute', events: 'Events' },
    list: {
      dicle: { university: 'Dicle-Universität', city: '{city}' },
      sirnak: { university: 'Universität Şırnak', city: 'Şırnak' }
    },
    soon: { title: 'Leitung wird bald bekannt gegeben', body: 'Du studierst hier und willst mithelfen, den Club zu leiten? <a>Schreib uns</a>.' },
    noEvents: 'Noch keine Events. Das erste erscheint hier.',
    highSchool: {
      title: 'Auch an Schulen',
      body: 'HHS NextGen bringt dieselbe Idee an Schulen. Eine Schule kann einen Club genauso gründen wie eine Universität.',
      ledBy: 'Geleitet von {name}.'
    },
    start: {
      title: 'Gründe einen Club an deiner Schule oder Uni',
      lead: 'Keine Gebühr und kein Bewerbungsformular. Du brauchst ein paar Leute, die Dinge bauen wollen, einen Raum und einen festen Termin.',
      steps: {
        friends: {
          title: 'Finde zwei oder drei Freunde',
          body:
            'Leute aus deinem Kurs, dein Laborpartner, jemand aus einem anderen Fachbereich. Ein Club beginnt mit ein paar Leuten, die zusammen lernen wollen.'
        },
        write: {
          title: 'Schreib uns',
          body: 'Erzähl uns, an welcher Schule oder Uni du bist, wer du bist und was du vorhast: <a>{email}</a>. Wir besprechen es mit dir. Schneller geht es in unserer <wa>WhatsApp-Community</wa>.'
        },
        first: {
          title: 'Mach ein erstes Treffen',
          body: 'Buch einen Raum, bringt Laptops mit, sucht euch eine Sache zum Lernen oder Bauen aus. Klein ist völlig okay.'
        },
        weekly: {
          title: 'Bleib jede Woche dran',
          body: 'Gleicher Tag, gleiche Uhrzeit, jede Woche. Ein regelmäßiges Treffen zählt mehr als ein großes: So läuft HHS Weekly jeden Dienstag.'
        }
      }
    },
    rules: { title: 'Dieselben drei Regeln', lead: 'Ein Club ist Teil von Happy Hacking Space, also gelten dort die Regeln, nach denen der Space läuft.' },
    offer: {
      title: 'Was wir mitbringen',
      items: {
        firstEvent: 'Hilfe beim Planen und Durchführen eures ersten Events.',
        speakers: 'Vortragende aus der Community.',
        playbook: 'Was bei uns funktioniert hat, und was nicht.',
        stickers: '<a>Sticker</a>.'
      },
      not: 'Wir finanzieren keine Clubs und verteilen keine Hardware. Ein Club lebt von seinen Mitgliedern.'
    },
    close: {
      title: 'Ist deine Schule oder Uni die nächste?',
      body: 'Schreib an <a>{email}</a>, an welcher Schule oder Uni du bist, in welcher Stadt und wer mitmacht.'
    }
  },
  care: {
    parents: {
      meta: {
        title: 'Für Eltern',
        description: 'Was Happy Hacking Space ist, was junge Leute dort machen, was es kostet und wie du die Leute erreichst, die es betreiben.'
      },
      title: 'Für Eltern',
      lead: 'Dein Kind möchte in einen Hackerspace. Hier steht, was dort passiert, wer dabei ist, was dein Kind mitnimmt und wie du es dir selbst ansehen kannst.',
      proof: {
        label: 'bisher',
        events: 'Events seit {year}',
        workshops: 'Workshops und Vorträge',
        people: 'Menschen haben an unserem Open Source mitgebaut',
        cost: 'Lira Teilnahmegebühr'
      },
      evening: {
        label: 'ein abend bei hhs',
        title: 'So läuft ein wöchentliches Treffen',
        lead: 'Jeden {day}, gleiche Zeit, gleicher Ort. So läuft der Abend ab.',
        steps: {
          arrive: { title: 'Ankommen', body: 'Die Türen gehen auf. Wer neu ist, wird begrüßt und bekommt einen Platz neben jemandem.' },
          hello: { title: 'Hallo sagen', body: 'Eine kurze Runde: wer du bist und woran du arbeitest. „Noch nichts“ ist völlig in Ordnung.' },
          work: { title: 'Sachen machen', body: 'Alle tun sich zusammen, helfen einander und arbeiten an Code, Elektronik oder was sie sonst neugierig macht.' },
          share: { title: 'Zeigen, was entstanden ist', body: 'Wer möchte, zeigt, was dabei herausgekommen ist. Auch Kleinigkeiten zählen.' },
          home: { title: 'Nach Hause', body: 'Das Treffen endet zu der Zeit, die auf der Eventseite steht.' }
        }
      },
      gain: {
        label: 'was sie mitnehmen',
        title: 'Fähigkeiten, die man sieht',
        items: {
          portfolio: { title: 'Ein öffentliches Portfolio', body: 'Ihre Arbeit landet unter ihrem eigenen Namen auf GitHub. Hochschulen und Arbeitgeber sehen, was sie gebaut haben, nicht nur, was sie gelernt haben.' },
          speak: { title: 'Mut zum Reden', body: 'Erst ein Projekt vor einer Gruppe erklären, dann einen Workshop leiten: So werden hier aus schüchternen Anfängern Lehrende.' },
          team: { title: 'Mit anderen arbeiten', body: 'Echte Projekte heißen Reviews, Deadlines und anderen helfen, wenn sie feststecken.' },
          network: { title: 'Menschen, von denen man lernt', body: 'Ingenieurinnen und Ingenieure, Forschende und Studierende, die ein paar Jahre weiter sind, jede Woche in einem Raum, in der eigenen Stadt.' }
        }
      },
      visit: {
        title: 'Komm beim ersten Mal mit',
        body: 'Eltern sind bei jedem Treffen willkommen. Setz dich dazu, lern das Orga-Team kennen, frag, was du wissen willst.',
        next: 'Nächstes Treffen: {when}, {place}',
        none: 'Das nächste Treffen erscheint auf der Eventseite.',
        cta: 'So kommst du hin',
        write: 'Oder schreib uns vorher'
      },
      what: {
        label: 'was es ist',
        title: 'Ein Ort, an dem man lernt, indem man Dinge macht',
        body:
          'Happy Hacking Space ist eine Community von Menschen in {city}, die gern Dinge auseinandernehmen, neue bauen und sich gegenseitig etwas beibringen. {identity}',
        hacking:
          'Hacking heißt hier Neugier: herausfinden, wie etwas funktioniert, und etwas Eigenes machen. Mit dem Eindringen in die Systeme anderer Leute hat es nichts zu tun.'
      },
      do: {
        label: 'was sie machen',
        title: 'Was junge Leute hier machen',
        items: {
          weekly: 'Zum wöchentlichen Treffen kommen, Leute kennenlernen und an dem arbeiten, was sie neugierig macht.',
          workshops: 'In praktischen Workshops lernen: Git, Elektronik, 3D-Druck, Programmieren und mehr.',
          projects: 'Mit anderen Projekte bauen und sie als Open Source veröffentlichen.',
          teach: 'Weitergeben, was sie gelernt haben. Etwas zu erklären ist der beste Weg, es zu verstehen.',
          clubs: 'In einem Club mitmachen: Bücher, Spiele, Sport, Englisch oder Wettbewerbsprogrammierung.'
        }
      },
      facts: {
        cost: {
          label: 'Kosten',
          value: 'Mitmachen kostenlos',
          body: 'Mitmachen und die meisten Events sind kostenlos. Bei manchen besonderen Workshops wird eventuell ein Beitrag zu den Materialkosten erbeten. Wir nehmen keine Geldspenden an.'
        },
        where: {
          label: 'wo',
          value: 'Öffentlich',
          body:
            'Die Treffen finden in öffentlichen Cafés und in unserem Space in {city} statt. Manche Events sind online. Auf jeder <events>Eventseite</events> stehen der genaue Ort und die Uhrzeit.'
        },
        who: {
          label: 'wer',
          value: 'Alle, die neugierig sind',
          body: 'Keine Vorkenntnisse nötig. Es gibt eine Schulabteilung für Jugendliche und <clubs>Hochschulclubs</clubs> für Studierende.'
        }
      },
      people: {
        label: 'wer es betreibt',
        title: 'Ehrenamtliche, keine Angestellten',
        body:
          'HHS wird von Ehrenamtlichen aus der Community betrieben. Wer sie sind, siehst du auf der <team>Teamseite</team>, und bei jedem Event kannst du mit ihnen reden.'
      },
      safety: {
        label: 'Sicherheit',
        title: 'Das Wichtigste',
        rules: 'Für alle gelten dieselben Regeln:',
        conduct: 'Bei jedem Event und in unseren Online-Räumen gilt ein <conduct>Verhaltenskodex</conduct>.',
        more: 'Wie wir bei Events und online für Sicherheit sorgen, und wie du ein Problem meldest: <safety>Schutz und Sicherheit</safety>.'
      },
      contact: {
        title: 'Sprich mit uns',
        body: 'Schreib an <a>{email}</a> mit jeder Frage, oder komm mit deinem Kind zu einem Event und lern die Leute dort kennen.'
      },
      faq: {
        title: 'Fragen',
        items: {
          cost: { q: 'Kostet das etwas?', a: 'Mitmachen und die meisten Events sind kostenlos. Bei manchen besonderen Workshops wird eventuell ein Beitrag zu den Materialkosten erbeten. Wir nehmen keine Geldspenden an.' },
          experience: {
            q: 'Muss mein Kind programmieren können?',
            a: 'Nein. Anfänger sind willkommen, und die meisten haben ohne jedes Vorwissen angefangen. Neugier reicht.'
          },
          age: {
            q: 'Wie alt muss mein Kind sein?',
            a: 'Schreib uns das Alter an {email}, und wir sagen dir, welche Events passen. Für Jugendliche gibt es die Schulabteilung, und Studierende haben ihre eigenen Clubs.'
          },
          adults: {
            q: 'Wer ist bei einem Event verantwortlich?',
            a: 'Jedes Event leiten Ehrenamtliche aus dem Orga-Team. Du kannst sie jederzeit alles fragen oder sie vorher auf der Teamseite kennenlernen.'
          },
          come: { q: 'Kann ich mitkommen?', a: 'Ja. Die Events sind offen, und mitzukommen ist eine gute Art, sich den Ort selbst anzusehen.' },
          where: {
            q: 'Wo und wann finden die Events statt?',
            a: 'Das wöchentliche Treffen ist der einfachste Einstieg. Auf jeder Eventseite stehen der genaue Ort und die Uhrzeit; manche Events sind online.'
          },
          photos: {
            q: 'Werden bei Events Fotos gemacht?',
            a:
              'Ja, und manche erscheinen auf dieser Website. Alle können bitten, nicht fotografiert zu werden oder ein Foto entfernen zu lassen, mit einer Mail an {email}.'
          },
          other: { q: 'Meine Frage ist nicht dabei.', a: 'Schreib an {email}. Jemand aus dem Team liest sie und antwortet.' }
        }
      }
    },
    safety: {
      meta: {
        title: 'Schutz und Sicherheit',
        description: 'Wie Happy Hacking Space seine Events und Online-Räume sicher hält, und wie du ein Problem meldest.'
      },
      title: 'Schutz und Sicherheit',
      lead: 'Alle sollen sich bei HHS sicher fühlen, vor Ort und online. Hier steht, was wir erwarten und was zu tun ist, wenn etwas nicht stimmt.',
      report: {
        label: 'ein Problem melden',
        body: 'Schreib an <a>{email}</a> oder sprich beim Event jemanden aus dem Orga-Team an. Du brauchst keine Beweise, und du musst dir nicht sicher sein.'
      },
      principles: {
        label: 'Grundsätze',
        title: 'Was wir erwarten',
        rules: 'Überall gelten dieselben Regeln:',
        conduct: 'Unser <conduct>Verhaltenskodex</conduct> beschreibt genau, was nicht in Ordnung ist. Er gilt bei jedem Event und in jedem Online-Raum.'
      },
      events: {
        label: 'bei Events',
        title: 'Vor Ort',
        items: {
          public:
            'Die Treffen finden an öffentlichen Orten statt: in Cafés und in unserem Space in {city}. Auf jeder Eventseite stehen der genaue Ort und die Uhrzeit.',
          open: 'Die Events sind offen. Eltern, Freunde und alle, die zum ersten Mal kommen, können gern vorbeischauen.',
          organizers: 'Wenn sich etwas falsch anfühlt, sag sofort jemandem aus dem Orga-Team Bescheid.',
          leave: 'Du kannst jederzeit Abstand nehmen oder gehen. Niemand muss in einer Situation bleiben, die sich nicht gut anfühlt.'
        }
      },
      online: {
        label: 'online',
        title: 'In unseren Online-Räumen',
        body: 'Die Community redet auf <whatsapp>WhatsApp</whatsapp> und <discord>Discord</discord>. Der Verhaltenskodex gilt dort genauso wie im Raum.',
        items: {
          personal: 'Sei vorsichtig mit persönlichen Daten: deiner Adresse, deiner Telefonnummer oder deiner Schule. Teile nur, was du teilen willst.',
          dm: 'Wenn dir jemand privat auf eine Weise schreibt, die dir unangenehm ist, kannst du aufhören zu antworten und es uns sagen.',
          report: 'Etwas online zu melden funktioniert genauso: Schreib uns, wenn möglich mit einem Screenshot.'
        }
      },
      photos: {
        label: 'Fotos und Privatsphäre',
        title: 'Fotos',
        body:
          'Wir machen bei Events Fotos, und manche erscheinen auf dieser Website. Wenn du nicht darauf sein willst, sag es der Person, die fotografiert. Um ein Foto entfernen zu lassen, schreib an <a>{email}</a>. Mehr dazu in der <privacy>Datenschutzerklärung</privacy>.'
      },
      after: {
        label: 'nach einer Meldung',
        title: 'Wie es weitergeht',
        items: {
          read: 'Wir lesen jede Meldung.',
          decide:
            'Die Leute, die den Space betreiben, entscheiden nach dem Verhaltenskodex, was passiert, von einem Gespräch bis dazu, jemanden zum Gehen aufzufordern.',
          ask: 'Wenn du wissen willst, was aus deiner Meldung geworden ist, frag uns.'
        }
      },
      software: 'Eine Sicherheitslücke in einem unserer Projekte gefunden? Das ist etwas anderes: Sieh dir die <security>Sicherheitsrichtlinie</security> an.',
      contacts: {
        label: 'Kontakte',
        email: 'E-Mail',
        event: 'Bei einem Event',
        eventBody: 'Jede Person aus dem Orga-Team',
        online: 'Online',
        onlineBody: 'Schreib jemandem aus dem Orga-Team, oder schick uns eine E-Mail'
      }
    }
  },
  legal: {
    shared: {
      updated: 'Zuletzt aktualisiert am {date}',
      contents: 'auf dieser Seite',
      note: {
        title: 'in einfacher Sprache',
        body: 'Dies ist eine Fassung in einfacher Sprache. Eine rechtsverbindliche Fassung folgt. Fragen? Schreib an <mail>{email}</mail>.'
      }
    },
    privacy: {
      meta: {
        title: 'Datenschutz',
        description: 'Was die Website von Happy Hacking Space mit deinen Daten macht, und deine Rechte nach dem Datenschutzgesetz (KVKK).'
      },
      title: 'Datenschutz',
      lead: 'Du kannst diese ganze Website ohne Konto lesen, und wir tracken niemanden. Hier steht genau, was sie verarbeitet.',
      sections: {
        controller: {
          title: 'Wer wir sind',
          p1:
            '{publicName} ist der öffentliche Name von {legalName}, einem eingetragenen gemeinnützigen Verein ({registry}). Nach dem Gesetz zum Schutz personenbezogener Daten (KVKK, Gesetz Nr. 6698) ist der Verein der Verantwortliche für diese Website.',
          p2: 'Adresse: {address}. E-Mail: <mail>{email}</mail>.'
        },
        collect: {
          title: 'Was wir erheben und warum',
          p1: 'Zum Lesen der Website brauchen wir nichts von dir. Das ist alles, was sie verarbeitet:',
          list: {
            newsletter:
              '<b>Newsletter.</b> Wenn du dich anmeldest, senden wir den Namen und die E-Mail-Adresse, die du eingibst, an Loops, den Dienst, der unseren Newsletter verschickt, gekennzeichnet als Anmeldung über die Website. Wir nutzen sie nur, um dir den Newsletter zu schicken. Bei Gmail-Adressen entfernen wir vorher Punkte und "+"-Zusätze, damit sich ein Postfach nicht mehrfach anmelden kann. Grundlage dafür ist deine Einwilligung, die du jederzeit widerrufen kannst.',
            spam:
              '<b>Spamschutz.</b> Wenn das Anmeldeformular abgeschickt wird, hält unser Server deine IP-Adresse etwa zehn Minuten lang im Arbeitsspeicher, um in dieser Zeit nicht mehr als drei Anmeldungen von einer Adresse zuzulassen. Sie wird nie auf die Festplatte geschrieben oder weitergegeben. Das Formular hat außerdem ein verstecktes Feld und merkt sich, wie lange es geöffnet war, um Bots zu erkennen; nichts davon wird gespeichert.',
            logs:
              '<b>Server-Logs.</b> Jede Seite, die du öffnest, läuft über unseren Hosting-Anbieter, dessen Server technische Angaben wie deine IP-Adresse, die aufgerufene Adresse, die Uhrzeit und deinen Browser protokollieren. Sie dienen dazu, die Website zu betreiben und zu schützen. Suchanfragen, die du auf der Website eingibst, gehen wie jede andere Anfrage an unseren eigenen Server; wir speichern sie nicht.',
            language:
              '<b>Sprache.</b> Dein Browser teilt jeder Website mit, welche Sprachen du bevorzugst. Beim ersten Besuch nutzen wir das, um dir die Website in deiner Sprache zu zeigen, und speichern es nicht.',
            email: '<b>Nachrichten.</b> Wenn du uns schreibst, erhalten wir, was du schickst, und nutzen es, um dir zu antworten.',
            people:
              '<b>Menschen auf der Website.</b> Die Teamseite zeigt Namen und Fotos der Teammitglieder, Eventseiten können Fotos von unseren Events zeigen, und der Aktivitäts-Feed zeigt die öffentlichen GitHub-Benutzernamen der Leute, die zu unseren Projekten beitragen. Wenn du irgendwo auftauchst und das geändert oder entfernt haben willst, schreib uns.'
          }
        },
        storage: {
          title: 'Cookies und Browserspeicher',
          p1:
            'Die Website setzt ein Cookie und einen Eintrag im Browserspeicher. Beide gibt es nur, damit die Website funktioniert, und keins von beiden trackt dich.',
          list: {
            lang:
              '<code>hhs-lang</code> (Cookie): wird nur gesetzt, wenn du in der Sprachauswahl eine Sprache wählst, damit sich die Website deine Wahl merkt. Es enthält einen Sprachcode und läuft nach einem Jahr ab.',
            ctf:
              '<code>hhs-ctf</code> (Local Storage): Wenn du das versteckte Capture-the-Flag-Spiel spielst, merkt es sich, welche Flags du gefunden hast. Es verlässt nie deinen Browser.'
          }
        },
        never: {
          title: 'Was wir nicht tun',
          list: {
            tracking: 'Keine Analysetools, Tracking-Pixel oder Werbeskripte.',
            ads: 'Keine Werbung, und kein Verkauf oder Vermieten deiner Daten an irgendwen.',
            profiling: 'Kein Profiling und keine automatisierten Entscheidungen über dich.',
            fonts: 'Keine externen Schrift- oder Skriptdienste: Die Schriften kommen von dieser Website.'
          }
        },
        thirdParties: {
          title: 'Dritte',
          p1:
            'Ein paar Funktionen binden andere Dienste ein. Immer wenn dein Browser etwas von einem anderen Dienst lädt, sieht dieser Dienst deine IP-Adresse und Browserangaben und verarbeitet sie nach seiner eigenen Datenschutzerklärung.',
          list: {
            loops:
              '<b>Loops</b> speichert die Newsletter-Abonnenten und verschickt den Newsletter. Der Dienst sitzt im Ausland, deshalb werden bei der Anmeldung dein Name und deine E-Mail-Adresse ins Ausland übermittelt.',
            hosting: '<b>Unser Hosting-Anbieter</b> liefert die Website aus und hält die oben beschriebenen Server-Logs vor.',
            youtube:
              '<b>YouTube.</b> Aufzeichnungen auf der Live-Seite und auf Eventseiten laden den Player im erweiterten Datenschutzmodus von YouTube (youtube-nocookie.com), und zwar erst, nachdem du auf Abspielen gedrückt hast. Bis dahin kommen die Vorschaubilder über unseren eigenen Server, und dein Browser kontaktiert YouTube nicht.',
            kick: '<b>Kick.</b> Der Player für den Livestream lädt erst, nachdem du auf Abspielen gedrückt hast.',
            github:
              '<b>GitHub.</b> Alles, was wir von GitHub zeigen, Profilbilder eingeschlossen, holt unser Server ab, sodass dein Browser GitHub nicht kontaktiert, während du die Website liest.',
            links: '<b>Links</b> zu anderen Websites wie GitHub, WhatsApp oder sozialen Netzwerken verbinden dich erst dann mit ihnen, wenn du ihnen folgst.'
          }
        },
        retention: {
          title: 'Wie lange wir Daten aufbewahren',
          list: {
            newsletter:
              '<b>Newsletter:</b> bis du dich abmeldest, über den Link in jedem Newsletter oder indem du uns schreibst. Dann nehmen wir dich von der Liste.',
            spam: '<b>IP-Adresse für den Spamschutz:</b> etwa zehn Minuten, nur im Arbeitsspeicher.',
            logs: '<b>Server-Logs:</b> so lange, wie unser Hosting-Anbieter sie aufbewahrt.',
            storage: '<b>Cookie und Local Storage:</b> in deinem eigenen Browser, bis sie ablaufen oder du sie löschst.'
          }
        },
        rights: {
          title: 'Deine Rechte',
          p1: 'Artikel 11 des KVKK gibt dir das Recht,',
          list: {
            learn: 'zu erfahren, ob wir personenbezogene Daten über dich verarbeiten;',
            info: 'Auskunft darüber zu verlangen, wenn das der Fall ist;',
            purpose: 'zu erfahren, wozu wir sie verarbeiten und ob sie für diesen Zweck verwendet werden;',
            recipients: 'die Dritten im In- oder Ausland zu kennen, an die sie übermittelt werden;',
            correct: 'sie berichtigen zu lassen, wenn sie unvollständig oder falsch sind;',
            erase: 'sie unter den Voraussetzungen von Artikel 7 löschen oder vernichten zu lassen;',
            notify: 'diese Berichtigungen und Löschungen an die Dritten weitergeben zu lassen, die die Daten erhalten haben;',
            object: 'einem für dich nachteiligen Ergebnis zu widersprechen, das ausschließlich auf einer automatisierten Auswertung beruht;',
            compensation: 'Schadensersatz zu verlangen, wenn dir durch eine rechtswidrige Verarbeitung ein Schaden entsteht.'
          },
          p2:
            'Um eines dieser Rechte auszuüben, schreib an <mail>{email}</mail> oder schick einen Brief an die oben genannte Adresse. Sag, wer du bist und was du verlangst. Das KVKK verpflichtet uns, innerhalb von 30 Tagen zu antworten, und zwar in der Regel kostenlos.',
          p3: 'Wenn du mit unserer Antwort nicht zufrieden bist, kannst du dich bei der Datenschutzbehörde (Kişisel Verileri Koruma Kurulu) beschweren.'
        },
        children: {
          title: 'Kinder',
          p1:
            'Unsere Events sind für Jugendliche ebenso offen wie für Erwachsene. Die Website selbst erhebt von niemandem etwas, ob jung oder nicht, es sei denn, man meldet sich für den Newsletter an. Wenn du Elternteil oder Erziehungsberechtigter bist und glaubst, dass sich dein Kind ohne dein Einverständnis angemeldet hat, schreib uns, und wir entfernen die Adresse.'
        },
        changes: { title: 'Änderungen', p1: 'Wenn sich ändert, wie die Website mit Daten umgeht, aktualisieren wir diese Seite und das Datum oben.' }
      }
    },
    terms: {
      meta: {
        title: 'Nutzungsbedingungen',
        description: 'Die Bedingungen für die Nutzung der Website von Happy Hacking Space: Inhalte, Lizenzen, Events, der Shop und Haftung.'
      },
      title: 'Nutzungsbedingungen',
      lead: 'Die Regeln für die Nutzung dieser Website, kurz und in einfachen Worten.',
      sections: {
        operator: {
          title: 'Wer die Website betreibt',
          p1:
            'Diese Website wird von {legalName} betrieben, einem eingetragenen gemeinnützigen Verein ({registry}), öffentlich bekannt als {publicName}.',
          p2: 'Adresse: {address}. E-Mail: <mail>{email}</mail>.'
        },
        use: {
          title: 'Nutzung der Website',
          p1:
            'Die Nutzung der Website ist kostenlos und braucht kein Konto. Sie zu lesen, Links darauf zu teilen und ihre Feeds, ihren Kalender und ihre maschinenlesbaren Endpunkte zu nutzen, ist ausdrücklich willkommen.',
          p2:
            'Bitte greif die Website nicht an, überlaste sie nicht und nutze sie nicht, um gegen Gesetze zu verstoßen. Wenn du ein Sicherheitsproblem findest, melde es über unsere <security>Sicherheitsrichtlinie</security>.'
        },
        content: {
          title: 'Inhalte und Lizenzen',
          list: {
            projects: '<b>Die Projekte</b> sind Open Source, jedes unter der Lizenz in seinem eigenen Repository.',
            site: '<b>Texte und Fotos der Website</b> gehören {publicName}, sofern nicht anders angegeben.',
            brand: '<b>Unser Name und unsere Logos:</b> Die <brand>Markenseite</brand> stellt sie bereit und erklärt, wie man sie verwendet.'
          }
        },
        events: {
          title: 'Events und Verhaltenskodex',
          p1:
            'Wer an unseren Events teilnimmt, online oder vor Ort, hält sich an unseren <conduct>Verhaltenskodex</conduct>. Dort steht auch, wie man ein Problem meldet.'
        },
        shop: {
          title: 'Shop',
          p1:
            'Ein Shop ist in Vorbereitung. Sobald Zahlungen möglich sind, werden dort die Verkaufsbedingungen veröffentlicht, bevor irgendetwas gekauft werden kann.'
        },
        warranty: {
          title: 'Keine Gewährleistung',
          p1:
            'Wir tun unser Bestes, damit die Website stimmt und läuft, stellen sie aber so bereit, wie sie ist. Eventzeiten, Türstatus, Live-Daten und andere Angaben können falsch oder veraltet sein. Für unsere Software gelten die Gewährleistungsbedingungen ihrer jeweiligen Lizenz.'
        },
        liability: {
          title: 'Haftung',
          p1:
            'Soweit gesetzlich zulässig, haftet {publicName} nicht für Schäden, die aus der Nutzung der Website oder dem Vertrauen auf sie entstehen. Das schränkt keine Haftung ein, deren Beschränkung das Gesetz nicht erlaubt.'
        },
        law: { title: 'Anwendbares Recht', p1: 'Für diese Bedingungen gilt das Recht der Republik Türkei.' },
        changes: { title: 'Änderungen', p1: 'Wir können diese Bedingungen aktualisieren. Wenn wir das tun, ändern wir diese Seite und das Datum oben.' },
        contact: { title: 'Kontakt', p1: 'Fragen zu diesen Bedingungen? Schreib an <mail>{email}</mail>.' }
      }
    }
  },
  give: {
    meta: {
      title: 'Förderung',
      description: 'Für Unternehmen, Stiftungen und Institutionen: wie ihr Happy Hacking Space mit Räumen, Hardware, Events und Menschen unterstützen könnt.'
    },
    title: 'Förderung',
    lead: 'Für Unternehmen, Stiftungen und Institutionen, die wollen, dass mehr Menschen in {city} Dinge mit Computern bauen.',
    noMoney: {
      label: 'vor allem anderen',
      title: 'Wir nehmen keine Geldspenden an.',
      body:
        'Nicht per Überweisung, nicht per Karte, nicht in bar. Worum wir stattdessen bitten, sind Sachleistungen: ein Raum, ein Laptop, eine Catering-Rechnung, die ihr direkt bezahlt, ein Abend, den eure Entwicklerinnen und Entwickler uns schenken. So bleibt die Buchhaltung einfach und jede Unterstützung sichtbar.'
    },
    ledger: {
      title: 'Was wir bekommen und was wir ausgegeben haben',
      lead: 'Jedes Geschenk und jede Lira, die der Verein ausgibt, aus derselben Liste, die wir auch für uns selbst führen. Sie wird aktualisiert, sobald wir etwas eintragen.',
      stats: {
        given: 'erhalten, als Sachen und als Geld',
        spent: 'vom Verein ausgegeben',
        items: 'Dinge sind heute im Space',
        people: 'Menschen und Firmen haben etwas gegeben'
      },
      needed: {
        title: 'Was noch fehlt',
        lead: 'Was dem Space gerade fehlt. Wenn ihr etwas davon geben könnt, schreibt uns, und wir sagen euch, wohin ihr es bringen könnt.',
        offer: 'Das kann ich geben',
        subject: 'Ich kann geben: {item}'
      },
      filters: { all: 'Alles', given: 'Erhalten', spent: 'Ausgegeben' },
      cols: { date: 'Datum', item: 'Was', category: 'Wofür', from: 'Von', value: 'Wert' },
      us: 'Der Verein',
      noValue: 'nicht bewertet',
      more: 'Alle {count} anzeigen',
      note: 'Die Werte sind Schätzungen in türkischer Lira. Unterstützer sind so genannt, wie sie es sich gewünscht haben.',
      categories: {
        utilities: 'Nebenkosten und Räume',
        furniture: 'Möbel',
        electronics: 'Elektronik und Geräte',
        education: 'Bücher und Lernen',
        food: 'Essen und Trinken',
        support: 'Allgemeine Unterstützung',
        cleaning: 'Reinigung und Verbrauchsmaterial',
        media: 'Medientechnik',
        programs: 'Wettbewerbe und Programme',
        games: 'Spiele',
        other: 'Sonstiges'
      }
    },
    impact: {
      title: 'Was es schon gibt',
      lead: 'Gezählt aus dem Eventarchiv und der öffentlichen GitHub-Organisation, nicht von Hand geschrieben.',
      since: 'seit {date}',
      events: { label: 'Events', body: 'Treffen, Workshops, Hackathons und AMAs, jedes davon im öffentlichen Archiv.' },
      merges: { label: 'gemergte Pull Requests', body: 'Änderungen von Menschen, Bots ausgenommen, übernommen in unseren Open-Source-Code.' },
      repos: { label: 'öffentliche Repositories', body: 'Alles, was die Community baut, ist öffentlich.' },
      projects: { label: 'Tools', body: 'Ausgewählte Open-Source-Tools, die die Community baut und pflegt.' },
      contributors: { label: 'Mitwirkende', body: 'Menschen mit mindestens einem Commit in einem öffentlichen Repository.' },
      volunteers: { label: 'Ehrenamtliche', body: 'Die Leute, die den Space heute betreiben. Niemand von ihnen wird bezahlt.' },
      clubs: { label: 'Hochschulclubs', body: 'An der Dicle-Universität und der Universität Şırnak, dazu eine Schulabteilung.' }
    },
    ask: {
      title: 'Worum wir bitten',
      lead: 'Jedes davon wird direkt zu etwas, das die Leute hier nutzen können. Sagt uns, was ihr anbieten könnt, und wir sagen euch, wo es passt.',
      items: {
        host: {
          title: 'Räume',
          body: 'Ein Raum, ein Saal oder ein Labor für einen Abend oder ein Wochenende. Am Raum hängt, ob ein Event überhaupt stattfindet.'
        },
        hardware: {
          title: 'Hardware',
          body: 'Laptops für Leute, die keinen haben, Entwicklungsboards, Drucker, Bauteile. Geliehen oder geschenkt, sie bleibt im Einsatz.'
        },
        events: {
          title: 'Ein Event sponsern',
          body: 'Essen, Tee, Preise oder Raumkosten für einen Hackathon oder Workshop, von euch direkt an den Anbieter bezahlt.'
        },
        people: {
          title: 'Vortragende und Mentoren',
          body: 'Jemand aus eurem Team, der einen Vortrag hält, einen Workshop leitet oder bei einem Hackathon Projekte begutachtet.'
        },
        partner: {
          title: 'Partnerschaften und Sachförderung',
          body: 'Institutionelle Programme, Cloud-Guthaben, Lizenzen oder eine dauerhafte Vereinbarung mit einer Universität oder einem Unternehmen.'
        }
      }
    },
    where: {
      title: 'Wohin es geht',
      body:
        'In Events, die allen offenstehen, die zur Tür hereinkommen, und in Hardware, die bei Leuten landet, die sonst ohne auskommen müssten. Wir nennen keine Summe dafür, was ein Event kostet: Das schwankt zu stark für eine ehrliche Zahl. Fragt uns, und wir sagen euch, was ein bestimmtes Event braucht.'
    },
    thanks: {
      title: 'Wie wir Danke sagen',
      body: 'Wenn ihr wollt, steht euer Name auf der Seite des Events, das ihr möglich gemacht habt. Das versprechen wir, und das halten wir.'
    },
    transparency: {
      title: 'Mit wem ihr es zu tun habt',
      body: '{identity} Die eingetragene Anschrift und die Angaben stehen im <a>Impressum</a>.',
      open: 'Unser Code, unser Eventarchiv und die Leute, die den Space betreiben, sind alle öffentlich.'
    },
    contact: {
      title: 'Fangt mit einer E-Mail an',
      body: 'Schreibt, was ihr vorhabt. Ein Mensch aus dem Team antwortet.',
      individuals: 'Du willst als Einzelperson unterstützen? <a>So geht es</a>.'
    },
    supportLink: 'Du vertrittst ein Unternehmen oder eine Institution? <a>Lies unsere Seite zur Förderung</a>.'
  },
  shop: {
    meta: {
      title: 'Shop',
      description: 'Sticker von Happy Hacking Space. Zahlungen sind noch nicht möglich: Hol sie dir bei einem Treffen in {city} ab oder schreib uns.'
    },
    title: 'Shop',
    lead: 'Sticker aus {city}, für deinen Laptop. Füll jetzt einen Warenkorb; Zahlungen kommen später.',
    status: { closed: 'Zahlungen: noch nicht möglich', open: 'Zahlungen: möglich' },
    products: {
      pixelated: 'Pixel, so wie wir sie mögen.',
      believeIt: 'Für die Nacht vor der Demo.',
      frenz: 'Für die Leute, mit denen du hackst.',
      fanta: 'Eine bekannte Dose, in unseren Farben.',
      minecraft: 'Klotzig, wie die besten Builds.',
      pack: 'Alle fünf Sticker in einem Pack.'
    },
    meanwhile: {
      label: 'bis Zahlungen möglich sind',
      title: 'Hol sie dir jetzt',
      meetup: { title: 'Bei einem Treffen', body: 'Bei jedem Treffen liegen Sticker auf dem Tisch. Komm vorbei und nimm dir ein paar.', link: 'Nächste Events' },
      mail: { title: 'Per E-Mail', body: 'Schreib an <mail>{email}</mail>, was du willst und wo du bist. Wir sagen dir, wie du drankommst.' }
    },
    legal: {
      label: 'bevor die Kasse öffnet',
      title: 'Erst der Papierkram',
      body:
        'Bevor irgendwer bezahlen kann, veröffentlichen wir hier den Fernabsatzvertrag, das Formular zur Vorabinformation und die Rückgaberichtlinie, die das Gesetz verlangt. Bis dahin wird nichts berechnet.',
      seller: 'Verkäufer',
      registry: 'Register',
      address: 'Adresse',
      email: 'E-Mail'
    }
  }
}

export default dict
