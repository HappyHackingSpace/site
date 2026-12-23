import type { PartialDict } from '../server'

const dict: PartialDict = {
  client: {
    nav: {
      events: 'Événements',
      hackathons: 'Hackathons',
      workshops: 'Ateliers',
      amas: 'AMA',
      live: 'En direct',
      visit: 'Venir',
      projects: 'Projets',
      blog: 'Blog',
      philosophy: 'Philosophie',
      culture: 'Culture',
      stickers: 'Stickers',
      team: 'Personnes',
      rules: 'Règles',
      conduct: 'Code de conduite',
      support: 'Soutenir',
      contact: 'Contact',
      about: 'À propos',
      aboutLegal: 'À propos et mentions légales',
      brand: 'Marque',
      security: 'Sécurité',
      join: 'Rejoindre',
      home: 'Accueil de Happy Hacking Space',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      openTerminal: '$ ouvrir le terminal',
      language: 'Langue',
      groups: { happen: 'agenda', make: 'créer', belong: 'communauté', org: 'org' },
      shop: 'Boutique',
      clubs: 'Clubs',
      parents: 'Pour les parents',
      safety: 'Sécurité des personnes',
      philanthropy: 'Mécénat',
      privacy: 'Confidentialité',
      terms: 'Conditions'
    },
    terminal: {
      label: 'Terminal',
      close: 'échap pour fermer',
      welcome: 'Happy Hacking Space, {city}. Tape `help`.',
      help: {
        snow: 'activer ou désactiver le thème d’hiver',
        theme: 'changer de thème : main, winter, spring, summer, autumn ou auto',
        next: 'ce qui se passe cette semaine',
        tools: 'les outils qu’on construit, `man <tool>` pour un seul',
        rules: 'les règles, ou ouvre l’affiche n',
        log: 'ce que les gens font sur GitHub, en direct',
        ls: 'toutes les pages ; `open <page>` pour y aller',
        grep: 'cherche dans les événements, articles, projets et personnes',
        issues: 'du travail ouvert que tout le monde peut prendre',
        join: 'entrer',
        stats: 'les chiffres, en direct',
        fortune: 'une phrase de celles et ceux venus avant',
        glider: 'l’emblème hacker',
        jazari: 'qui a programmé des machines ici en premier',
        ctf: 'six flags sont cachés dans ce site',
        mcp: 'connecte ton agent IA à ce site',
        finger: 'allume les feuilles d’une personne dans le chêne',
        fox: 'trouve le renard à la porte'
      },
      log: { empty: 'Aucune activité chargée pour l’instant. Réessaie dans un moment.' },
      rules: { missing: 'Pas de règle {n}. Les règles vont de {first} à {last}.' },
      man: {
        missing: 'Pas de page de manuel pour {name}. Essaie `tools`.',
        ask: 'Quelle page de manuel veux-tu ? Essaie `man vt`.',
        name: 'NOM',
        about: 'À PROPOS',
        install: 'INSTALLER',
        source: 'SOURCE',
        meaning: ', « {meaning} » en kurde'
      },
      join: { opening: 'Ouverture de {url}' },
      open: { missing: 'Page introuvable : {page}. Essaie {pages}.', none: '(aucune)' },
      date: {
        base60: '{h};{m};{s} en base 60, comme on l’écrivait à Babylone. Vois-le dans l’argile :'
      },
      grep: {
        usage: 'Usage : grep <words>, par exemple `grep git workshop`.',
        none: 'Rien ne correspond à « {query} ».',
        down: 'La recherche est indisponible pour le moment.'
      },
      issues: {
        total: '{total} issues ouvertes que personne n’a prises. Les plus récentes accessibles aux débutants d’abord :',
        howTo: 'Commente pour dire que tu t’en occupes, puis ouvre une pull request. C’est la règle #2.',
        down: 'GitHub ne répond pas pour le moment.'
      },
      mcp: { intro: 'Connecte ton agent à ce site :', then: 'Puis demande-lui ce qui se passe cette semaine.' },
      ctf: {
        intro: 'Six flags sont cachés dans ce site. Format : HHS{...}. Trouvés : {found} sur {total}.',
        hints: {
          '1': 'Les développeurs gardent leurs outils ouverts. Toi aussi.',
          '2': 'On dit aux robots où ne pas aller. Lis ce qu’on leur dit.',
          '3': 'Demande à l’espace s’il est ouvert, puis regarde au-delà du body.'
        },
        submit: 'Soumets-en un avec `submit HHS{...}`. Tu as trouvé les six ? Montre-le à un meetup.'
      },
      submit: {
        usage: 'Usage : submit HHS{...}',
        https: 'Les flags ne peuvent être vérifiés qu’en HTTPS.',
        wrong: 'Ce n’est pas un flag. Continue à hacker.',
        all: 'Correct. Ça fait les {total}. Viens nous montrer ça à un meetup : tu as gagné un sticker.',
        some: 'Correct. {found} sur {total} trouvés.'
      },
      finger: { usage: 'usage : finger <github login>', lighting: 'On allume les feuilles de {login} dans le chêne.' },
      whoami: 'invité. Lance `join` pour changer ça.',
      stats: {
        events: '{n} événements depuis 2022',
        merges: '{n} pull requests fusionnées par des humains',
        tools: '{n} outils open source',
        stars: '{n} étoiles sur nos dépôts, en direct'
      },
      fortunes: {
        torvalds: { quote: 'Parler ne coûte rien. Montre-moi le code.', by: 'Linus Torvalds, 2000' },
        raymond: { quote: 'Publie tôt. Publie souvent.', by: 'Eric S. Raymond, La Cathédrale et le Bazar' },
        linusLaw: { quote: 'Avec assez d’yeux, tous les bugs sont superficiels.', by: 'Loi de Linus, nommée par Eric S. Raymond' },
        kay: { quote: 'La meilleure façon de prédire l’avenir, c’est de l’inventer.', by: 'Alan Kay' },
        dijkstra: { quote: 'La simplicité est la condition préalable de la fiabilité.', by: 'Edsger W. Dijkstra' },
        knuth: { quote: 'L’optimisation prématurée est la racine de tous les maux.', by: 'Donald Knuth' },
        babylon: { quote: 'Telle est la procédure.', by: 'la fin des algorithmes sur les tablettes d’argile babyloniennes, vers 1800 av. J.-C.' },
        mentor: { quote: 'Mon crime est celui de la curiosité.', by: 'The Mentor, Phrack #7, 1986' },
        blinkenlights: { quote: 'Zo relaxen und watschen der blinkenlichten.', by: 'panneau de salle informatique, début des années 1960' },
        stallman: { quote: 'Je te souhaite un happy hacking.', by: 'Richard Stallman, à propos de la formule d’adieu qu’il a inventée' }
      },
      glider: {
        about: 'Le planeur du Jeu de la vie de Conway, proposé comme emblème hacker en 2003.',
        moves: 'Il avance d’une case en diagonale toutes les quatre générations. Dessine sur la grille de l’accueil pour faire le tien.',
        link: '/culture#emblem : l’histoire, et une grille pour jouer'
      },
      jazari: {
        line1: 'Ismail al-Jazari servait la cour artukide d’Amed. Son Livre de la connaissance',
        line2: 'des procédés mécaniques ingénieux fut achevé à Amed en 1206.',
        line3: 'Il explique comment construire 50 machines. L’une, un automate musicien, jouait',
        line4: 'le rythme réglé par des chevilles sur un tambour : l’une des premières machines programmables.',
        line5: 'De l’open source, il y a 820 ans, dans cette ville.'
      },
      door: {
        unknown: 'Aucun signal de la serrure pour le moment.',
        stale: 'La serrure a signalé {state} en dernier. Rien de plus récent.',
        staleOn: 'La serrure a signalé {state} en dernier le {date}. Rien de plus récent.',
        open: 'La porte est déverrouillée : quelqu’un est dans l’espace. Passe nous voir.',
        closed: 'La porte est verrouillée. Personne n’est là pour le moment.'
      },
      fox: 'Le renard vit à la porte de la vieille ville, en bas de chaque page.',
      sudo: 'La règle #2 dit : fais-le. Mais pas comme ça.',
      notFound: '{cmd} : commande introuvable. Tape `help`.'
    },
    oak: {
      flatAria: 'Un chêne qui a poussé sur {weeks} semaines de HHS : une branche par projet, une feuille par pull request fusionnée.',
      now: 'maintenant',
      replay: 'rejouer les semaines',
      arrowKeys: 'les flèches marchent',
      weekAria: 'Le chêne tel qu’il était la semaine du {week}',
      nowAria: 'Maintenant',
      noEvent: 'Aucun événement cette semaine-là.',
      merged: '{n} fusionnées.',
      findLeaves: 'trouve tes feuilles',
      placeholder: 'ton identifiant GitHub',
      count: {
        leaves: { one: '1 feuille', other: '{n} feuilles' },
        people: { one: '1 personne', other: '{n} personnes' },
        pullRequests: { one: '1 pull request', other: '{n} pull requests' },
        projects: { one: '1 projet', other: '{n} projets' }
      },
      repoLeaves: '<repo/> : {leaves} de {people} depuis {since}. Sa branche est allumée.',
      repoEmpty: 'Rien n’a encore été fusionné dans {repo}.',
      mine: '<login/> a fait pousser {leaves} sur {repos} depuis {since}. Elles sont allumées.',
      moreRepos: '{repos} et {n} autres',
      mineEmpty: 'Pas encore de feuilles pour {login}. La tienne pousse la semaine où ta première pull request est fusionnée. <a>Prends quelque chose</a>',
      sprouted: 'vient de pousser : {who} {what} {repo}',
      hover: {
        weekOf: 'Semaine du {week}',
        merge: '{who} a fusionné une pull request dans {repo}.',
        mergeFoot: 'une feuille, un merge. clique pour ouvrir le projet',
        repo: '{pullRequests} fusionnées par {people} depuis {since}.',
        repoFoot: 'une branche par projet. clique pour l’ouvrir',
        year: '{projects} ont eu un premier merge cette année. Chacun est une branche de cette charpentière.',
        yearFoot: 'une charpentière par année',
        series: '{count} meetups depuis {since}. La racine pousse un peu après chacun.',
        seriesFoot: 'une racine par série de meetups. clique pour les événements',
        acorn: 'un gland : {kind}. clique pour l’ouvrir',
        acornKinds: { workshop: 'un atelier', hackathon: 'un hackathon', event: 'une conférence ou un événement ponctuel' },
        wood: 'Ce bois a poussé la semaine du {week}',
        woodEmpty: 'Le tronc s’épaissit chaque semaine, événements ou pas.',
        woodFoot: '{n} semaines depuis le premier événement'
      }
    },
    fox: {
      says: {
        open: 'La porte est ouverte. Quelqu’un est dans l’espace en ce moment.',
        locked: 'La porte est fermée à clé, alors je fais la sieste. Viens au prochain meetup.',
        unknown: 'La serrure n’a rien signalé depuis un moment, je ne sais pas si quelqu’un est là.',
        next: 'Prochain : {title}, {when}.',
        merged: '{who} a fusionné dans {repo}.',
        mergedDetail: '{who} a fusionné dans {repo} : {detail}.',
        activity: '{who} {what} {repo}.',
        activityDetail: '{who} {what} {repo} : {detail}.',
        moon: 'Ce soir au-dessus des remparts : {moon}, éclairée à {lit} %.'
      },
      scene: {
        aria: '{city} la nuit : les remparts de basalte et leur porte, le pont aux Dix Yeux sur le Tigre, et la lune de ce soir, {moon}.',
        ariaOpen: '{city} la nuit : les remparts de basalte et leur porte, le pont aux Dix Yeux sur le Tigre, et la lune de ce soir, {moon}. La porte de la ville est éclairée parce que la porte de l’espace est ouverte.',
        wake: 'Réveille le renard',
        ask: 'Demande au renard ce qui se passe',
        caption: '{city} ce soir, {moon}'
      },
      moon: {
        newMoon: 'nouvelle lune',
        waxingCrescent: 'premier croissant',
        firstQuarter: 'premier quartier',
        waxingGibbous: 'gibbeuse croissante',
        fullMoon: 'pleine lune',
        waningGibbous: 'gibbeuse décroissante',
        lastQuarter: 'dernier quartier',
        waningCrescent: 'dernier croissant'
      },
      rules: {
        zero: "Après la moisson, le champ est couvert de chaume. Un renard en dégage un coin, et une pousse sort de la terre libérée.",
        excellent: 'Un renard s’approche d’une personne nouvelle assise seule et s’assoit à côté d’elle.',
        doOcracy: 'Il manque une brique dans un mur. Un renard arrive et la remet sans demander à personne.',
        owing: 'Un renard envoie un vaisseau du Jeu de la vie à travers une grille vers un renard plus jeune, qui s’illumine quand il arrive.'
      }
    },
    live: {
      line: '<who/> <what/> <repo/>',
      activity: {
        pushed: 'a pushé sur',
        mergedPr: 'a fusionné une pull request dans',
        openedPr: 'a ouvert une pull request dans',
        reviewedPr: 'a relu une pull request dans',
        openedIssue: 'a ouvert une issue dans',
        closedIssue: 'a fermé une issue dans',
        commented: 'a commenté dans',
        starred: 'a mis une étoile à',
        forked: 'a forké',
        released: 'a publié',
        created: 'a créé'
      },
      ago: { s: 'il y a {n} s', m: 'il y a {n} min', h: 'il y a {n} h', d: 'il y a {n} j' },
      span: { s: '{n} s', m: '{n} min', h: '{n} h', d: '{n} j' },
      countdownDays: '{n} j',
      countdown: 'T-{time}',
      spanDays: '{d} j {h} h {m} min',
      spanHours: '{h} h {m} min {s} s',
      door: {
        states: { open: 'ouverte', closed: 'fermée' },
        openText: 'Quelqu’un est dans l’espace en ce moment.',
        closedText: 'Personne n’est dans l’espace en ce moment.',
        unknownText: 'Le capteur de la porte ne répond pas.',
        staleText: 'Le capteur de la porte n’a rien signalé récemment.',
        noSignal: 'porte : pas de signal',
        lastSeen: 'porte : vue {state} en dernier',
        lastSeenOn: 'porte : vue {state} en dernier le {day}',
        state: 'porte {state}',
        stateFor: 'porte {state}, {span}'
      },
      cityTime: '{city} {time}',
      happeningNow: 'en ce moment',
      happeningNowTitle: 'en ce moment : {title}',
      nextIn: '{title} dans <time/>',
      feedNote: 'en direct de github, actualisé toutes les 30 s',
      board: {
        cityTime: 'heure de {city}',
        door: 'porte',
        doorLastSeen: 'porte, vue {state} en dernier {day}',
        noSignal: 'pas de signal',
        nextEvent: 'prochain événement',
        stars: 'étoiles, tous les dépôts'
      },
      stream: {
        streaming: 'en direct maintenant',
        checking: 'vérification du stream…',
        offAir: 'hors antenne',
        onAir: 'à l’antenne',
        onAirTitle: 'à l’antenne : {title}',
        watching: '{n} spectateurs',
        started: 'commencé {ago}'
      }
    },
    home: {
      copy: { copy: 'Copier la commande', copied: 'Copié', copiedStatus: 'Copié dans le presse-papiers' },
      board: { day: 'jour', time: 'heure', event: 'événement', where: 'lieu', status: 'statut' },
      tool: { kurdishFor: '« {meaning} » en kurde' },
      drum: {
        voices: { lowDrum: 'tambour grave', highDrum: 'tambour aigu', harp: 'harpe', flute: 'flûte' },
        aria: 'Un tambour à chevilles qui tourne et soulève quatre leviers',
        pegs: 'Chevilles : quatre voix sur seize pas',
        peg: '{voice}, pas {step}',
        play: 'Tourne le tambour',
        stop: 'Arrête le tambour',
        clear: 'Retire toutes les chevilles',
        soundNote: 'le son ne joue qu’après ton clic'
      }
    },
    life: {
      sandbox: {
        patterns: {
          glider: 'planeur',
          gun: 'canon à planeurs',
          rPentomino: 'r-pentomino',
          acorn: 'gland'
        },
        notes: {
          glider: 'L’emblème hacker. Cinq cellules qui marchent pour toujours.',
          gun: 'Le canon de Gosper, 1970 : le premier motif trouvé qui grandit sans fin. Il tire un planeur toutes les 30 générations.',
          rPentomino: 'Cinq cellules qui restent chaotiques pendant 1 103 générations.',
          acorn: 'Sept cellules qui mettent 5 206 générations à se stabiliser.'
        },
        status: 'gén. {gen} / {alive} vivantes',
        board: 'Grille du Jeu de la vie, {alive} cellules vivantes. Clique sur les cellules pour les basculer.',
        run: 'Lancer',
        pause: 'Pause',
        step: 'Pas à pas',
        clear: 'Effacer',
        draw: 'Clique ou glisse sur la grille pour dessiner.'
      },
      decay: {
        generation: 'génération {n}',
        alive: '{n} cellules vivantes',
        reseed: 'réensemencer'
      },
      clock: {
        label: '{h} heures, {m} minutes, {s} secondes en base 60',
        caption:
          'L’heure à {city} en ce moment, heures, minutes et secondes, écrite comme un scribe babylonien écrivait les nombres. Un zéro est un espace vide : leur signe pour le marquer est venu plus tard.'
      }
    },
    events: {
      search: {
        label: 'Cherche dans tous les événements',
        noHits: 'Aucun événement ne mentionne « {q} ».'
      },
      archive: {
        cell: '{titles}, semaine {week} de {year}',
        empty: 'Pointe une case allumée.',
        months: { jan: 'janv', feb: 'févr', mar: 'mars', apr: 'avr', may: 'mai', jun: 'juin', jul: 'juil', aug: 'août', sep: 'sept', oct: 'oct', nov: 'nov', dec: 'déc' }
      }
    },
    misc: {
      snow: {
        started: 'Qu’il neige.',
        stopped: 'La neige est coupée sur tout le site. `snow` la ramène.'
      },
      theme: 'Thème : {theme}. Changer avec `theme main`, `theme winter`, `theme spring`, `theme summer`, `theme autumn` ou `theme auto`.',
      newsletter: {
        name: 'Nom',
        namePlaceholder: 'Ton nom',
        email: 'E-mail',
        submit: 'S’inscrire',
        sending: 'Inscription en cours',
        done: 'Tu es sur la liste. À bientôt dans ta boîte mail.',
        failed: 'L’inscription a échoué. Réessaie plus tard.',
        unavailable: 'La newsletter n’est pas encore en place.',
        rateLimited: 'Trop de tentatives. Attends quelques minutes.',
        badEmail: 'Cette adresse e-mail n’a pas l’air correcte.',
        noName: 'Écris ton nom, s’il te plaît.',
        emailPlaceholder: "Ton adresse e-mail",
        note: "Désinscription à tout moment. Ce que nous faisons de ton adresse : {privacy}.",
        privacy: "politique de confidentialité"
      },
      video: {
        play: 'Lire {title}'
      }
    },
    shop: {
      products: {
        pixelated: 'Pixelated',
        believeIt: 'Believe it',
        frenz: 'Frenz',
        fanta: 'Fanta, édition HHS',
        minecraft: 'Minecraft, édition HHS',
        pack: 'Pack de stickers'
      },
      priceSoon: 'prix bientôt',
      add: 'Ajouter au panier',
      addNamed: 'Ajouter {name} au panier',
      inCart: 'dans le panier : {n}',
      cart: {
        title: 'panier',
        empty: 'Rien ici pour l’instant. Choisis un sticker.',
        count: 'articles : {n}',
        more: 'Un {name} de plus',
        less: 'Un {name} de moins',
        remove: 'Retirer {name}',
        max: '{n} maximum de chaque.',
        total: 'total',
        totalLater: 'Le total sera fixé à l’ouverture des paiements.',
        clear: 'Vider le panier',
        added: '{name} ajouté. Articles dans le panier : {n}.',
        changed: '{name} : {n} dans le panier.',
        removed: '{name} retiré.',
        cleared: 'Le panier est vide.'
      },
      checkout: {
        button: 'Passer au paiement',
        sending: 'Passage au paiement...',
        paymentsClosed:
          'Les paiements ne sont pas encore ouverts. En attendant, <meetup>récupère tes stickers à un meetup</meetup> ou écris à <mail>{email}</mail> avec le contenu de ton panier.',
        notPriced: 'Certains n’ont pas encore de prix, donc ils ne peuvent pas être payés en ligne. Écris à {email} et on trouvera une solution.',
        badCart: 'Le panier n’a pas pu être lu. Vide-le et réessaie.',
        unknownItem: 'Un article du panier n’est plus dans la boutique. Retire-le et réessaie.',
        badQuantity: 'Chaque article peut être commandé de 1 à {max} fois.',
        tooManyItems: 'Ça fait trop de lignes pour une seule commande.',
        soldOut: 'Un article du panier est épuisé. Retire-le et réessaie.',
        failed: 'Le paiement n’a pas démarré. Réessaie, ou écris à {email}.'
      }
    }
  },
  common: {
    voices: "Avec leurs mots",
    skip: 'Aller au contenu',
    siteDescription: 'Un hackerspace associatif à {city}. Outils de sécurité open source, événements, hackathons et ateliers, ouverts à toute personne qui veut apprendre.',
    footer: {
      identity: '{publicName} est le nom public de {legalName}, une association à but non lucratif enregistrée ({registry}).',
      sitemap: 'Plan du site',
      emblem: 'L’emblème hacker',
      signoff: 'Happy hacking.'
    },
    notFound: {
      title: 'Cette page s’est éteinte.',
      body: 'Dans le Jeu de la vie, la plupart des motifs finissent comme ça. Ce qui vivait ici a été déplacé ou n’a jamais existé. Essaie le terminal, ou retourne là où les choses sont vivantes.',
      home: 'Retour à l’accueil',
      terminal: 'Ouvrir le terminal',
      error: 'cd: aucun fichier ou dossier de ce type'
    }
  },
  home: {
    status: { today: 'aujourd’hui', tomorrow: 'demain', inDays: 'dans {n} jours' },
    hero: {
      lede: 'Nous sommes des hackers de Mésopotamie et des environs qui hackent ensemble. Code ouvert, portes ouvertes, chaque semaine à {city}.',
      join: 'Rejoins-nous',
      oak: 'Ce chêne, ce sont {weeks} semaines de HHS, poussées à partir de nos archives. Chacune des {merges} pull requests fusionnées est une touffe de feuilles en forme de <pattern/>, sur la branche de son projet. Chaque année est une charpentière, chaque série de meetups une racine, et chaque atelier, hackathon et conférence un gland au sol. Survole n’importe quoi pour voir ce que c’est. Les nouveaux merges poussent sous tes yeux.'
    },
    departures: {
      title: 'Chaque semaine, quelque chose part.',
      lede: 'Des meetups dans les cafés de {city}, des conférences en ligne, des ateliers que tout le monde peut animer. Choisis-en un et viens. Personne ne vérifie ce que tu sais.',
      all: 'Les {count} événements depuis {year}'
    },
    jazari: {
      kicker: 'Amed, 1206',
      title: 'Quelqu’un dans cette ville a programmé une machine il y a 820 ans.',
      p1: 'Ismail al-Jazari servait la cour artukide d’Amed. En 1206, à Amed, il acheva le <em>Livre de la connaissance des procédés mécaniques ingénieux</em> : cinquante machines, chacune avec les instructions pour la construire.',
      p2: 'L’une était un orchestre de musiciens automates. Des chevilles sur un tambour qui tourne soulevaient des leviers qui les faisaient jouer, donc déplacer les chevilles changeait la musique. C’est sans doute l’une des premières machines programmables, et il a écrit comment elle marchait pour que n’importe qui puisse la construire.',
      try: 'Déplace les chevilles et tourne le tambour.'
    },
    tools: {
      title: 'On construit, en public, les outils avec lesquels on voulait apprendre.',
      stars: '<count/> étoiles sur nos dépôts, comptées en direct.',
      more: 'Voir les {count} sur GitHub',
      patternHint: 'Chaque motif naît du nom de l’outil. Survole pour le lancer.',
      agentTitle: 'Ton agent peut s’en servir aussi.',
      agentBody: 'Chaque outil est livré comme skill pour Claude Code, Codex et Gemini CLI. Les machines ont aussi <llms/>, <ics/> et <spaceapi/>.',
      mcpHint: 'La deuxième ligne connecte ton agent à ce site : demande-lui ce qui se passe cette semaine, ou si l’espace est ouvert.',
      skills: 'Comment marchent les skills'
    },
    rules: {
      title: 'Trois règles. Le reste dépend de qui se présente.'
    },
    photos: {
      wall: 'Toutes les personnes qui ont contribué à Happy Hacking Space sur GitHub, autour du smiley HHS'
    },
    kinds: {
      title: 'En plus des meetups hebdomadaires.',
      hackathons: { label: 'hackathons', body: 'Un week-end et un problème de cette ville.' },
      workshops: { label: 'ateliers', body: 'IA, Git, impression 3D, électronique, animés par des membres.' },
      events: { label: 'événements', body: 'Clubs, conférences, rencontres et journées open source, tous archivés.' },
      amas: { label: 'AMA', body: 'Des gens qu’on voulait interroger, qui répondent en direct.' },
      posts: { label: 'articles', body: 'Ce que les membres ont construit et appris, mis par écrit.' }
    },
    cta: {
      title: 'Viens une fois.',
      body: 'C’est toute la candidature. Rejoins la communauté sur WhatsApp pour entendre parler du prochain meetup, puis viens dire bonjour. Les débutants, c’est tout l’intérêt.',
      join: 'Rejoindre la communauté',
      github: 'Commencer sur GitHub'
    },
    activity: {
      label: '{total} pull requests fusionnées par des humains ces {weeks} dernières semaines',
      day: '{date} : {count} fusionnées',
      caption: '{total} pull requests fusionnées par des humains en {weeks} semaines. Un carré, un jour.'
    },
    patterns: {
      merge: { name: 'planeur', meaning: 'une pull request fusionnée. L’emblème hacker : petit, et il ne s’arrête jamais.' },
      meetup: { name: 'clignotant', meaning: 'un meetup hebdomadaire. Période deux : il revient toujours, toujours au même endroit.' },
      workshop: { name: 'vaisseau', meaning: 'un atelier. Il transporte quelque chose à l’autre bout de l’univers.' },
      hackathon: { name: 'R-pentomino', meaning: 'un hackathon. Cinq cellules qui restent chaotiques pendant 1 103 générations.' },
      event: { name: 'pi-heptomino', meaning: 'une conférence, un AMA ou un événement ponctuel. Il devient plus grand que ce qu’il était au départ.' }
    }
  },
  culture: {
    metaTitle: 'Culture',
    metaDescription: 'L’emblème hacker, l’éthique hacker, et la longue lignée de bâtisseurs de Mésopotamie à laquelle appartient Happy Hacking Space.',
    title: 'Culture hacker',
    lead: 'Les hackerspaces n’ont pas commencé avec nous, et le hacking n’a pas commencé avec les ordinateurs. Voici la lignée dans laquelle on s’inscrit, et les symboles qu’on porte.',
    chapters: 'Chapitres',
    chapter: 'Chapitre {n}',
    gliderLabel: 'L’emblème hacker, un planeur',
    lineage: {
      procedure: 'Les scribes babyloniens écrivent des procédures pas à pas sur l’argile et les terminent par « Telle est la procédure. »',
      jazari: 'À Amed, al-Jazari achève un livre de cinquante machines et de la façon de les construire.',
      hack: 'Le mot « hacking » apparaît dans les comptes rendus du Tech Model Railroad Club du MIT. Il veut dire bricoler.',
      life: 'Le Jeu de la vie de Conway est publié. Cinq de ses cellules deviennent un planeur.',
      ethic: 'Steven Levy met par écrit l’éthique hacker. Le Chaos Computer Club ajoute deux lignes sur les données.',
      emblem: 'Eric S. Raymond propose le planeur comme emblème hacker.',
      spaces: 'Les design patterns des hackerspaces sont présentés au 24e Chaos Communication Congress.'
    },
    emblem: {
      kicker: 'l’emblème hacker',
      title: 'Cinq cellules qui marchent pour toujours.',
      p1: 'En 1970, la chronique de Martin Gardner dans <em>Scientific American</em> présente le Jeu de la vie de John Conway : une grille où chaque cellule vit ou meurt en comptant ses voisines. Deux règles, aucun joueur, un comportement sans fin.',
      p2: 'Une forme, le planeur, avance d’une case en diagonale toutes les quatre générations, pour toujours. En 2003, Eric S. Raymond l’a proposé comme emblème hacker : le Jeu de la vie est né à peu près en même temps qu’Internet et Unix, et le planeur est ce que les hackers trouvent beau dans les trois. Des règles simples, des résultats surprenants.',
      p3: 'Il n’appartient à personne. Quiconque partage la culture peut l’utiliser, avec une condition que Raymond a posée : il désigne celles et ceux qui construisent, pas celles et ceux qui s’introduisent. Tu le trouveras à la fin du titre de notre page d’accueil.',
      p4: 'Lance la grille. Puis charge le canon à planeurs et regarde l’emblème naître.'
    },
    jazari: {
      kicker: 'amid, 1206',
      title: 'La première machine programmable de cette ville.',
      p1: 'Ismail al-Jazari a servi la cour artukide d’Amed pendant environ vingt-cinq ans. Son <em>Livre de la connaissance des procédés mécaniques ingénieux</em> fut achevé à Amed en 1206. Il décrit cinquante machines, des horloges à eau aux automates, chacune avec des instructions pour que quelqu’un d’autre puisse la construire.',
      p2: 'L’une d’elles était un bateau de musiciens automates. Des chevilles sur un tambour qui tourne soulevaient des leviers qui les faisaient jouer, donc déplacer les chevilles changeait le rythme. C’est sans doute l’une des premières machines programmables. Publier comment elle marchait, c’est ce qui nous parle le plus.'
    },
    procedure: {
      kicker: 'vers 1800 av. J.-C.',
      title: '« Telle est la procédure. »',
      p1: 'En aval sur le Tigre et l’Euphrate, les scribes babyloniens résolvaient des problèmes sur des tablettes d’argile, pas à pas, en base 60. Beaucoup se terminent par la même phrase : « Telle est la procédure. » En 1972, Donald Knuth les a lues comme des algorithmes, des méthodes générales écrites pour que n’importe qui puisse les suivre.',
      p2: 'La base 60 est toujours à ton poignet : soixante secondes, soixante minutes. La Mésopotamie écrit des procédures depuis un moment.'
    },
    hack: {
      kicker: '1955',
      title: 'Hacker voulait dire bricoler. Ça le veut toujours.',
      p1: 'Le mot apparaît pour la première fois dans les comptes rendus du Tech Model Railroad Club du MIT le 5 avril 1955 : toute personne « travaillant ou hackant sur le système électrique » doit d’abord couper le courant. Un hack, c’était un travail astucieux et ludique.',
      p2: 'C’est le sens de notre nom. Quand on dit happy hacking, on veut dire démonter quelque chose pour voir comment ça marche et le remonter en mieux. Richard Stallman dit avoir inventé « happy hacking » comme formule d’adieu : je te souhaite un happy hacking.'
    },
    ethic: {
      kicker: '1984',
      title: 'L’éthique hacker.',
      p1: 'Steven Levy a mis par écrit ce que croyaient les premiers hackers : l’accès à tout ce qui peut t’apprendre comment marche le monde doit être illimité, l’information doit être libre, on juge les gens sur leur hacking et rien d’autre, et les ordinateurs peuvent créer de l’art et changer des vies. Le Chaos Computer Club a ajouté deux lignes : ne pas salir les données des autres, et rendre publiques les données publiques tout en protégeant les données privées.',
      p2: 'Nos <a>trois règles</a> reposent là-dessus, et l’éthique complète y est listée.'
    },
    spaces: {
      kicker: '2007',
      title: 'Les hackerspaces, comme motif.',
      p1: 'Au 24e Chaos Communication Congress, à Berlin, Jens Ohlig et Lars Weiler ont présenté les design patterns des hackerspaces : comment garder un espace durable, indépendant, régulier et créativement chaotique. Des espaces ont ouvert partout dans le monde après ça.',
      p2: '« Soyez excellents les uns envers les autres » et la do-ocratie viennent de cette même tradition, par des espaces comme Noisebridge. HHS est celui de {city}, et le <a>meetup hebdomadaire régulier</a> est le motif qu’on garde.'
    },
    hhs: {
      title: "Happy Hacking Space, entre deux fleuves.",
      p1: "Notre premier événement a eu lieu à {city} en {year}. {count} événements plus tard, les rencontres, ateliers, AMA et hackathons sont toujours portés par celles et ceux qui viennent les faire.",
      p2: "Notre part de la lignée, événement par événement, est sur la <a>page à propos</a>. La prochaine entrée, c’est toi."
    },
    eras: {
      tape: { read: "Bande perforée, fais défiler de côté", chart: "Comment lire les trous", caption: "Si HHS avait existé en 1955, un téléscripteur aurait annoncé la rencontre ainsi : cinq trous par lettre. Pointe la bande pour la lire. La bande continue après le message, et pour la suite, le tableau suffit." },
      bbs: { dial: "Composer", hangup: "Raccrocher", mute: "Sans son", caption: "En 1984, tu aurais appelé HHS par modem. Appuie sur composer, puis tape HELP.", prompt: ">" },
      wiki: { caption: "Notre page telle qu’elle aurait été sur un wiki de hackerspaces en 2007. Tout y est vrai. Les wikis gardaient aussi des choses que la page ne montrait pas." },
      now: { door: "Porte", open: "ouverte", closed: "fermée", unknown: "pas de signal", next: "Prochain événement", none: "rien de prévu", merges: "Fusionné cette semaine", flag: "Le flag du jour n’est pas sur la page. Demande à la porte, dans le format que parlent tous les hackerspaces.", caption: "Et aujourd’hui, en direct. Sans époque." }
    }
  },
  rules: {
    zero: { title: "Une vie de pirêze ne se vit pas droit", meaning: "«Pirêze hayat doxrî yaşanmaz.» Le pirêze, c’est le chaume qui reste dans le champ après la moisson. À Amed, le mot veut aussi dire mensonge.", body: "Tant que le chaume couvre la terre, rien de neuf ne pousse. Dégage-le d’abord : dis ce qui est vrai, sur le code, sur les autres et sur cette ville. Les trois autres règles reposent sur ce sol.", read: "Lire l’essai" },
    items: {
      '1': {
        title: 'Soyez excellents les uns envers les autres',
        body: 'Tout le reste repose là-dessus. Sois en désaccord sur le code, jamais sur les personnes. Aide la personne qui arrive comme quelqu’un t’a aidé un jour.'
      },
      '2': {
        title: 'Do-ocratie',
        body: 'Si tu veux que quelque chose soit fait, fais-le. Personne n’a besoin de permission pour réparer ce qui est cassé, lancer le projet ou organiser l’événement. Mais garde la règle #1 en tête pendant que tu le fais.'
      },
      '3': {
        title: 'Savoir, c’est devoir',
        body: 'Ce que tu sais n’est pas à garder pour toi. Anime l’atelier, écris le README, réponds à la question que tu t’es posée un jour.'
      }
    },
    index: {
      metaTitle: 'Règles',
      metaDescription: 'Les trois règles de Happy Hacking Space, et l’éthique hacker dont elles viennent.',
      title: 'Trois règles',
      lead: 'Le règlement est court exprès. Retiens celles-ci et tu sais comment ça marche ici.',
      ruleLabel: 'Règle {n} : ',
      poster: 'ouvre l’affiche et imprime-la',
      originTitle: 'D’où viennent les règles',
      origin:
        '« Soyez excellents les uns envers les autres » et la do-ocratie, c’est comme ça que des hackerspaces comme Noisebridge fonctionnent depuis des années. En dessous, il y a l’éthique hacker, plus ancienne : Steven Levy l’a mise par écrit en 1984, et le Chaos Computer Club a ajouté deux lignes sur les données qui comptent encore plus pour un espace qui construit des outils de sécurité.',
      originLink: 'l’histoire derrière'
    },
    ethic: {
      access: 'L’accès aux ordinateurs, et à tout ce qui peut t’apprendre comment marche le monde, doit être illimité et total.',
      information: 'Toute information doit être libre.',
      authority: 'Méfie-toi de l’autorité. Encourage la décentralisation.',
      judged: 'Les hackers doivent être jugés sur leur hacking, pas sur leurs diplômes, leur âge, leur origine ou leur position.',
      art: 'On peut créer de l’art et de la beauté sur un ordinateur.',
      better: 'Les ordinateurs peuvent changer ta vie en mieux.',
      litter: 'Ne salis pas les données des autres.',
      publicData: 'Rends publiques les données publiques, protège les données privées.'
    },
    poster: {
      metaTitle: 'Règle #{n} : {title}',
      kicker: 'Happy Hacking Space, règle',
      tagline: 'Un espace communautaire pour<br/>hackers, bricoleurs, explorateurs',
      print: 'Imprimer cette affiche'
    }
  },
  events: {
    index: {
      metaDescription: 'Meetups, ateliers et conférences de Happy Hacking Space à {city} et en ligne.',
      title: 'Événements',
      lead: '{count} événements depuis {since}. Ouverts à tous. Les horaires sont à l’heure de {city}, UTC+3.',
      subscribe: '+ s’abonner dans ton agenda',
      departing: 'Départs imminents',
      status: { today: 'aujourd’hui', tomorrow: 'demain', inDays: 'dans {n} jours' },
      archiveTitle: 'Tous les événements qu’on a organisés',
      archiveLead: 'Une ligne par année, une case par semaine. Les cases plus lumineuses ont eu plus d’un événement.',
      wall: {
        title: 'Le mur d’affiches',
        lead: '{posters} affiches ont annoncé {events} événements. Survolez-en une pour la voir ; le chiffre indique combien d’événements elle a annoncés.'
      },
      glossary: {
        title: 'Les mots que nous utilisons',
        lead: 'Les abréviations que tu verras dans nos discussions et nos publications.',
        items: {
          hhs: '<b>HHS</b> : Happy Hacking Space, c’est-à-dire nous.',
          weekly: '<b>Weekly</b> : HHS Weekly, notre rencontre hebdomadaire au local.',
          hhh: '<b>HHH</b> : Happy Hacker Hour, notre soirée mensuelle dans un café.',
          at: '<b>@lieu</b> : l’endroit où se trouve quelqu’un. « @nevada » veut dire au Nevada, un café de {city}.'
        }
      },
      years: 'Années',
      year: {
        summary: '{events}, {oneOffs}',
        summaryWithSeries: '{events}, {oneOffs}, {series}',
        eventsOne: '{n} événement',
        eventsOther: '{n} événements',
        oneOffs: '{n} ponctuels',
        series: '{n} séries'
      }
    },
    detail: {
      departed: 'parti {day}',
      canceled: 'annulé {day}',
      departing: 'départ {day}',
      seriesNumber: 'Numéro {n} de cet événement dans les archives',
      time: '{year}, de {start} à {end}, heure de {city}',
      canceledNote: 'Cet événement a été annulé.',
      where: 'lieu',
      directions: 'itinéraire',
      repeats: 'récurrence',
      hostedBy: 'animé par',
      attend: 'Rejoins la communauté pour participer',
      addToCalendar: 'Ajouter à l’agenda',
      next: 'Voir le prochain départ',
      recording: { label: 'Lire l’enregistrement', note: 'charge le lecteur YouTube' }
    },
    collection: {
      comingUp: 'À venir',
      past: 'Passés'
    },
    hackathons: {
      metaDescription: 'Hackathons et code jams organisés par Happy Hacking Space à {city}.',
      title: 'Hackathons',
      lead: 'Un week-end, un problème de cette ville, et une salle de gens qui décident de construire la réponse. Patrimoine culturel, transports, code jams.',
      guide: 'notre guide pour en gagner un',
      empty: 'Aucun hackathon n’est prévu pour le moment. Tu veux en organiser un ? C’est la règle #2.',
      partners: {
        title: 'Co-organisés avec des partenaires',
        lead: 'Des hackathons mondiaux avec une édition à {city}, menés avec d’autres.',
        spaceApps2026: 'Deux jours, gratuit, sur les données ouvertes de la NASA. Un membre était Local Lead pour la deuxième année et HHS partenaire local d’organisation, avec mentors et jury issus de la communauté.',
        spaceApps2025: 'Des membres de HHS dans l’équipe d’organisation, comme mentors des équipes et dans le jury.',
        daydream2025: 'L’édition locale de Daydream, la game jam mondiale pour les ados. 24 heures, cinq jeux.'
      }
    },
    workshops: {
      metaDescription: 'Ateliers pratiques à Happy Hacking Space : IA, Git, impression 3D, électronique et plus.',
      title: 'Ateliers',
      lead: 'L’IA pour les enfants et pour les femmes, Git comme un pirate, impression 3D, pixel art, labos d’électronique. Chaque atelier est animé par un membre qui l’a appris d’abord. Savoir, c’est devoir.',
      empty: 'Aucun atelier n’est prévu pour le moment. Tu sais quelque chose qui vaut la peine d’être enseigné ? Anime-en un.'
    },
    amas: {
      metaTitle: 'AMA',
      metaDescription: 'Des sessions de questions ouvertes avec des gens à qui la communauté voulait parler.',
      title: 'Demande-moi n’importe quoi',
      lead: 'On appelle quelqu’un à qui on a toujours voulu parler, et toute la communauté vient poser ses questions en direct.',
      empty: 'Aucun AMA n’est prévu pour le moment. Qui devrait-on appeler ? Dis-le-nous dans la communauté.'
    }
  },
  visit: {
    metaTitle: 'Venir',
    metaDescription: 'Ta première visite à Happy Hacking Space à {city} : quand, où et quoi apporter.',
    title: 'Ta première visite',
    lead: 'Pas de candidature, pas de cotisation. Choisis un événement, viens, et dis que c’est ta première fois. Quelqu’un te fera faire le tour.',
    when: 'quand',
    directionsTo: 'Itinéraire vers {place}',
    fallback: 'HHS Weekly, tous les mardis à 19 h.',
    where: 'où',
    directions: 'Itinéraire',
    elsewhere: 'Certains événements ont lieu dans des cafés ou en ligne. Chaque page d’événement dit où.',
    bring: {
      label: 'à apporter',
      curiosity: 'De la curiosité.',
      laptop: 'Un portable si tu en as un. Sinon, viens quand même.',
      question: 'Une question sur laquelle tu bloques.'
    },
    steps: {
      join: { title: 'Rejoins la communauté', body: 'Tous les événements sont annoncés dans la communauté WhatsApp.' },
      pick: { title: 'Choisis un événement', body: 'HHS Weekly le mardi, c’est le plus simple pour commencer.' },
      show: { title: 'Viens', body: 'Dis que c’est ta première fois. Lis les trois règles en chemin.' },
      act: { title: 'Fais quelque chose', body: 'Corrige un bug, pose une question, enseigne ce que tu sais. C’est ça, être membre.' }
    },
    contact: {
      title: 'Écris-nous avant',
      body: 'Des questions avant de venir, une conférence à donner, ou un groupe scolaire à amener : écris à <a>{email}</a>.'
    }
  },
  blog: {
    index: {
      metaDescription: 'Les écrits de la communauté Happy Hacking Space.',
      title: 'Blog',
      lead: 'Les membres racontent ce qu’ils ont construit et appris. Savoir, c’est devoir.',
      newsletterTitle: 'La newsletter',
      newsletterLead: 'Nouveaux articles, événements à venir et ce qui est sorti, environ une fois par mois.',
      rss: 'Ou suis-nous par <a>RSS</a>.',
      all: 'Tous',
      topics: 'Sujets',
      topicNames: { security: "Sécurité", ai: "IA et données", code: "Code", opensource: "Open source", community: "Communauté", ideas: "Idées" },
      search: "Rechercher un article",
      language: "Langue",
      page: "Page {n} sur {total}",
      empty: "Aucun article ne correspond.",
      clear: "Effacer les filtres"
    },
    post: {
      author: "Auteur",
      topics: "Sujets",
      published: "Publié",
      minutes: "{n} min de lecture",
      tree: "Sommaire",
      newer: "Plus récent",
      older: "Plus ancien",
      writeTitle: "Écrire pour le blog",
      writeBody: "Tout le monde peut proposer un article : un compte rendu, la solution d’un lab, une conférence, un essai. Remplis le formulaire sur GitHub ; une personne de l’équipe le lit, puis il est publié ici.",
      writeCta: "Proposer un article"
    },
    philosophy: {
      metaTitle: 'Philosophie',
      metaDescription: 'On donne le meilleur de nous-mêmes quand on hacke, qu’on bricole, qu’on explore.',
      title: 'Hacke. Bricole. Explore.',
      quote: 'Hacker, c’est explorer les limites du possible avec un esprit joueur. Les activités qui montrent une intelligence joueuse ont une valeur de hack.',
      origin: 'd’où ça vient'
    }
  },
  media: {
    live: {
      metaTitle: 'En direct',
      metaDescription: 'Le direct et les enregistrements de Happy Hacking Space.',
      title: 'En ce moment',
      lead: 'Tout sur cette page se met à jour tout seul : la porte, l’horloge, le prochain événement, et chaque push, relecture et merge dès qu’il arrive.',
      onAir: 'À l’antenne',
      stream: {
        title: 'Le direct de Happy Hacking Space',
        label: 'Charger le direct',
        note: 'charge le lecteur Kick, qui dépose ses propres cookies'
      },
      statusNote: 'Le statut ci-dessus est vérifié auprès de Kick toutes les 30 secondes. Hors antenne, le compte à rebours indique quand commence le prochain événement.',
      onGithub: 'Sur GitHub',
      recordings: 'Enregistrements',
      recordingsLead: 'Les dernières vidéos de la chaîne de la communauté, tirées directement de son flux.',
      subscribe: 'S’abonner sur YouTube',
      viewsOne: '{n} vue',
      viewsOther: '{n} vues',
      short: 'short',
      from: 'Tiré de {title}'
    },
    stickers: {
      title: 'Stickers',
      metaDescription: 'Les stickers de Happy Hacking Space.',
      lead: 'À un meetup, chaque portable en est couvert. Viens à un meetup et prends-en quelques-uns. Survole pour décoller.',
      names: {
        pixelated: 'Pixelisé',
        believeIt: 'Crois-y',
        frenz: 'Frenz',
        fanta: 'Fanta, édition HHS',
        minecraft: 'Minecraft, édition HHS'
      }
    }
  },
  about: {
    meta: {
      title: 'À propos',
      description: 'Happy Hacking Space est un hackerspace associatif à {city}, et voici d’où il vient.'
    },
    header: {
      title: 'Un foyer pour les hackers de Mésopotamie',
      lead: 'Des hackers, bricoleurs et explorateurs qui construisent ensemble à {city} et en ligne. Voici ce qu’on entend par hacking, et d’où ça vient.'
    },
    hacking: {
      title: 'Ce qu’on entend par hacking',
      body: 'Explorer les limites du possible avec un esprit joueur. Démonter les choses pour voir comment elles marchent, construire le truc que personne n’a demandé, et partager ce qu’on a appris. Le mot est né sur un circuit de train miniature en 1955, et ici, il veut toujours dire ça.',
      activities: {
        weekly: 'HHS Weekly, tous les mardis à 19 h, dans l’espace et en ligne.',
        fridays: 'Open Source Fridays, où on choisit un projet et on livre.',
        workshops: 'Ateliers Git, Docker, impression 3D, IA et électronique.',
        clubs: 'Clubs de lecture, jeux, sport, anglais et programmation compétitive.',
        tools: 'Outils de sécurité open source, construits et maintenus par des membres.'
      }
    },
    lineage: {
      title: 'La lignée',
      hint: 'Fais défiler sur le côté. Chaque entrée ouvre son histoire.',
      milestones: {
        first: 'Happy Hacking Space organise son premier événement.',
        workshop: 'Le premier atelier : un membre enseigne ce qu’il sait.',
        ama: 'Le premier AMA : quelqu’un qu’on voulait interroger, qui répond en direct.',
        hackathon: 'Le premier hackathon : un week-end et un problème de cette ville.',
        nth: 'Le {n}e événement.'
      },
      next: 'suite',
      continues: 'La lignée continue avec toi.'
    },
    faq: {
      title: 'Questions',
      items: {
        what: {
          q: 'C’est quoi, HHS ?',
          a: 'Une communauté associative de hackers, bricoleurs et explorateurs de Mésopotamie qui construisent ensemble. {identity}'
        },
        join: {
          q: 'Comment je rejoins ?',
          a: 'Rejoins la communauté WhatsApp ou viens à l’un des événements sur place. C’est tout.'
        },
        free: {
          q: 'C’est gratuit ?',
          a: 'Oui. L’adhésion et la plupart des événements sont gratuits. Certains ateliers spéciaux peuvent te demander de couvrir le coût du matériel.'
        },
        code: {
          q: 'Faut-il savoir coder ?',
          a: 'Non. Les débutants, c’est tout l’intérêt. Apporte ta curiosité et lis les trois règles.'
        },
        run: {
          q: 'Je peux organiser un événement ou lancer un projet ?',
          a: 'Oui. C’est la règle #2, la do-ocratie : si tu veux que ce soit fait, fais-le. La règle #3 dit d’enseigner ce que tu apprends.'
        }
      },
      more: 'Encore curieux ? <visit>Prépare une première visite</visit> ou <join>rejoins la communauté</join>.'
    },
    legal: {
      title: 'identité légale',
      legalName: 'Nom légal',
      registry: 'Registre',
      address: 'Adresse',
      email: 'E-mail'
    }
  },
  projects: {
    meta: {
      title: 'Projets',
      description: 'Outils open source de sécurité, d’OSINT et d’IA construits par la communauté Happy Hacking Space.'
    },
    tools: {
      vt: { summary: 'Lance depuis ton terminal des labos volontairement vulnérables comme DVWA, Juice Shop et WebGoat.' },
      sindoq: {
        meaning: 'boîte',
        summary: 'Une seule API pour exécuter du code non fiable généré par IA dans Docker, Podman, gVisor, Firecracker, Kubernetes ou le cloud.'
      },
      gakido: { summary: 'Un client HTTP Python rapide qui imite de vrais navigateurs en HTTP/1.1, 2 et 3.' },
      dit: {
        meaning: 'trouvé',
        summary: 'Te dit à quoi servent une page HTML, un formulaire et chacun de ses champs, grâce au machine learning.'
      },
      funURL: { summary: 'Un couteau suisse pour les URL : parser, valider, modifier, encoder, décoder et dédoublonner.' },
      pirebok: {
        meaning: 'sorcière',
        summary: 'Un fuzzer adversarial guidé qui fait évoluer ses payloads par recherche évolutionnaire.'
      },
      metamaska: { summary: 'Classe les payloads malveillants : injection SQL, XSS, path traversal et injection de commandes.' },
      witness: { summary: 'Capture des preuves web et les scelle avec une intégrité cryptographique, pour prouver que tu les as vues.' },
      osmctl: { summary: 'OpenStreetMap depuis le terminal : lire, chercher, modifier et contribuer à la carte.' },
      hush: { summary: 'Un prompteur invisible dans l’encoche de ton MacBook qui suit ta voix. Tourne en local.' },
      'awesome-hackathon': { summary: 'Outils et ressources pour construire, concevoir et gagner des hackathons.' }
    },
    index: {
      lead: 'Tout ce qu’on construit est open source. Choisis un projet, lis les issues, ouvre une pull request. C’est tout l’onboarding.',
      patternHint: 'Chaque motif naît du nom de l’outil. Survole pour le lancer.',
      issues: {
        title: 'Prends quelque chose',
        lead: '{count} issues ouvertes que personne n’a encore prises. Celles accessibles aux débutants d’abord. Commente pour dire que tu t’en occupes, puis ouvre une pull request.'
      },
      repos: {
        title: 'Tous les dépôts',
        lead: '{count} actifs, push le plus récent d’abord. Chacun a une page ici avec son README.',
        pushed: 'push {time}'
      },
      archived: {
        title: 'Archivés',
        lead: 'Terminés ou mis de côté. Toujours lisibles, toujours forkables.'
      },
      merges: {
        title: 'Une année de merges',
        recent: 'fusionnées récemment, par {count} personnes',
        byline: '{repo} par @{author}'
      },
      agents: {
        title: 'Utilise-les depuis ton agent',
        lead: 'Chaque outil est livré comme skill pour Claude Code, Codex et Gemini CLI.',
        mcp: 'Ou connecte ton agent à ce site :',
        skills: 'Comment marchent les skills',
        all: 'Tous les dépôts'
      }
    },
    repo: {
      archived: 'archivé',
      pushed: 'push {time}',
      kurdishFor: '« {meaning} » en kurde',
      oak: 'voir sa branche dans le chêne',
      contribute: 'contribuer sur github',
      noReadme: 'Ce dépôt n’a pas encore de README. En écrire un, c’est une bonne première pull request.',
      install: 'installer',
      merged: 'fusionnées récemment',
      noMerges: 'Pas encore de pull request fusionnée. La tienne pourrait être la première.',
      all: 'tous les projets',
      commits: {
        title: '{count} commits en 52 semaines',
        label: '{count} commits ces 52 dernières semaines',
        week: '{count} commits',
        start: 'il y a un an',
        end: 'cette semaine'
      }
    }
  },
  people: {
    team: {
      meta: {
        title: 'Personnes',
        description: 'Les bénévoles qui font tourner Happy Hacking Space, et tous ceux qui livrent du code avec eux.'
      },
      title: 'Par les hackers, pour les hackers.',
      lead:
        'Nous croyons en un monde où chaque personne a le pouvoir d’être le changement qu’elle veut voir autour d’elle. {count} bénévoles animent les clubs, font tourner l’espace et font vivre les mardis.',
      shippers: {
        title: 'Tous ceux qui ont livré du code ici',
        lead: 'Toute personne avec un commit dans l’un de nos projets open source. Les titres sont facultatifs ; les commits, non. Choisis un visage pour allumer ses feuilles dans le chêne.',
        tipOne: '@{login} : {commits} commits dans {repos} projet',
        tipOther: '@{login} : {commits} commits dans {repos} projets'
      },
      alumni: {
        title: 'Merci',
        lead: 'Ils ont construit une partie de ce qui est là, puis ont passé le relais.'
      },
      outro: 'Personne ici n’a été nommé. Chacun a vu quelque chose à faire et l’a fait. C’est la règle #2, et la liste est ouverte.',
      photo: 'L’équipe de Happy Hacking Space au complet',
      board: {
        title: 'Bureau et conseillers',
        roles: { founder: 'Fondateur et Chief Hacking Officer', cofounder: 'Cofondateur et Ninja' },
        seat: 'Ton nom ici',
        seatRole: 'Conseiller',
        seatAsk: 'Envie de nous conseiller ? <a>Écris-nous.</a>'
      },
      units: {
        hq: { title: 'Siège', lead: 'Fait tourner l’espace à {city} : les outils, les clubs et les meetups hebdomadaires.' },
        campus: { title: 'Division campus', lead: 'Des clubs animés par des étudiants dans leur propre université.' },
        school: { title: 'HHS NextGen', lead: 'Pour les lycéens qui veulent commencer tôt.' }
      },
      teams: {
        openSource: { title: 'Open source', lead: 'Maintient les outils et relit ce que les gens envoient.' },
        academy: { title: 'Académie et clubs', lead: 'Clubs de lecture, d’écriture, de langues et de jeux, et les personnes qui les font vivre.' },
        career: { title: 'Carrière', lead: 'CV, entretiens et premiers emplois.' },
        interns: { title: 'Stagiaires', lead: 'Apprendre en faisant tourner de vraies parties de HHS.' },
        dicle: { title: 'HHS Dicle', lead: 'Université Dicle.' },
        sirnak: { title: 'HHS Şırnak', lead: 'Université de Şırnak.' },
        highschool: { title: 'Responsables', lead: '' }
      },
      leadsSoon: 'Responsables annoncés bientôt. <a>À propos des clubs</a>',
      community: { title: 'Communauté', lead: 'Les titres sont facultatifs. Chaque personne ci-dessous a livré quelque chose.' },
      more: 'Lire la suite',
      less: 'Afficher moins'
    },
    support: {
      meta: {
        title: 'Soutenir',
        description: 'Comment soutenir Happy Hacking Space : du temps, des compétences, des lieux et du matériel.'
      },
      title: 'Soutenir',
      lead: 'On n’accepte pas de dons en argent pour le moment. Ce qui fait vivre l’espace, c’est du temps, des compétences, des salles et du matériel, et tout ça, on le prend avec plaisir.',
      ways: {
        teach: { title: 'Enseigne quelque chose', body: 'Anime un atelier ou donne une conférence. Tout ce qu’on sait, quelqu’un ici nous l’a appris.' },
        code: { title: 'Livre du code', body: 'Chaque outil est open source. Choisis une issue et ouvre une pull request.' },
        host: { title: 'Accueille-nous', body: 'Une salle, un coin de café ou un labo pour une soirée : c’est comme ça que les événements ont lieu.' },
        hardware: { title: 'Prête du matériel', body: 'Des portables pour qui n’en a pas, des cartes, des imprimantes, des pièces.' },
        sponsor: { title: 'Sponsorise un événement', body: 'Thé, repas et prix pour un hackathon ou un week-end d’ateliers.' },
        bring: { title: 'Amène du monde', body: 'Parle des mardis à une personne curieuse. C’est comme ça que la plupart d’entre nous sont venus.' }
      },
      roles: {
        title: 'Postes ouverts',
        body: 'Il n’y a pas de postes rémunérés, ni de postes ouverts à pourvoir pour le moment. Chaque rôle ici est bénévole, et la plupart ont commencé parce que quelqu’un a fait le travail avant qu’on le lui demande. C’est ça, la do-ocratie.',
        team: 'Rencontre celles et ceux qui l’ont fait'
      },
      institutions: {
        title: 'pour les institutions',
        body: '{identity} Les demandes de partenariat et de subvention vont à <a>{email}</a>.'
      }
    },
    contact: {
      meta: {
        title: 'Contact',
        description: 'Tous les moyens de joindre Happy Hacking Space.'
      },
      title: 'Contact',
      lead: 'Écris-nous, ou trouve-nous là où tu es déjà.',
      email: {
        title: 'e-mail',
        body: 'Conférences, partenariats, visites scolaires, presse. Une vraie personne lit chaque message.'
      },
      post: {
        title: 'courrier',
        visit: 'prépare plutôt une visite'
      },
      groups: {
        talk: 'discuter',
        watch: 'regarder et écouter',
        follow: 'suivre',
        build: 'construire'
      },
      channels: {
        whatsapp: 'Communauté WhatsApp',
        podcast: 'Podcast sur Spotify'
      }
    }
  },
  policy: {
    conduct: {
      meta: {
        title: 'Code de conduite',
        description: 'Comment on se traite les uns les autres à Happy Hacking Space, et comment signaler un problème.'
      },
      title: 'Code de conduite',
      lead: 'La version courte, c’est la règle #1 : soyez excellents les uns envers les autres. La version longue est ci-dessous, avec la façon de signaler un problème.',
      report: {
        title: 'signaler un problème',
        body: 'Écris à <a>{email}</a>, ou parles-en en personne à n’importe quel membre de l’équipe. Les signalements restent confidentiels.'
      },
      rules: 'les trois règles',
      unavailable: 'Le texte complet n’a pas pu être chargé pour le moment.'
    },
    security: {
      meta: {
        title: 'Sécurité',
        description: 'Comment signaler une vulnérabilité dans les projets de Happy Hacking Space.'
      },
      title: 'Signaler une vulnérabilité',
      lead: 'On construit des outils de sécurité, alors on prend les signalements au sérieux. Merci de nous prévenir en premier.',
      unavailable: 'La politique n’a pas pu être chargée pour le moment.'
    },
    brand: {
      meta: {
        title: 'Marque',
        description: 'Logos, couleurs, typographie et stickers de Happy Hacking Space.'
      },
      title: 'Marque',
      lead: 'Logos, couleurs et typographie pour toute personne qui fait quelque chose avec ou à propos de HHS. Utilise-les librement ; garde le drapeau jaune.',
      download: 'Tout télécharger (.zip)',
      logos: {
        title: 'Logos',
        flagColor: { label: 'Drapeau, couleur', download: 'Télécharger le drapeau, couleur' },
        flagWhite: { label: 'Drapeau, blanc', download: 'Télécharger le drapeau, blanc' },
        wordmarkWhite: { label: 'Logotype, blanc', download: 'Télécharger le logotype, blanc' },
        wordmarkBlack: { label: 'Logotype, noir', download: 'Télécharger le logotype, noir' }
      },
      alive: {
        title: 'Le drapeau est vivant',
        body: 'Sur le web, le drapeau est dessiné en cellules du Jeu de la vie et lance des planeurs, l’emblème hacker. Utilise la version en cellules pour les écrans et l’animation ; utilise le drapeau vectoriel pour l’impression.',
        why: 'pourquoi des planeurs'
      },
      colors: {
        title: 'Couleurs',
        notes: {
          flag: 'L’unique accent. Cellules vivantes, liens, le drapeau lui-même.',
          night: 'Fond.',
          mortar: 'Texte, d’après la chaux entre les pierres de basalte de {city}.',
          dust: 'Texte secondaire.',
          ash: 'Libellés et métadonnées.'
        }
      },
      type: {
        title: 'Typographie',
        roles: {
          doto: 'Titres. Une police matricielle faite des mêmes cellules que le Jeu de la vie.',
          departure: 'Libellés, horaires, le terminal.',
          geist: 'Tout ce que tu lis.'
        }
      },
      stickers: {
        title: 'Stickers',
        body: '<a>Vois tous les stickers</a>, puis récupère les vrais à un meetup.'
      }
    }
  },
  clubs: {
    meta: {
      title: 'Clubs',
      description: 'Les clubs Happy Hacking Space à l’Université Dicle et à l’Université de Şırnak, et comment en lancer un dans ton université ou ton lycée.'
    },
    title: 'Clubs',
    lead:
      'Happy Hacking Space a des clubs dans deux universités. Les étudiants se retrouvent sur leur propre campus, organisent leurs propres événements et suivent les trois mêmes règles que l’espace de {city}.',
    startCta: 'Lancer un club',
    labels: { university: 'université', city: 'ville', people: 'personnes', events: 'événements' },
    list: {
      dicle: { university: 'Université Dicle', city: '{city}' },
      sirnak: { university: 'Université de Şırnak', city: 'Şırnak' }
    },
    soon: { title: 'Responsables annoncés bientôt', body: 'Tu étudies ici et tu veux aider à le faire tourner ? <a>Écris-nous</a>.' },
    noEvents: 'Pas encore d’événement. Le premier apparaîtra ici.',
    highSchool: {
      title: 'Les lycées aussi',
      body: 'HHS NextGen apporte la même idée dans les lycées. Un lycée peut lancer un club de la même façon qu’une université.',
      ledBy: 'Animée par {name}.'
    },
    start: {
      title: 'Lance un club dans ton établissement',
      lead:
        'Pas de cotisation, pas de dossier de candidature. Il te faut quelques personnes qui ont envie de construire des choses, une salle et un horaire régulier.',
      steps: {
        friends: {
          title: 'Trouve deux ou trois amis',
          body:
            'Des camarades de classe, un binôme de TP, quelqu’un d’un autre département. Un club commence avec quelques personnes qui veulent apprendre ensemble.'
        },
        write: { title: 'Écris-nous', body: 'Dis-nous ton établissement, qui tu es et ce que tu veux faire : <a>{email}</a>. On en parlera ensemble. Pour une réponse plus rapide, demande dans notre <wa>communauté WhatsApp</wa>.' },
        first: {
          title: 'Organise une première réunion',
          body: 'Réserve une salle, apportez vos portables, choisissez une chose à apprendre ou à construire. Petit, c’est très bien.'
        },
        weekly: {
          title: 'Tiens le rythme chaque semaine',
          body: 'Même jour, même heure, chaque semaine. Une réunion régulière compte plus qu’une grande : c’est comme ça que HHS Weekly tourne tous les mardis.'
        }
      }
    },
    rules: { title: 'Les trois mêmes règles', lead: 'Un club fait partie de Happy Hacking Space, donc il suit les règles de l’espace.' },
    offer: {
      title: 'Ce qu’on apporte',
      items: {
        firstEvent: 'De l’aide pour préparer et animer ton premier événement.',
        speakers: 'Des intervenants de la communauté pour des conférences.',
        playbook: 'Ce qui a marché pour nous, et ce qui n’a pas marché.',
        stickers: '<a>Des stickers</a>.'
      },
      not: 'On ne finance pas les clubs et on ne distribue pas de matériel. Un club vit grâce à ses membres.'
    },
    close: { title: 'Ton établissement, le prochain ?', body: 'Écris à <a>{email}</a> avec ton établissement, ta ville et qui est partant.' }
  },
  care: {
    parents: {
      meta: {
        title: 'Pour les parents',
        description: 'Ce qu’est Happy Hacking Space, ce que les jeunes y font, ce que ça coûte et comment joindre les personnes qui le font tourner.'
      },
      title: 'Pour les parents',
      lead: 'Votre enfant veut venir dans un hackerspace. Voici ce qui s’y passe, qui est dans la salle, ce qu’il en retirera et comment venir voir par vous-même.',
      proof: {
        label: 'jusqu’ici',
        events: 'événements depuis {year}',
        workshops: 'ateliers et conférences',
        people: 'personnes ont construit notre open source',
        cost: 'livre turque pour participer'
      },
      evening: {
        label: 'une soirée à hhs',
        title: 'À quoi ressemble un meetup hebdomadaire',
        lead: 'Chaque {day}, même heure, même endroit. Voici comment se passe la soirée.',
        steps: {
          arrive: { title: 'Arriver', body: 'Les portes ouvrent. Les nouveaux venus sont accueillis et trouvent quelqu’un à côté de qui s’asseoir.' },
          hello: { title: 'Dire bonjour', body: 'Un petit tour de table : qui on est et sur quoi on travaille. Dire « rien pour l’instant », c’est très bien.' },
          work: { title: 'Fabriquer', body: 'On se met à deux, on s’entraide et on travaille sur du code, de l’électronique ou tout ce qui intrigue.' },
          share: { title: 'Montrer ce qu’on a fait', body: 'Qui le souhaite montre ce qu’il a fait. Les petites choses comptent aussi.' },
          home: { title: 'Rentrer', body: 'Le meetup se termine à l’heure indiquée sur la page de l’événement.' }
        }
      },
      gain: {
        label: 'ce qu’ils en retirent',
        title: 'Des compétences qui se voient',
        items: {
          portfolio: { title: 'Un portfolio public', body: 'Leur travail est sur GitHub, sous leur propre nom. Les universités et les employeurs voient ce qu’ils ont construit, pas seulement ce qu’ils ont étudié.' },
          speak: { title: 'Oser prendre la parole', body: 'Présenter un projet devant une salle, puis animer un atelier : c’est ainsi qu’ici, des débutants timides finissent par enseigner.' },
          team: { title: 'Travailler avec les autres', body: 'Un vrai projet, ce sont des relectures, des échéances et de l’aide pour débloquer quelqu’un.' },
          network: { title: 'Des gens dont apprendre', body: 'Ingénieurs, chercheurs et étudiants avec quelques années d’avance, tous dans la même salle chaque semaine, dans leur propre ville.' }
        }
      },
      visit: {
        title: 'Accompagnez-le la première fois',
        body: 'Les parents sont les bienvenus à chaque meetup. Asseyez-vous, rencontrez l’équipe d’organisation, posez toutes vos questions.',
        next: 'Prochain meetup : {when}, {place}',
        none: 'Le prochain meetup sera annoncé sur la page des événements.',
        cta: 'Voir comment venir',
        write: 'Ou écrivez-nous d’abord'
      },
      what: {
        label: 'ce que c’est',
        title: 'Un lieu pour apprendre en fabriquant',
        body:
          'Happy Hacking Space est une communauté de personnes à {city} qui aiment démonter des choses, en construire de nouvelles et s’apprendre des choses les unes aux autres. {identity}',
        hacking:
          'Ici, hacking veut dire curiosité : comprendre comment quelque chose fonctionne et fabriquer quelque chose à soi. Ça n’a rien à voir avec le fait de s’introduire dans les systèmes des autres.'
      },
      do: {
        label: 'ce qu’ils font',
        title: 'Ce que les jeunes font ici',
        items: {
          weekly: 'Venir au meetup hebdomadaire, rencontrer des gens et travailler sur ce qui les intrigue.',
          workshops: 'Apprendre dans des ateliers pratiques : Git, électronique, impression 3D, programmation et plus encore.',
          projects: 'Construire des projets avec d’autres et les publier en open source.',
          teach: 'Enseigner ce qu’ils ont appris. Expliquer quelque chose est la meilleure façon de le comprendre.',
          clubs: 'Rejoindre un club de lecture, de jeux, de sport, d’anglais ou de programmation compétitive.'
        }
      },
      facts: {
        cost: {
          label: 'coût',
          value: 'Adhésion gratuite',
          body: 'L’adhésion et la plupart des événements sont gratuits. Certains ateliers spéciaux peuvent vous demander de couvrir le coût du matériel. Nous n’acceptons pas de dons en argent.'
        },
        where: {
          label: 'où',
          value: 'En public',
          body:
            'Les meetups ont lieu dans des cafés ouverts au public et dans notre espace à {city}. Certains événements sont en ligne. Chaque <events>page d’événement</events> indique le lieu et l’heure exacts.'
        },
        who: {
          label: 'qui',
          value: 'Toute personne curieuse',
          body: 'Aucune expérience requise. Il y a une Division lycée pour les ados, et des <clubs>clubs universitaires</clubs> pour les étudiants.'
        }
      },
      people: {
        label: 'qui le fait tourner',
        title: 'Des bénévoles, pas des salariés',
        body:
          'HHS est animé par des bénévoles de la communauté. Vous pouvez voir qui ils sont sur la <team>page de l’équipe</team>, et parler à n’importe lequel d’entre eux lors d’un événement.'
      },
      safety: {
        label: 'sécurité',
        title: 'L’essentiel',
        rules: 'Tout le monde suit les mêmes règles :',
        conduct: 'Un <conduct>code de conduite</conduct> s’applique à chaque événement et dans nos espaces en ligne.',
        more: 'Comment nous assurons la sécurité aux événements et en ligne, et comment signaler un problème : <safety>Sécurité des personnes</safety>.'
      },
      contact: {
        title: 'Parlez-nous',
        body: 'Écrivez à <a>{email}</a> pour toute question, ou venez à un événement avec votre enfant pour rencontrer les gens sur place.'
      },
      faq: {
        title: 'Questions',
        items: {
          cost: {
            q: 'Est-ce que c’est payant ?',
            a: 'L’adhésion et la plupart des événements sont gratuits. Certains ateliers spéciaux peuvent vous demander de couvrir le coût du matériel. Nous n’acceptons pas de dons en argent.'
          },
          experience: {
            q: 'Mon enfant doit-il savoir programmer ?',
            a: 'Non. Les débutants sont les bienvenus et la plupart des gens ont commencé sans rien savoir. La curiosité suffit.'
          },
          age: {
            q: 'Quel âge doit avoir mon enfant ?',
            a: 'Écrivez à {email} en indiquant son âge, et nous vous dirons quels événements lui conviennent. Les ados ont la Division lycée, et les étudiants ont leurs propres clubs.'
          },
          adults: {
            q: 'Qui est responsable pendant un événement ?',
            a: 'Chaque événement est animé par des bénévoles de l’équipe d’organisation. Posez-leur n’importe quelle question, à tout moment, ou faites d’abord leur connaissance sur la page de l’équipe.'
          },
          come: { q: 'Puis-je l’accompagner ?', a: 'Oui. Les événements sont ouverts, et venir est une bonne façon de découvrir le lieu par vous-même.' },
          where: {
            q: 'Où et quand ont lieu les événements ?',
            a:
              'Le meetup hebdomadaire est le plus simple pour commencer. Chaque page d’événement donne le lieu et l’heure exacts ; certains événements sont en ligne.'
          },
          photos: {
            q: 'Des photos sont-elles prises pendant les événements ?',
            a: 'Oui, et certaines apparaissent sur ce site. Chacun peut demander à ne pas y figurer, ou à faire retirer une photo, en écrivant à {email}.'
          },
          other: { q: 'Ma question n’est pas ici.', a: 'Écrivez à {email}. Une personne de l’équipe la lira et vous répondra.' }
        }
      }
    },
    safety: {
      meta: {
        title: 'Sécurité des personnes',
        description: 'Comment Happy Hacking Space assure la sécurité de ses événements et de ses espaces en ligne, et comment signaler un problème.'
      },
      title: 'Sécurité des personnes',
      lead:
        'Chacun doit se sentir en sécurité chez HHS, en personne comme en ligne. Voici ce qu’on attend de tout le monde, et quoi faire quand quelque chose ne va pas.',
      report: {
        label: 'signaler un problème',
        body: 'Écris à <a>{email}</a> ou parle à une personne de l’organisation pendant l’événement. Tu n’as pas besoin de preuve, ni d’être sûr de toi.'
      },
      principles: {
        label: 'principes',
        title: 'Ce qu’on attend',
        rules: 'Les mêmes règles s’appliquent partout :',
        conduct:
          'Notre <conduct>code de conduite</conduct> détaille ce qui n’est pas acceptable. Il s’applique à chaque événement et dans chaque espace en ligne.'
      },
      events: {
        label: 'aux événements',
        title: 'En personne',
        items: {
          public: 'Les meetups ont lieu dans des lieux publics : des cafés et notre espace à {city}. Chaque page d’événement indique le lieu et l’heure exacts.',
          open: 'Les événements sont ouverts. Parents, amis et nouveaux venus sont les bienvenus pour venir voir.',
          organizers: 'Si quelque chose te semble anormal, préviens tout de suite une personne de l’organisation.',
          leave: 'Tu peux toujours t’éloigner ou partir. Personne n’est obligé de rester dans une situation qui ne lui plaît pas.'
        }
      },
      online: {
        label: 'en ligne',
        title: 'Dans nos espaces en ligne',
        body:
          'La communauté échange sur <whatsapp>WhatsApp</whatsapp> et <discord>Discord</discord>. Le code de conduite s’y applique de la même façon que dans la salle.',
        items: {
          personal:
            'Fais attention à tes informations personnelles : ton adresse, ton numéro de téléphone ou ton école. Ne partage que ce que tu veux partager.',
          dm: 'Si quelqu’un t’écrit en privé d’une manière qui te met mal à l’aise, tu peux arrêter de répondre et nous le dire.',
          report: 'Signaler quelque chose en ligne fonctionne de la même façon : écris-nous, avec une capture d’écran si tu peux.'
        }
      },
      photos: {
        label: 'photos et vie privée',
        title: 'Photos',
        body:
          'Nous prenons des photos pendant les événements et certaines apparaissent sur ce site. Si tu ne veux pas y figurer, dis-le à la personne qui prend les photos. Pour faire retirer une photo, écris à <a>{email}</a>. Plus de détails dans la <privacy>politique de confidentialité</privacy>.'
      },
      after: {
        label: 'après un signalement',
        title: 'Ce qui se passe ensuite',
        items: {
          read: 'Nous lisons chaque signalement.',
          decide:
            'Les personnes qui font tourner l’espace décident quoi faire selon le code de conduite, d’une simple conversation jusqu’à demander à quelqu’un de partir.',
          ask: 'Si tu veux savoir ce qu’il est advenu de ton signalement, demande-nous.'
        }
      },
      software: 'Tu as trouvé une vulnérabilité dans un de nos projets ? C’est autre chose : consulte la <security>politique de sécurité</security>.',
      contacts: {
        label: 'contacts',
        email: 'E-mail',
        event: 'À un événement',
        eventBody: 'N’importe quelle personne de l’organisation',
        online: 'En ligne',
        onlineBody: 'Écris à une personne de l’organisation, ou envoie-nous un e-mail'
      }
    }
  },
  legal: {
    shared: {
      updated: 'Dernière mise à jour : {date}',
      contents: 'sur cette page',
      note: {
        title: 'en clair',
        body: 'Ceci est une version en langage clair. Une version juridiquement contraignante suivra. Des questions ? Écris à <mail>{email}</mail>.'
      }
    },
    privacy: {
      meta: {
        title: 'Confidentialité',
        description: 'Ce que le site de Happy Hacking Space fait de tes données, et tes droits selon la loi sur la protection des données (KVKK).'
      },
      title: 'Confidentialité',
      lead: 'Tu peux lire tout ce site sans compte, et nous ne pistons personne. Voici exactement ce qu’il traite.',
      sections: {
        controller: {
          title: 'Qui nous sommes',
          p1:
            '{publicName} est le nom public de {legalName}, une association à but non lucratif enregistrée ({registry}). Au sens de la loi sur la protection des données personnelles (KVKK, loi n° 6698), l’association est le responsable du traitement pour ce site.',
          p2: 'Adresse : {address}. E-mail : <mail>{email}</mail>.'
        },
        collect: {
          title: 'Ce que nous collectons et pourquoi',
          p1: 'Lire le site ne te demande rien. Voici tout ce qu’il traite :',
          list: {
            newsletter:
              '<b>Newsletter.</b> Si tu t’inscris, nous envoyons le nom et l’adresse e-mail que tu saisis à Loops, le service qui envoie notre newsletter, avec la mention d’une inscription depuis le site. Nous les utilisons uniquement pour t’envoyer la newsletter. Pour les adresses Gmail, nous retirons d’abord les points et les suffixes « + », pour qu’une même boîte ne puisse pas s’inscrire plusieurs fois. Ce traitement repose sur ton consentement, que tu peux retirer à tout moment.',
            spam:
              '<b>Protection contre le spam.</b> Quand le formulaire d’inscription est envoyé, notre serveur garde ton adresse IP en mémoire pendant une dizaine de minutes, pour ne pas autoriser plus de trois inscriptions depuis une même adresse pendant ce temps. Elle n’est jamais écrite sur disque ni partagée. Le formulaire contient aussi un champ caché et note combien de temps il est resté ouvert, pour repérer les bots ; aucun des deux n’est conservé.',
            logs:
              '<b>Journaux de requêtes.</b> Chaque page que tu ouvres passe par notre hébergeur, dont les serveurs enregistrent des détails techniques comme ton adresse IP, l’adresse demandée, l’heure et ton navigateur. Ils servent à faire fonctionner et à protéger le site. Les recherches que tu tapes sur le site arrivent sur notre propre serveur comme n’importe quelle autre requête ; nous ne les conservons pas.',
            language:
              '<b>Langue.</b> Ton navigateur indique à chaque site les langues que tu préfères. Lors de ta première visite, nous nous en servons pour afficher le site dans ta langue, et nous ne la conservons pas.',
            email: '<b>Messages.</b> Si tu nous écris, nous recevons ce que tu envoies et nous l’utilisons pour te répondre.',
            people:
              '<b>Personnes sur le site.</b> La page de l’équipe affiche les noms et photos des membres de l’équipe, les pages d’événements peuvent montrer des photos de nos événements, et le fil d’activité affiche les noms d’utilisateur GitHub publics des personnes qui contribuent à nos projets. Si tu apparais quelque part et que tu veux que ce soit modifié ou retiré, écris-nous.'
          }
        },
        storage: {
          title: 'Cookies et stockage du navigateur',
          p1:
            'Le site dépose un cookie et un élément de stockage du navigateur. Les deux existent uniquement pour que le site fonctionne, et aucun ne te piste.',
          list: {
            lang:
              '<code>hhs-lang</code> (cookie) : déposé seulement quand tu choisis une langue dans le sélecteur de langue, pour que le site se souvienne de ton choix. Il contient un code de langue et expire au bout d’un an.',
            ctf:
              '<code>hhs-ctf</code> (stockage local) : si tu joues au capture-the-flag caché, il retient les flags que tu as trouvés. Il ne quitte jamais ton navigateur.'
          }
        },
        never: {
          title: 'Ce que nous ne faisons pas',
          list: {
            tracking: 'Pas d’outils d’analyse, de pixels de suivi ni de scripts publicitaires.',
            ads: 'Pas de publicité, et aucune vente ni location de tes données à qui que ce soit.',
            profiling: 'Pas de profilage ni de décision automatisée te concernant.',
            fonts: 'Pas de service externe de polices ou de scripts : les polices sont servies depuis ce site.'
          }
        },
        thirdParties: {
          title: 'Tiers',
          p1:
            'Quelques fonctionnalités font appel à d’autres services. Chaque fois que ton navigateur charge quelque chose depuis un autre service, ce service voit ton adresse IP et les détails de ton navigateur, et les traite selon sa propre politique de confidentialité.',
          list: {
            loops:
              '<b>Loops</b> conserve la liste des abonnés à la newsletter et envoie la newsletter. Il est établi à l’étranger, donc t’inscrire transfère ton nom et ton adresse e-mail à l’étranger.',
            hosting: '<b>Notre hébergeur</b> sert le site et conserve les journaux de requêtes décrits plus haut.',
            youtube:
              '<b>YouTube.</b> Les enregistrements sur la page du direct et sur les pages d’événements chargent le lecteur, en mode de confidentialité renforcée de YouTube (youtube-nocookie.com), seulement après que tu as appuyé sur lecture. D’ici là, les miniatures passent par notre propre serveur et ton navigateur ne contacte pas YouTube.',
            kick: '<b>Kick.</b> Le lecteur du direct ne se charge qu’après que tu as appuyé sur lecture.',
            github:
              '<b>GitHub.</b> Tout ce que nous affichons depuis GitHub, photos de profil comprises, est récupéré par notre serveur, donc ton navigateur ne contacte pas GitHub pendant que tu lis le site.',
            links: '<b>Les liens</b> vers d’autres sites, comme GitHub, WhatsApp ou les réseaux sociaux, ne te connectent à eux que lorsque tu les suis.'
          }
        },
        retention: {
          title: 'Combien de temps nous conservons les données',
          list: {
            newsletter:
              '<b>Newsletter :</b> jusqu’à ta désinscription, via le lien présent dans chaque newsletter ou en nous écrivant. Nous te retirons alors de la liste.',
            spam: '<b>Adresse IP pour la protection contre le spam :</b> une dizaine de minutes, en mémoire uniquement.',
            logs: '<b>Journaux de requêtes :</b> aussi longtemps que notre hébergeur les conserve.',
            storage: '<b>Cookie et stockage local :</b> dans ton propre navigateur, jusqu’à leur expiration ou jusqu’à ce que tu les effaces.'
          }
        },
        rights: {
          title: 'Tes droits',
          p1: 'L’article 11 de la KVKK te donne le droit :',
          list: {
            learn: 'de savoir si nous traitons des données personnelles te concernant ;',
            info: 'de demander des informations à leur sujet si c’est le cas ;',
            purpose: 'de connaître la finalité du traitement et de savoir si elles sont utilisées conformément à cette finalité ;',
            recipients: 'de connaître les tiers, dans le pays ou à l’étranger, auxquels elles sont transférées ;',
            correct: 'de les faire rectifier si elles sont incomplètes ou inexactes ;',
            erase: 'de les faire effacer ou détruire dans les conditions de l’article 7 ;',
            notify: 'de faire communiquer ces rectifications et effacements aux tiers qui les ont reçues ;',
            object: 'de t’opposer à un résultat qui t’est défavorable et qui découle exclusivement d’une analyse automatisée ;',
            compensation: 'de demander réparation si tu subis un dommage parce qu’elles ont été traitées de manière illicite.'
          },
          p2:
            'Pour exercer l’un de ces droits, écris à <mail>{email}</mail> ou envoie une lettre à l’adresse ci-dessus. Indique qui tu es et ce que tu demandes. La KVKK nous oblige à répondre dans un délai de 30 jours, et en règle générale gratuitement.',
          p3:
            'Si notre réponse ne te satisfait pas, tu peux porter plainte auprès de l’Autorité de protection des données personnelles (Kişisel Verileri Koruma Kurulu).'
        },
        children: {
          title: 'Enfants',
          p1:
            'Nos événements sont ouverts aux adolescents comme aux adultes. Le site lui-même ne collecte rien auprès de personne, jeune ou non, sauf en cas d’inscription à la newsletter. Si tu es parent ou tuteur et que tu penses que ton enfant s’est inscrit sans ton accord, écris-nous et nous supprimerons l’adresse.'
        },
        changes: { title: 'Modifications', p1: 'Quand le site change sa façon de traiter les données, nous mettons à jour cette page et la date en haut.' }
      }
    },
    terms: {
      meta: {
        title: 'Conditions',
        description: 'Les conditions d’utilisation du site de Happy Hacking Space : contenu, licences, événements, boutique et responsabilité.'
      },
      title: 'Conditions',
      lead: 'Les règles d’utilisation de ce site, en bref et en mots simples.',
      sections: {
        operator: {
          title: 'Qui gère le site',
          p1:
            'Ce site est géré par {legalName}, une association à but non lucratif enregistrée ({registry}), connue publiquement sous le nom de {publicName}.',
          p2: 'Adresse : {address}. E-mail : <mail>{email}</mail>.'
        },
        use: {
          title: 'Utiliser le site',
          p1:
            'Le site est gratuit et ne demande aucun compte. Le lire, partager des liens vers lui et utiliser ses flux, son calendrier et ses points d’accès lisibles par machine, tout cela est bienvenu.',
          p2:
            'Merci de ne pas attaquer le site, de ne pas le surcharger et de ne pas t’en servir pour enfreindre la loi. Si tu trouves un problème de sécurité, signale-le selon notre <security>politique de sécurité</security>.'
        },
        content: {
          title: 'Contenu et licences',
          list: {
            projects: '<b>Les projets</b> sont open source, chacun sous la licence de son propre dépôt.',
            site: '<b>Les textes et photos du site</b> appartiennent à {publicName}, sauf mention contraire.',
            brand: '<b>Notre nom et nos logos :</b> la <brand>page de la marque</brand> les propose, et explique comment les utiliser.'
          }
        },
        events: {
          title: 'Événements et code de conduite',
          p1:
            'Participer à nos événements, en ligne ou en personne, implique de respecter notre <conduct>code de conduite</conduct>. Il explique aussi comment signaler un problème.'
        },
        shop: {
          title: 'Boutique',
          p1:
            'Une boutique est en préparation. À l’ouverture des paiements, les conditions de vente y seront publiées avant que quoi que ce soit puisse être acheté.'
        },
        warranty: {
          title: 'Aucune garantie',
          p1:
            'Nous faisons de notre mieux pour que le site soit exact et fonctionne, mais nous le fournissons tel quel. Les horaires des événements, l’état de la porte, les données en direct et les autres informations peuvent être erronés ou dépassés. Nos logiciels sont fournis avec les conditions de garantie de leur propre licence.'
        },
        liability: {
          title: 'Responsabilité',
          p1:
            'Dans la mesure permise par la loi, {publicName} n’est pas responsable des dommages résultant de l’utilisation du site ou de la confiance accordée à celui-ci. Cela ne limite aucune responsabilité que la loi ne permet pas de limiter.'
        },
        law: { title: 'Droit applicable', p1: 'Ces conditions sont régies par le droit de la République de Türkiye.' },
        changes: { title: 'Modifications', p1: 'Nous pouvons mettre à jour ces conditions. Dans ce cas, nous modifions cette page et la date en haut.' },
        contact: { title: 'Contact', p1: 'Des questions sur ces conditions ? Écris à <mail>{email}</mail>.' }
      }
    }
  },
  give: {
    meta: {
      title: 'Mécénat',
      description:
        'Pour les entreprises, fondations et institutions : comment soutenir Happy Hacking Space avec des salles, du matériel, des événements et des personnes.'
    },
    title: 'Mécénat',
    lead: 'Pour les entreprises, fondations et institutions qui veulent que plus de gens à {city} construisent des choses avec des ordinateurs.',
    noMoney: {
      label: 'avant toute chose',
      title: 'Nous n’acceptons pas de dons en argent.',
      body:
        'Ni par virement, ni par carte, ni en espèces. Ce que nous demandons à la place, c’est en nature : une salle, un portable, une facture de traiteur que vous réglez directement, une soirée du temps de vos ingénieurs. Ça garde les comptes simples et chaque soutien visible.'
    },
    ledger: {
      title: 'Ce qu’on nous a donné, et ce que nous avons dépensé',
      lead: 'Chaque don et chaque livre turque que l’association dépense, tirés de la liste que nous tenons pour nous-mêmes. Elle se met à jour au fur et à mesure.',
      stats: {
        given: 'donnés, en nature et en argent',
        spent: 'dépensés par l’association',
        items: 'objets dans l’espace aujourd’hui',
        people: 'personnes et entreprises ont donné'
      },
      needed: {
        title: 'Ce qui manque encore',
        lead: 'Ce dont l’espace a besoin en ce moment. Si vous pouvez en donner un, écrivez-nous et nous vous dirons où l’apporter.',
        offer: 'Je peux le donner',
        subject: 'Je peux donner : {item}'
      },
      filters: { all: 'Tout', given: 'Reçu', spent: 'Dépensé' },
      cols: { date: 'Date', item: 'Quoi', category: 'Pour', from: 'De', value: 'Valeur' },
      us: 'L’association',
      noValue: 'non estimé',
      more: 'Tout afficher ({count})',
      note: 'Les valeurs sont des estimations en livres turques. Les soutiens sont nommés comme ils l’ont demandé.',
      categories: {
        utilities: 'Charges et local',
        furniture: 'Mobilier',
        electronics: 'Électronique et appareils',
        education: 'Livres et apprentissage',
        food: 'Nourriture et boissons',
        support: 'Soutien général',
        cleaning: 'Entretien et fournitures',
        media: 'Matériel audiovisuel',
        programs: 'Compétitions et programmes',
        games: 'Jeux',
        other: 'Autres'
      }
    },
    impact: {
      title: 'Ce qui existe déjà',
      lead: 'Compté à partir des archives des événements et de l’organisation GitHub publique, pas écrit à la main.',
      since: 'depuis {date}',
      events: { label: 'événements', body: 'Meetups, ateliers, hackathons et AMA organisés, chacun dans les archives publiques.' },
      merges: { label: 'pull requests fusionnées', body: 'Des modifications faites par des personnes, bots exclus, acceptées dans notre code open source.' },
      repos: { label: 'dépôts publics', body: 'Tout ce que la communauté construit est public.' },
      projects: { label: 'outils', body: 'Les outils open source phares que la communauté construit et maintient.' },
      contributors: { label: 'contributeurs', body: 'Les personnes avec au moins un commit dans un dépôt public.' },
      volunteers: { label: 'bénévoles', body: 'Les personnes qui font tourner l’espace aujourd’hui. Aucune n’est payée.' },
      clubs: { label: 'clubs universitaires', body: 'Aux universités Dicle et de Şırnak, plus une division lycée.' }
    },
    ask: {
      title: 'Ce que nous demandons',
      lead:
        'Chacun de ces soutiens devient directement quelque chose dont les gens ici peuvent se servir. Dites-nous ce que vous pouvez offrir et nous vous dirons où ça s’inscrit.',
      items: {
        host: {
          title: 'Accueil',
          body: 'Une salle, un amphi ou un labo pour une soirée ou un week-end. C’est le lieu qui décide si un événement a lieu ou non.'
        },
        hardware: {
          title: 'Matériel',
          body:
            'Des portables pour celles et ceux qui n’en ont pas, des cartes de développement, des imprimantes, des pièces. Prêté ou donné, il reste en service.'
        },
        events: {
          title: 'Sponsoriser un événement',
          body: 'Repas, thé, lots ou frais de salle pour un hackathon ou un atelier, réglés par vous directement au fournisseur.'
        },
        people: {
          title: 'Intervenants et mentors',
          body: 'Un ingénieur ou une ingénieure pour donner une conférence, animer un atelier ou évaluer des projets lors d’un hackathon.'
        },
        partner: {
          title: 'Partenariats et aides en nature',
          body: 'Programmes institutionnels, crédits cloud, licences, ou un accord durable avec une université ou une entreprise.'
        }
      }
    },
    where: {
      title: 'Où ça va',
      body:
        'Dans des événements ouverts à toute personne qui passe la porte, et dans du matériel qui finit entre les mains de gens qui s’en passeraient sinon. Nous n’annonçons pas ce que coûte un événement : ça varie trop pour donner un chiffre honnête. Demandez-nous, et nous vous dirons ce dont un événement précis a besoin.'
    },
    thanks: {
      title: 'Comment nous disons merci',
      body: 'Si vous le souhaitez, votre nom figure sur la page de l’événement que vous avez rendu possible. C’est ce que nous promettons, et nous le tenons.'
    },
    transparency: {
      title: 'À qui vous avez affaire',
      body: '{identity} L’adresse du siège et les informations légales sont sur <a>la page des mentions légales</a>.',
      open: 'Notre code, nos archives d’événements et les personnes qui font tourner l’espace sont tous publics.'
    },
    contact: {
      title: 'Commencez par un e-mail',
      body: 'Écrivez ce que vous avez en tête. Une personne de l’équipe vous répond.',
      individuals: 'Vous voulez nous soutenir à titre personnel ? <a>Voici comment</a>.'
    },
    supportLink: 'Vous représentez une entreprise ou une institution ? <a>Lisez notre page mécénat</a>.'
  },
  shop: {
    meta: {
      title: 'Boutique',
      description: 'Les stickers de Happy Hacking Space. Les paiements ne sont pas encore ouverts : récupère-les à un meetup à {city} ou écris-nous.'
    },
    title: 'Boutique',
    lead: 'Des stickers de {city}, pour ton portable. Remplis un panier dès maintenant ; les paiements ouvriront plus tard.',
    status: { closed: 'paiements : pas encore ouverts', open: 'paiements : ouverts' },
    products: {
      pixelated: 'Des pixels, comme on les aime.',
      believeIt: 'Pour la nuit avant la démo.',
      frenz: 'Pour les gens avec qui tu hackes.',
      fanta: 'Une canette familière, à nos couleurs.',
      minecraft: 'En blocs, comme les meilleures constructions.',
      pack: 'Les cinq stickers dans un seul pack.'
    },
    meanwhile: {
      label: 'en attendant les paiements',
      title: 'Récupère-les maintenant',
      meetup: { title: 'À un meetup', body: 'Il y a des stickers sur la table à chaque meetup. Passe et prends-en quelques-uns.', link: 'Prochains événements' },
      mail: { title: 'Par e-mail', body: 'Écris à <mail>{email}</mail> avec ce que tu veux et où tu es. On te dira comment l’obtenir.' }
    },
    legal: {
      label: 'avant l’ouverture du paiement',
      title: 'D’abord, la paperasse',
      body:
        'Avant que quiconque puisse payer, nous publierons ici le contrat de vente à distance, le formulaire d’information précontractuelle et la politique de retour exigés par la loi. D’ici là, rien n’est débité.',
      seller: 'Vendeur',
      registry: 'Registre',
      address: 'Adresse',
      email: 'E-mail'
    }
  }
}

export default dict
