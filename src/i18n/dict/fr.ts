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
      groups: { happen: 'agenda', make: 'créer', belong: 'communauté', org: 'org' }
    },
    terminal: {
      label: 'Terminal',
      close: 'échap pour fermer',
      welcome: 'Happy Hacking Space, {city}. Tape `help`.',
      help: {
        next: 'ce qui se passe cette semaine',
        tools: 'les outils qu’on construit, `man <tool>` pour un seul',
        rules: 'les trois règles, ou ouvre l’affiche n',
        log: 'ce que les gens font sur GitHub, en direct',
        ls: 'toutes les pages ; `open <page>` pour y aller',
        grep: 'cherche dans les événements, articles, projets et personnes',
        issues: 'du travail ouvert que tout le monde peut prendre',
        join: 'entrer',
        stats: 'les chiffres, en direct',
        fortune: 'une phrase de celles et ceux venus avant',
        glider: 'l’emblème hacker',
        jazari: 'qui a programmé des machines ici en premier',
        ctf: 'trois flags sont cachés dans ce site',
        mcp: 'connecte ton agent IA à ce site',
        finger: 'allume les feuilles d’une personne dans le chêne',
        fox: 'trouve le renard à la porte'
      },
      log: { empty: 'Aucune activité chargée pour l’instant. Réessaie dans un moment.' },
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
        intro: 'Trois flags sont cachés dans ce site. Format : HHS{...}. Trouvés : {found} sur {total}.',
        hints: {
          '1': 'Les développeurs gardent leurs outils ouverts. Toi aussi.',
          '2': 'On dit aux robots où ne pas aller. Lis ce qu’on leur dit.',
          '3': 'Demande à l’espace s’il est ouvert, puis regarde au-delà du body.'
        },
        submit: 'Soumets-en un avec `submit HHS{...}`. Tu as trouvé les trois ? Montre-le à un meetup.'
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
        line1: 'Ismail al-Jazari servait la cour artukide de Diyar Bakr. Son Livre de la connaissance',
        line2: 'des procédés mécaniques ingénieux fut achevé à Amid en 1206.',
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
        noName: 'Écris ton nom, s’il te plaît.'
      },
      video: {
        play: 'Lire {title}'
      }
    }
  },
  common: {
    skip: 'Aller au contenu',
    siteDescription: 'Un hackerspace associatif à {city}. Outils de sécurité open source, événements, hackathons et ateliers, ouverts à toute personne qui veut apprendre.',
    footer: {
      identity: '{publicName} est le nom public de {legalName}, une association à but non lucratif enregistrée en Türkiye ({registry}).',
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
      kicker: 'Amid, 1206',
      title: 'Quelqu’un dans cette ville a programmé une machine il y a 820 ans.',
      p1: 'Ismail al-Jazari servait la cour artukide de Diyar Bakr. En 1206, à Amid, il acheva le <em>Livre de la connaissance des procédés mécaniques ingénieux</em> : cinquante machines, chacune avec les instructions pour la construire.',
      p2: 'L’une était un orchestre de musiciens automates. Des chevilles sur un tambour qui tourne soulevaient des leviers qui les faisaient jouer, donc déplacer les chevilles changeait la musique. C’est sans doute l’une des premières machines programmables, et il a écrit comment elle marchait pour que n’importe qui puisse la construire.',
      try: 'Déplace les chevilles et tourne le tambour.'
    },
    tools: {
      title: 'On construit, en public, les outils avec lesquels on voulait apprendre.',
      stars: '<count/> étoiles sur nos dépôts, comptées en direct.',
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
      hint: 'Survole une photo pour la voir telle qu’elle était.',
      group: 'La communauté en photo de groupe après un événement',
      laptop: 'Deux hackers sur un portable couvert de stickers',
      talk: 'Une personne qui montre une diapo pendant une conférence',
      table: 'Des hackers autour de leurs portables à une longue table',
      trophy: 'Une participante souriante qui tient un trophée',
      stage: 'Des élèves qui présentent leur projet sur scène'
    },
    kinds: {
      title: 'En plus des meetups hebdomadaires.',
      hackathons: { label: 'hackathons', body: 'Un week-end et un problème de cette ville.' },
      workshops: { label: 'ateliers', body: 'IA, Git, impression 3D, électronique, animés par des membres.' },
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
      jazari: 'À Amid, al-Jazari achève un livre de cinquante machines et de la façon de les construire.',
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
      p3: 'Il n’appartient à personne. Quiconque partage la culture peut l’utiliser, avec une condition que Raymond a posée : il désigne celles et ceux qui construisent, pas celles et ceux qui s’introduisent. Tu le trouveras dans notre pied de page, et en mouvement derrière notre page d’accueil.',
      p4: 'Lance la grille. Puis charge le canon à planeurs et regarde l’emblème naître.'
    },
    jazari: {
      kicker: 'amid, 1206',
      title: 'La première machine programmable de cette ville.',
      p1: 'Ismail al-Jazari a servi la cour artukide de Diyar Bakr pendant environ vingt-cinq ans. Son <em>Livre de la connaissance des procédés mécaniques ingénieux</em> fut achevé à Amid en 1206. Il décrit cinquante machines, des horloges à eau aux automates, chacune avec des instructions pour que quelqu’un d’autre puisse la construire.',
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
    }
  },
  rules: {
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
      lead: '{count} événements depuis {since}. Tous gratuits, tous ouverts. Les horaires sont à l’heure de {city}, UTC+3.',
      subscribe: '+ s’abonner dans ton agenda',
      departing: 'Départs imminents',
      status: { today: 'aujourd’hui', tomorrow: 'demain', inDays: 'dans {n} jours' },
      archiveTitle: 'Tous les événements qu’on a organisés',
      archiveLead: 'Une ligne par année, une case par semaine. Les cases plus lumineuses ont eu plus d’un événement.',
      years: 'Années',
      year: {
        summary: '{events}, {oneOffs}',
        summaryWithSeries: '{events}, {oneOffs}, {series}',
        eventsOne: '{n} événement',
        eventsOther: '{n} événements',
        oneOffs: '{n} ponctuels',
        series: '{n} séries en cours'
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
      next: 'Voir le prochain départ'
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
      empty: 'Aucun hackathon n’est prévu pour le moment. Tu veux en organiser un ? C’est la règle #2.'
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
      rss: 'Ou suis-nous par <a>RSS</a>.'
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
      description: 'Happy Hacking Space est un hackerspace associatif à {city}, en Türkiye, et voici d’où il vient.'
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
      title: 'Personnes',
      lead: '{count} bénévoles animent les clubs, font tourner l’espace et font vivre les mardis. Pointe un visage pour faire vraiment connaissance.',
      departments: {
        HQ: 'Siège',
        HHSHD: 'Division lycée',
        HHSCD: 'HHS Dicle'
      },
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
      outro: 'Personne ici n’a été nommé. Chacun a vu quelque chose à faire et l’a fait. C’est la règle #2, et la liste est ouverte.'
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
  }
}

export default dict
