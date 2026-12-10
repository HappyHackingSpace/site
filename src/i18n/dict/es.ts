import type { PartialDict } from '../server'

const dict: PartialDict = {
  client: {
    nav: {
      events: 'Eventos',
      hackathons: 'Hackathons',
      workshops: 'Talleres',
      amas: 'AMAs',
      live: 'En vivo',
      visit: 'Visítanos',
      projects: 'Proyectos',
      blog: 'Blog',
      philosophy: 'Filosofía',
      culture: 'Cultura',
      stickers: 'Stickers',
      team: 'Personas',
      rules: 'Reglas',
      conduct: 'Código de conducta',
      support: 'Apoya',
      contact: 'Contacto',
      about: 'Acerca de',
      aboutLegal: 'Acerca de y aviso legal',
      brand: 'Marca',
      security: 'Seguridad',
      join: 'Únete',
      home: 'Inicio de Happy Hacking Space',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      openTerminal: '$ abrir la terminal',
      language: 'Idioma',
      groups: { happen: 'pasa', make: 'crea', belong: 'comunidad', org: 'org' }
    },
    terminal: {
      label: 'Terminal',
      close: 'esc para cerrar',
      welcome: 'Happy Hacking Space, {city}. Escribe `help`.',
      help: {
        next: 'qué hay esta semana',
        tools: 'las herramientas que creamos, con `man <tool>` para una',
        rules: 'las tres reglas, o abre el póster n',
        log: 'lo que la gente hace en GitHub, en vivo',
        ls: 'todas las páginas; `open <page>` para ir',
        grep: 'busca eventos, posts, proyectos y personas',
        issues: 'trabajo abierto que cualquiera puede tomar',
        join: 'entra',
        stats: 'números, en vivo',
        fortune: 'una frase de quienes vinieron antes',
        glider: 'el emblema hacker',
        jazari: 'quién programó máquinas aquí primero',
        ctf: 'hay tres flags escondidas en este sitio',
        mcp: 'conecta tu agente de IA a este sitio',
        finger: 'ilumina las hojas de una persona en el roble',
        fox: 'encuentra al zorro en la puerta'
      },
      log: { empty: 'Todavía no se ha cargado actividad. Inténtalo de nuevo en un momento.' },
      man: {
        missing: 'No hay entrada de manual para {name}. Prueba `tools`.',
        ask: '¿Qué página del manual quieres? Prueba `man vt`.',
        name: 'NOMBRE',
        about: 'ACERCA DE',
        install: 'INSTALAR',
        source: 'CÓDIGO',
        meaning: ', "{meaning}" en kurdo'
      },
      join: { opening: 'Abriendo {url}' },
      open: { missing: 'No existe la página {page}. Prueba {pages}.', none: '(ninguna)' },
      date: {
        base60: '{h};{m};{s} en base 60, como se escribía en Babilonia. Míralo en arcilla:'
      },
      grep: {
        usage: 'Uso: grep <words>, por ejemplo `grep git workshop`.',
        none: 'Nada coincide con "{query}".',
        down: 'La búsqueda no está disponible ahora.'
      },
      issues: {
        total: '{total} issues abiertos que nadie ha tomado. Primero los más nuevos y aptos para principiantes:',
        howTo: 'Comenta que te encargas tú y luego abre un pull request. Esa es la regla #2.',
        down: 'GitHub no responde ahora.'
      },
      mcp: { intro: 'Conecta tu agente a este sitio:', then: 'Luego pregúntale qué hay esta semana.' },
      ctf: {
        intro: 'Hay tres flags escondidas en este sitio web. Formato: HHS{...}. Encontradas {found} de {total}.',
        hints: {
          '1': 'Los desarrolladores tienen sus herramientas abiertas. Tú también deberías.',
          '2': 'A los robots se les dice adónde no ir. Lee lo que se les dice.',
          '3': 'Pregúntale al espacio si está abierto y luego mira más allá del body.'
        },
        submit: 'Envía una con `submit HHS{...}`. ¿Encontraste las tres? Enséñalo en un meetup.'
      },
      submit: {
        usage: 'Uso: submit HHS{...}',
        https: 'Las flags solo se pueden comprobar por HTTPS.',
        wrong: 'Eso no es una flag. Sigue hackeando.',
        all: 'Correcto. Son las {total}. Ven a enseñárnoslo en un meetup: te has ganado un sticker.',
        some: 'Correcto. Encontradas {found} de {total}.'
      },
      finger: { usage: 'uso: finger <github login>', lighting: 'Iluminando las hojas de {login} en el roble.' },
      whoami: 'invitado. Ejecuta `join` para cambiarlo.',
      stats: {
        events: '{n} eventos desde 2022',
        merges: '{n} pull requests fusionados por personas',
        tools: '{n} herramientas de código abierto',
        stars: '{n} estrellas en nuestros repositorios, en vivo'
      },
      fortunes: {
        torvalds: { quote: 'Hablar es fácil. Muéstrame el código.', by: 'Linus Torvalds, 2000' },
        raymond: { quote: 'Publica pronto. Publica a menudo.', by: 'Eric S. Raymond, La catedral y el bazar' },
        linusLaw: { quote: 'Con suficientes ojos, todos los bugs son superficiales.', by: 'Ley de Linus, como la llamó Eric S. Raymond' },
        kay: { quote: 'La mejor forma de predecir el futuro es inventarlo.', by: 'Alan Kay' },
        dijkstra: { quote: 'La simplicidad es requisito previo de la fiabilidad.', by: 'Edsger W. Dijkstra' },
        knuth: { quote: 'La optimización prematura es la raíz de todos los males.', by: 'Donald Knuth' },
        babylon: { quote: 'Este es el procedimiento.', by: 'así terminan sus algoritmos las tablillas babilónicas, ~1800 a. C.' },
        mentor: { quote: 'Mi crimen es la curiosidad.', by: 'The Mentor, Phrack #7, 1986' },
        blinkenlights: { quote: 'Zo relaxen und watschen der blinkenlichten.', by: 'cartel de una sala de computadoras, principios de los sesenta' },
        stallman: { quote: 'Que tengas un feliz hacking.', by: 'Richard Stallman, sobre la despedida que acuñó' }
      },
      glider: {
        about: 'El planeador del Juego de la vida de Conway, propuesto como emblema hacker en 2003.',
        moves: 'Avanza una celda en diagonal cada cuatro generaciones. Dibuja en la cuadrícula de la página de inicio para hacer el tuyo.',
        link: '/culture#emblem: la historia y un tablero para jugar'
      },
      jazari: {
        line1: 'Ismail al-Jazari sirvió a la corte artúquida de Diyar Bakr. Su Libro del',
        line2: 'conocimiento de ingeniosos mecanismos se terminó en Amid en 1206.',
        line3: 'Explica cómo construir 50 máquinas. Una, un autómata musical, tocaba el ritmo',
        line4: 'que fijaras con clavijas en un tambor: quizá una de las primeras máquinas programables.',
        line5: 'Código abierto, hace 820 años, en esta ciudad.'
      },
      door: {
        unknown: 'Ahora mismo no hay señal de la cerradura.',
        stale: 'La cerradura informó {state} por última vez. Nada más reciente.',
        staleOn: 'La cerradura informó {state} por última vez el {date}. Nada más reciente.',
        open: 'La puerta no tiene llave: hay alguien en el espacio. Pásate.',
        closed: 'La puerta está cerrada con llave. Ahora no hay nadie.'
      },
      fox: 'El zorro vive en la puerta de la ciudad vieja, al pie de cada página.',
      sudo: 'La regla #2 dice: hazlo. Pero no así.',
      notFound: '{cmd}: comando no encontrado. Escribe `help`.'
    },
    oak: {
      flatAria: 'Un roble que creció de {weeks} semanas de HHS: una rama por proyecto, una hoja por pull request fusionado.',
      now: 'ahora',
      replay: 'repetir las semanas',
      arrowKeys: 'funcionan las flechas',
      weekAria: 'El roble tal como era la semana del {week}',
      nowAria: 'Ahora',
      noEvent: 'Ningún evento esa semana.',
      merged: '{n} fusionados.',
      findLeaves: 'encuentra tus hojas',
      placeholder: 'tu usuario de GitHub',
      count: {
        leaves: { one: '1 hoja', other: '{n} hojas' },
        people: { one: '1 persona', other: '{n} personas' },
        pullRequests: { one: '1 pull request', other: '{n} pull requests' },
        projects: { one: '1 proyecto', other: '{n} proyectos' }
      },
      repoLeaves: '<repo/>: {leaves} de {people} desde {since}. Su rama está iluminada.',
      repoEmpty: 'Todavía no se ha fusionado nada en {repo}.',
      mine: '<login/> hizo crecer {leaves} en {repos} desde {since}. Están iluminadas.',
      moreRepos: '{repos} y {n} más',
      mineEmpty: 'Todavía no hay hojas de {login}. La tuya brota la semana en que se fusione tu primer pull request. <a>Toma algo</a>',
      sprouted: 'acaba de brotar: {who} {what} {repo}',
      hover: {
        weekOf: 'Semana del {week}',
        merge: '{who} fusionó un pull request en {repo}.',
        mergeFoot: 'una hoja, un merge. haz clic para abrir el proyecto',
        repo: '{pullRequests} fusionados por {people} desde {since}.',
        repoFoot: 'una rama por proyecto. haz clic para abrirlo',
        year: '{projects} tuvieron su primer merge este año. Cada uno es una rama de esta rama madre.',
        yearFoot: 'una rama madre por año',
        series: '{count} meetups desde {since}. La raíz crece un poco después de cada uno.',
        seriesFoot: 'una raíz por serie de meetups. haz clic para ver eventos',
        acorn: 'una bellota: un {kind}. haz clic para abrirlo',
        acornKinds: { workshop: 'taller', hackathon: 'hackathon', event: 'charla o evento puntual' },
        wood: 'Esta madera creció la semana del {week}',
        woodEmpty: 'El tronco engrosa cada semana, haya eventos o no.',
        woodFoot: '{n} semanas desde el primer evento'
      }
    },
    fox: {
      says: {
        open: 'La puerta está abierta. Hay alguien en el espacio ahora mismo.',
        locked: 'La puerta está cerrada, así que estoy durmiendo la siesta. Ven al próximo meetup.',
        unknown: 'La cerradura no ha informado últimamente, así que no sé si hay alguien.',
        next: 'Próximo: {title}, {when}.',
        merged: '{who} fusionó en {repo}.',
        mergedDetail: '{who} fusionó en {repo}: {detail}.',
        activity: '{who} {what} {repo}.',
        activityDetail: '{who} {what} {repo}: {detail}.',
        moon: 'Esta noche sobre las murallas: {moon}, {lit}% iluminada.'
      },
      scene: {
        aria: '{city} de noche: las murallas de basalto y su puerta, el Puente de los Diez Ojos sobre el Tigris y la luna de esta noche, {moon}.',
        ariaOpen: '{city} de noche: las murallas de basalto y su puerta, el Puente de los Diez Ojos sobre el Tigris y la luna de esta noche, {moon}. La puerta de la muralla está iluminada porque la puerta del espacio está abierta.',
        wake: 'Despierta al zorro',
        ask: 'Pregúntale al zorro qué está pasando',
        caption: '{city} esta noche, {moon}'
      },
      moon: {
        newMoon: 'luna nueva',
        waxingCrescent: 'luna creciente',
        firstQuarter: 'cuarto creciente',
        waxingGibbous: 'gibosa creciente',
        fullMoon: 'luna llena',
        waningGibbous: 'gibosa menguante',
        lastQuarter: 'cuarto menguante',
        waningCrescent: 'luna menguante'
      },
      rules: {
        excellent: 'Un zorro se acerca a alguien nuevo que está sentado solo y se sienta a su lado.',
        doOcracy: 'Falta un ladrillo en un muro. Un zorro se acerca y lo vuelve a poner sin preguntar a nadie.',
        owing: 'Un zorro envía una nave del Juego de la vida por un tablero hacia un zorro más joven, que se ilumina cuando le llega.'
      }
    },
    live: {
      line: '<who/> <what/> <repo/>',
      activity: {
        pushed: 'hizo push a',
        mergedPr: 'fusionó un pull request en',
        openedPr: 'abrió un pull request en',
        reviewedPr: 'revisó un pull request en',
        openedIssue: 'abrió un issue en',
        closedIssue: 'cerró un issue en',
        commented: 'comentó en',
        starred: 'dio una estrella a',
        forked: 'hizo fork de',
        released: 'publicó',
        created: 'creó'
      },
      ago: { s: 'hace {n} s', m: 'hace {n} min', h: 'hace {n} h', d: 'hace {n} d' },
      span: { s: '{n} s', m: '{n} min', h: '{n} h', d: '{n} d' },
      countdownDays: '{n} d',
      countdown: 'T-{time}',
      spanDays: '{d}d {h}h {m}m',
      spanHours: '{h}h {m}m {s}s',
      door: {
        states: { open: 'abierta', closed: 'cerrada' },
        openText: 'Hay alguien en el espacio ahora mismo.',
        closedText: 'No hay nadie en el espacio ahora mismo.',
        unknownText: 'El sensor de la puerta no informa.',
        staleText: 'El sensor de la puerta no ha informado recientemente.',
        noSignal: 'puerta: sin señal',
        lastSeen: 'puerta: vista {state} por última vez',
        lastSeenOn: 'puerta: vista {state} por última vez el {day}',
        state: 'puerta {state}',
        stateFor: 'puerta {state}, {span}'
      },
      cityTime: '{city} {time}',
      happeningNow: 'ahora mismo',
      happeningNowTitle: 'ahora mismo: {title}',
      nextIn: '{title} en <time/>',
      feedNote: 'en vivo desde github, se actualiza cada 30 s',
      board: {
        cityTime: 'hora de {city}',
        door: 'puerta',
        doorLastSeen: 'puerta, vista {state} por última vez {day}',
        noSignal: 'sin señal',
        nextEvent: 'próximo evento',
        stars: 'estrellas, todos los repos'
      },
      stream: {
        streaming: 'transmitiendo ahora',
        checking: 'comprobando la transmisión…',
        offAir: 'fuera del aire',
        onAir: 'al aire',
        onAirTitle: 'al aire: {title}',
        watching: '{n} viendo',
        started: 'empezó {ago}'
      }
    },
    home: {
      copy: { copy: 'Copiar comando', copied: 'Copiado', copiedStatus: 'Copiado al portapapeles' },
      board: { day: 'día', time: 'hora', event: 'evento', where: 'dónde', status: 'estado' },
      tool: { kurdishFor: '“{meaning}” en kurdo' },
      drum: {
        voices: { lowDrum: 'tambor grave', highDrum: 'tambor agudo', harp: 'arpa', flute: 'flauta' },
        aria: 'Un tambor de clavijas giratorio que levanta cuatro palancas',
        pegs: 'Clavijas: cuatro voces por dieciséis pasos',
        peg: '{voice}, paso {step}',
        play: 'Gira el tambor',
        stop: 'Detén el tambor',
        clear: 'Quita todas las clavijas',
        soundNote: 'solo suena después de que pulses'
      }
    },
    life: {
      sandbox: {
        patterns: {
          glider: 'planeador',
          gun: 'cañón de planeadores',
          rPentomino: 'r-pentominó',
          acorn: 'bellota'
        },
        notes: {
          glider: 'El emblema hacker. Cinco celdas que caminan para siempre.',
          gun: 'El cañón de Gosper, 1970: el primer patrón encontrado que crece para siempre. Dispara un planeador cada 30 generaciones.',
          rPentomino: 'Cinco celdas que siguen caóticas durante 1103 generaciones.',
          acorn: 'Siete celdas que tardan 5206 generaciones en estabilizarse.'
        },
        status: 'gen {gen} / {alive} vivas',
        board: 'Tablero del Juego de la vida, {alive} celdas vivas. Haz clic en las celdas para cambiarlas.',
        run: 'Ejecutar',
        pause: 'Pausa',
        step: 'Paso',
        clear: 'Borrar',
        draw: 'Haz clic o arrastra sobre el tablero para dibujar.'
      },
      decay: {
        generation: 'generación {n}',
        alive: '{n} celdas vivas',
        reseed: 'siémbralo de nuevo'
      },
      clock: {
        label: '{h} horas, {m} minutos, {s} segundos en base 60',
        caption:
          'La hora en {city} ahora mismo, horas, minutos y segundos, escrita como un escriba babilonio escribía los números. Un cero es un espacio vacío: su signo para marcarlo llegó más tarde.'
      }
    },
    events: {
      search: {
        label: 'Busca en todos los eventos',
        noHits: 'Ningún evento menciona “{q}”.'
      },
      archive: {
        cell: '{titles}, semana {week} de {year}',
        empty: 'Señala una celda iluminada.',
        months: { jan: 'ene', feb: 'feb', mar: 'mar', apr: 'abr', may: 'may', jun: 'jun', jul: 'jul', aug: 'ago', sep: 'sep', oct: 'oct', nov: 'nov', dec: 'dic' }
      }
    },
    misc: {
      newsletter: {
        name: 'Nombre',
        namePlaceholder: 'Tu nombre',
        email: 'Correo',
        submit: 'Suscribirme',
        sending: 'Suscribiendo',
        done: 'Ya estás en la lista. Nos vemos en tu bandeja de entrada.',
        failed: 'No se pudo completar la suscripción. Inténtalo más tarde.',
        unavailable: 'El boletín todavía no está configurado.',
        rateLimited: 'Demasiados intentos. Espera unos minutos.',
        badEmail: 'Esa dirección de correo no parece correcta.',
        noName: 'Escribe tu nombre, por favor.'
      },
      video: {
        play: 'Reproducir {title}'
      }
    }
  },
  common: {
    skip: 'Saltar al contenido',
    siteDescription: 'Un hackerspace sin fines de lucro en {city}. Herramientas de seguridad de código abierto, eventos, hackathons y talleres, abiertos a cualquiera que quiera aprender.',
    footer: {
      identity: '{publicName} es el nombre público de {legalName}, una asociación sin fines de lucro registrada en Türkiye ({registry}).',
      sitemap: 'Mapa del sitio',
      emblem: 'El emblema hacker',
      signoff: 'Happy hacking.'
    },
    notFound: {
      title: 'Esta página se extinguió.',
      body: 'En el Juego de la vida, la mayoría de los patrones terminan así. Lo que vivía aquí se movió o nunca existió. Prueba la terminal o vuelve a donde las cosas están vivas.',
      home: 'Ir al inicio',
      terminal: 'Abrir la terminal',
      error: 'cd: no existe el archivo o el directorio'
    }
  },
  home: {
    status: { today: 'hoy', tomorrow: 'mañana', inDays: 'en {n} días' },
    hero: {
      lede: 'Somos hackers de Mesopotamia y sus alrededores que hackeamos juntos. Código abierto, puertas abiertas, cada semana en {city}.',
      join: 'Únete',
      oak: 'Este roble son {weeks} semanas de HHS, crecido a partir del registro. Cada uno de los {merges} pull requests fusionados es un grupo de hojas con forma de <pattern/>, en la rama de su proyecto. Cada año es una rama madre, cada serie de meetups una raíz, y cada taller, hackathon y charla una bellota en el suelo. Pasa el cursor sobre cualquier cosa para ver qué es. Los nuevos merges brotan mientras miras.'
    },
    departures: {
      title: 'Cada semana sale algo.',
      lede: 'Meetups en cafés de {city}, charlas en línea, talleres que cualquiera puede dar. Elige uno y ven. Nadie revisa lo que sabes.',
      all: 'Los {count} eventos desde {year}'
    },
    jazari: {
      kicker: 'Amid, 1206',
      title: 'Alguien en esta ciudad programó una máquina hace 820 años.',
      p1: 'Ismail al-Jazari sirvió a la corte artúquida de Diyar Bakr. En 1206, en Amid, terminó el <em>Libro del conocimiento de ingeniosos mecanismos</em>: cincuenta máquinas, cada una con instrucciones para construirla.',
      p2: 'Una era una banda de músicos autómatas. Unas clavijas en un tambor giratorio levantaban palancas que los hacían tocar, así que mover las clavijas cambiaba la música. Es quizá una de las primeras máquinas programables, y él dejó escrito cómo funcionaba para que cualquiera la construyera.',
      try: 'Mueve las clavijas y gira el tambor.'
    },
    tools: {
      title: 'Creamos en abierto las herramientas con las que queríamos aprender.',
      stars: '<count/> estrellas en nuestros repositorios, contadas en vivo.',
      patternHint: 'Cada patrón nace del nombre de la herramienta. Pasa el cursor para ejecutarlo.',
      agentTitle: 'Tu agente también puede usarlas.',
      agentBody: 'Cada herramienta viene como skill para Claude Code, Codex y Gemini CLI. Las máquinas también tienen <llms/>, <ics/> y <spaceapi/>.',
      mcpHint: 'La segunda línea conecta tu agente a este sitio: pregúntale qué hay esta semana o si el espacio está abierto.',
      skills: 'Cómo funcionan las skills'
    },
    rules: {
      title: 'Tres reglas. Todo lo demás depende de quien venga.'
    },
    photos: {
      hint: 'Pasa el cursor sobre una foto para verla como era.',
      group: 'La comunidad en una foto de grupo después de un evento',
      laptop: 'Dos hackers trabajando en una laptop llena de stickers',
      talk: 'Una persona señalando una diapositiva durante una charla',
      table: 'Hackers reunidos alrededor de laptops en una mesa larga',
      trophy: 'Una participante sonriente sosteniendo un trofeo',
      stage: 'Estudiantes presentando su proyecto en el escenario'
    },
    kinds: {
      title: 'Además de los meetups semanales.',
      hackathons: { label: 'hackathons', body: 'Un fin de semana y un problema de esta ciudad.' },
      workshops: { label: 'talleres', body: 'IA, Git, impresión 3D, electrónica, impartidos por miembros.' },
      amas: { label: 'AMAs', body: 'Personas a las que queríamos preguntar, respondiendo en vivo.' },
      posts: { label: 'posts', body: 'Lo que los miembros crearon y aprendieron, por escrito.' }
    },
    cta: {
      title: 'Ven una vez.',
      body: 'Esa es toda la solicitud. Únete a la comunidad en WhatsApp para enterarte del próximo meetup y ven a saludar. Los principiantes son la razón de todo esto.',
      join: 'Únete a la comunidad',
      github: 'Empieza en GitHub'
    },
    activity: {
      label: '{total} pull requests fusionados por personas en las últimas {weeks} semanas',
      day: '{date}: {count} fusionados',
      caption: '{total} pull requests fusionados por personas en {weeks} semanas. Un cuadrado, un día.'
    },
    patterns: {
      merge: { name: 'planeador', meaning: 'un pull request fusionado. El emblema hacker: pequeño, y no deja de moverse.' },
      meetup: { name: 'parpadeador', meaning: 'un meetup semanal. Periodo dos: siempre vuelve, siempre en el mismo lugar.' },
      workshop: { name: 'nave espacial', meaning: 'un taller. Lleva algo al otro lado del universo.' },
      hackathon: { name: 'R-pentominó', meaning: 'un hackathon. Cinco celdas que siguen caóticas durante 1103 generaciones.' },
      event: { name: 'pi-heptominó', meaning: 'una charla, un AMA o un evento puntual. Crece hasta ser algo más grande de lo que empezó.' }
    }
  },
  culture: {
    metaTitle: 'Cultura',
    metaDescription: 'El emblema hacker, la ética hacker y la larga línea de creadores de Mesopotamia a la que pertenece Happy Hacking Space.',
    title: 'Cultura hacker',
    lead: 'Los hackerspaces no empezaron con nosotros, y el hacking no empezó con las computadoras. Esta es la línea en la que estamos y los símbolos que llevamos.',
    chapters: 'Capítulos',
    chapter: 'Capítulo {n}',
    gliderLabel: 'El emblema hacker, un planeador',
    lineage: {
      procedure: 'Los escribas babilonios escriben procedimientos paso a paso en arcilla y los terminan con "Este es el procedimiento."',
      jazari: 'En Amid, al-Jazari termina un libro de cincuenta máquinas y cómo construirlas.',
      hack: 'La palabra "hacking" aparece en las actas del Tech Model Railroad Club del MIT. Significa trastear.',
      life: 'Se publica el Juego de la vida de Conway. Cinco de sus celdas se convierten en un planeador.',
      ethic: 'Steven Levy pone por escrito la ética hacker. El Chaos Computer Club añade dos líneas sobre los datos.',
      emblem: 'Eric S. Raymond propone el planeador como emblema hacker.',
      spaces: 'Se presentan los patrones de diseño de hackerspaces en el 24.º Chaos Communication Congress.'
    },
    emblem: {
      kicker: 'el emblema hacker',
      title: 'Cinco celdas que caminan para siempre.',
      p1: 'En 1970, la columna de Martin Gardner en <em>Scientific American</em> presentó el Juego de la vida de John Conway: una cuadrícula donde cada celda vive o muere contando a sus vecinas. Dos reglas, ningún jugador, un comportamiento infinito.',
      p2: 'Una forma, el planeador, avanza una celda en diagonal cada cuatro generaciones, para siempre. En 2003 Eric S. Raymond lo propuso como emblema hacker: el Juego de la vida nació más o menos al mismo tiempo que Internet y Unix, y el planeador es lo que los hackers encuentran bello en los tres. Reglas simples, resultados sorprendentes.',
      p3: 'No es de nadie. Cualquiera que comparta la cultura puede usarlo, con una condición que Raymond dejó clara: identifica a quienes construyen, no a quienes entran sin permiso. Lo encontrarás en nuestro pie de página y funcionando detrás de nuestra página de inicio.',
      p4: 'Pon en marcha el tablero. Luego carga el cañón de planeadores y mira nacer el emblema.'
    },
    jazari: {
      kicker: 'amid, 1206',
      title: 'La primera máquina programable de esta ciudad.',
      p1: 'Ismail al-Jazari sirvió a la corte artúquida de Diyar Bakr durante unos veinticinco años. Su <em>Libro del conocimiento de ingeniosos mecanismos</em> se terminó en Amid en 1206. Describe cincuenta máquinas, desde relojes de agua hasta autómatas, cada una con instrucciones para que otra persona pudiera construirla.',
      p2: 'Una de las máquinas era un barco de músicos autómatas. Unas clavijas en un tambor giratorio levantaban palancas que los hacían tocar, así que mover las clavijas cambiaba el ritmo. Es quizá una de las primeras máquinas programables. Publicar cómo funcionaba es lo que más reconocemos como nuestro.'
    },
    procedure: {
      kicker: '~1800 a. C.',
      title: '“Este es el procedimiento.”',
      p1: 'Río abajo, en el Tigris y el Éufrates, los escribas babilonios resolvían problemas en tablillas de arcilla, paso a paso, en base 60. Muchas terminan con la misma línea: “Este es el procedimiento.” En 1972 Donald Knuth las leyó como algoritmos, métodos generales escritos para que cualquiera los siguiera.',
      p2: 'La base 60 sigue en tu muñeca: sesenta segundos, sesenta minutos. Mesopotamia lleva un buen rato escribiendo procedimientos.'
    },
    hack: {
      kicker: '1955',
      title: 'Hackear significaba trastear. Todavía lo significa.',
      p1: 'La palabra aparece por primera vez en las actas del Tech Model Railroad Club del MIT el 5 de abril de 1955: quien estuviera “trabajando o hackeando el sistema eléctrico” debía cortar la corriente primero. Un hack era un trabajo ingenioso y juguetón.',
      p2: 'Ese es el sentido de nuestro nombre. Cuando decimos happy hacking, queremos decir desarmar algo para ver cómo funciona y volver a armarlo mejor. Richard Stallman dice que acuñó “happy hacking” como despedida: que tengas un feliz hacking.'
    },
    ethic: {
      kicker: '1984',
      title: 'La ética hacker.',
      p1: 'Steven Levy puso por escrito lo que creían los primeros hackers: el acceso a cualquier cosa que te enseñe cómo funciona el mundo debe ser ilimitado, la información debe ser libre, hay que juzgar a las personas por su hacking y nada más, y las computadoras pueden crear arte y cambiar vidas. El Chaos Computer Club añadió dos líneas: no ensucies los datos ajenos, y haz públicos los datos públicos mientras proteges los privados.',
      p2: 'Nuestras <a>tres reglas</a> se apoyan en esto, y allí está la ética completa.'
    },
    spaces: {
      kicker: '2007',
      title: 'Los hackerspaces, como patrón.',
      p1: 'En el 24.º Chaos Communication Congress, en Berlín, Jens Ohlig y Lars Weiler presentaron los patrones de diseño de hackerspaces: cómo mantener un espacio sostenible, independiente, regular y creativamente caótico. Después se abrieron espacios en todo el mundo.',
      p2: '“Sean excelentes los unos con los otros” y la do-ocracia vienen de esa misma tradición, a través de espacios como Noisebridge. HHS es el de {city}, y el <a>meetup semanal regular</a> es el patrón que mantenemos.'
    }
  },
  rules: {
    items: {
      '1': {
        title: 'Sean excelentes los unos con los otros',
        body: 'Todo lo demás se apoya en esto. Discrepa sobre el código, nunca sobre las personas. Ayuda a quien llega como alguien te ayudó a ti una vez.'
      },
      '2': {
        title: 'Do-ocracia',
        body: 'Si quieres que algo se haga, hazlo. Nadie necesita permiso para arreglar lo que está roto, empezar el proyecto u organizar el evento. Pero recuerda la regla #1 mientras lo haces.'
      },
      '3': {
        title: 'Saber es deber',
        body: 'Lo que sabes no es para guardártelo. Da el taller, escribe el README, responde la pregunta que tú también tuviste.'
      }
    },
    index: {
      metaTitle: 'Reglas',
      metaDescription: 'Las tres reglas de Happy Hacking Space y la ética hacker de la que vienen.',
      title: 'Tres reglas',
      lead: 'El reglamento es corto a propósito. Recuerda estas y sabrás cómo funcionan las cosas aquí.',
      ruleLabel: 'Regla {n}: ',
      poster: 'abre el póster e imprímelo',
      originTitle: 'De dónde vienen las reglas',
      origin:
        '“Sean excelentes los unos con los otros” y la do-ocracia son la forma en que funcionan desde hace años hackerspaces como Noisebridge. Debajo está la ética hacker, más antigua: Steven Levy la puso por escrito en 1984, y el Chaos Computer Club añadió dos líneas sobre los datos que importan todavía más a un espacio que crea herramientas de seguridad.',
      originLink: 'la historia detrás'
    },
    ethic: {
      access: 'El acceso a las computadoras, y a cualquier cosa que pueda enseñarte cómo funciona el mundo, debe ser ilimitado y total.',
      information: 'Toda la información debe ser libre.',
      authority: 'Desconfía de la autoridad. Promueve la descentralización.',
      judged: 'A los hackers se les debe juzgar por su hacking, no por títulos, edad, raza o posición.',
      art: 'Puedes crear arte y belleza en una computadora.',
      better: 'Las computadoras pueden cambiar tu vida para mejor.',
      litter: 'No ensucies los datos ajenos.',
      publicData: 'Haz públicos los datos públicos, protege los datos privados.'
    },
    poster: {
      metaTitle: 'Regla #{n}: {title}',
      kicker: 'Happy Hacking Space, regla',
      tagline: 'Un espacio comunitario para<br/>hackers, artesanos, exploradores',
      print: 'Imprime este póster'
    }
  },
  events: {
    index: {
      metaDescription: 'Meetups, talleres y charlas de Happy Hacking Space en {city} y en línea.',
      title: 'Eventos',
      lead: '{count} eventos desde {since}. Todos gratis, todos abiertos. Las horas son de {city}, UTC+3.',
      subscribe: '+ suscríbete en tu calendario',
      departing: 'Próximas salidas',
      status: { today: 'hoy', tomorrow: 'mañana', inDays: 'en {n} días' },
      archiveTitle: 'Todos los eventos que hemos hecho',
      archiveLead: 'Una fila por año, una celda por semana. Las celdas más brillantes tuvieron más de un evento.',
      years: 'Años',
      year: {
        summary: '{events}, {oneOffs}',
        summaryWithSeries: '{events}, {oneOffs}, {series}',
        eventsOne: '{n} evento',
        eventsOther: '{n} eventos',
        oneOffs: '{n} puntuales',
        series: '{n} series en curso'
      }
    },
    detail: {
      departed: 'salió el {day}',
      canceled: 'cancelado el {day}',
      departing: 'sale el {day}',
      seriesNumber: 'Número {n} de este evento en el archivo',
      time: '{year}, de {start} a {end}, hora de {city}',
      canceledNote: 'Este evento se canceló.',
      where: 'dónde',
      directions: 'cómo llegar',
      repeats: 'se repite',
      hostedBy: 'organiza',
      attend: 'Únete a la comunidad para asistir',
      addToCalendar: 'Añadir al calendario',
      next: 'Mira qué sale después'
    },
    collection: {
      comingUp: 'Próximamente',
      past: 'Pasados'
    },
    hackathons: {
      metaDescription: 'Hackathons y code jams organizados por Happy Hacking Space en {city}.',
      title: 'Hackathons',
      lead: 'Un fin de semana, un problema de esta ciudad y una sala de personas que deciden construir la respuesta. Patrimonio cultural, transporte, code jams.',
      guide: 'nuestra guía para ganar uno',
      empty: 'Ahora no hay ningún hackathon programado. ¿Quieres organizar uno? Esa es la regla #2.'
    },
    workshops: {
      metaDescription: 'Talleres prácticos en Happy Hacking Space: IA, Git, impresión 3D, electrónica y más.',
      title: 'Talleres',
      lead: 'IA para niños y para mujeres, Git como un pirata, impresión 3D, pixel art, laboratorios de electrónica. Cada taller lo da un miembro que primero lo aprendió. Saber es deber.',
      empty: 'Ahora no hay ningún taller programado. ¿Sabes algo que valga la pena enseñar? Organiza uno.'
    },
    amas: {
      metaTitle: 'AMAs',
      metaDescription: 'Sesiones de preguntas abiertas con personas con las que la comunidad quería hablar.',
      title: 'Pregúntame lo que quieras',
      lead: 'Llamamos a alguien con quien siempre quisimos hablar, y toda la comunidad viene a hacerle preguntas en vivo.',
      empty: 'Ahora no hay ningún AMA agendado. ¿A quién deberíamos llamar? Dínoslo en la comunidad.'
    }
  },
  visit: {
    metaTitle: 'Visítanos',
    metaDescription: 'Tu primera visita a Happy Hacking Space en {city}: cuándo, dónde y qué traer.',
    title: 'Tu primera visita',
    lead: 'No hay solicitud ni cuota. Elige un evento, ven y di que es tu primera vez. Alguien te enseñará todo.',
    when: 'cuándo',
    directionsTo: 'Cómo llegar a {place}',
    fallback: 'HHS Weekly, todos los martes a las 19:00.',
    where: 'dónde',
    directions: 'Cómo llegar',
    elsewhere: 'Algunos eventos son en cafés o en línea. La página de cada evento dice dónde.',
    bring: {
      label: 'trae',
      curiosity: 'Curiosidad.',
      laptop: 'Una laptop si tienes. Si no, ven igual.',
      question: 'Una pregunta en la que te hayas atascado.'
    },
    steps: {
      join: { title: 'Únete a la comunidad', body: 'En la comunidad de WhatsApp se anuncian todos los eventos.' },
      pick: { title: 'Elige un evento', body: 'HHS Weekly los martes es la forma más fácil de empezar.' },
      show: { title: 'Ven', body: 'Di que es tu primera vez. Lee las tres reglas por el camino.' },
      act: { title: 'Haz algo', body: 'Arregla un bug, haz una pregunta, enseña lo que sabes. Eso es ser miembro.' }
    },
    contact: {
      title: 'Escríbenos antes',
      body: 'Preguntas antes de venir, una charla que quieras dar o un grupo escolar que traer: escribe a <a>{email}</a>.'
    }
  },
  blog: {
    index: {
      metaDescription: 'Textos de la comunidad de Happy Hacking Space.',
      title: 'Blog',
      lead: 'Los miembros escriben lo que crearon y aprendieron. Saber es deber.',
      newsletterTitle: 'El boletín',
      newsletterLead: 'Posts nuevos, próximos eventos y lo que se publicó, más o menos una vez al mes.',
      rss: 'O síguenos por <a>RSS</a>.'
    },
    philosophy: {
      metaTitle: 'Filosofía',
      metaDescription: 'Damos lo mejor cuando hackeamos, creamos y exploramos.',
      title: 'Hackea. Crea. Explora.',
      quote: 'Hackear es explorar los límites de lo posible con espíritu juguetón. Las actividades que muestran una inteligencia juguetona tienen valor de hack.',
      origin: 'de dónde viene esto'
    }
  },
  media: {
    live: {
      metaTitle: 'En vivo',
      metaDescription: 'La transmisión en vivo y las grabaciones de Happy Hacking Space.',
      title: 'Ahora mismo',
      lead: 'Todo en esta página se actualiza solo: la puerta, el reloj, el próximo evento y cada push, revisión y merge en cuanto llega.',
      onAir: 'Al aire',
      stream: {
        title: 'Transmisión en vivo de Happy Hacking Space',
        label: 'Cargar la transmisión',
        note: 'carga el reproductor de Kick, que pone sus propias cookies'
      },
      statusNote: 'El estado de arriba se comprueba con Kick cada 30 segundos. Fuera del aire, la cuenta regresiva dice cuándo empieza el próximo evento.',
      onGithub: 'En GitHub',
      recordings: 'Grabaciones',
      recordingsLead: 'Lo último subido al canal de la comunidad, directo de su feed.',
      subscribe: 'Suscríbete en YouTube',
      viewsOne: '{n} vista',
      viewsOther: '{n} vistas',
      short: 'short',
      from: 'De {title}'
    },
    stickers: {
      title: 'Stickers',
      metaDescription: 'Stickers de Happy Hacking Space.',
      lead: 'Todas las laptops de un meetup están cubiertas de estos. Ven a uno y llévate algunos. Pasa el cursor para despegarlos.',
      names: {
        pixelated: 'Pixelado',
        believeIt: 'Créelo',
        frenz: 'Frenz',
        fanta: 'Fanta, edición HHS',
        minecraft: 'Minecraft, edición HHS'
      }
    }
  },
  about: {
    meta: {
      title: 'Acerca de',
      description: 'Happy Hacking Space es un hackerspace sin fines de lucro en {city}, Türkiye. Esto es de dónde viene.'
    },
    header: {
      title: 'Un hogar para hackers en Mesopotamia',
      lead: 'Hackers, artesanos y exploradores que crean cosas juntos en {city} y en línea. Esto es lo que entendemos por hacking y de dónde viene.'
    },
    hacking: {
      title: 'Lo que entendemos por hacking',
      body: 'Explorar los límites de lo posible con espíritu juguetón. Desarmar cosas para ver cómo funcionan, construir lo que nadie pidió y compartir lo que aprendiste. La palabra nació en una maqueta de tren en 1955, y aquí todavía significa eso.',
      activities: {
        weekly: 'HHS Weekly, todos los martes a las 19:00, en el espacio y en línea.',
        fridays: 'Open Source Fridays, donde elegimos un proyecto y lo sacamos adelante.',
        workshops: 'Talleres de Git, Docker, impresión 3D, IA y electrónica.',
        clubs: 'Clubes de lectura, juegos, deporte, inglés y programación competitiva.',
        tools: 'Herramientas de seguridad de código abierto, creadas y mantenidas por miembros.'
      }
    },
    lineage: {
      title: 'El linaje',
      hint: 'Desplázate de lado. Cada entrada abre su historia.',
      milestones: {
        first: 'Happy Hacking Space hace su primer evento.',
        workshop: 'El primer taller: un miembro enseña lo que sabe.',
        ama: 'El primer AMA: alguien a quien queríamos preguntar, respondiendo en vivo.',
        hackathon: 'El primer hackathon: un fin de semana y un problema de esta ciudad.',
        nth: 'El evento número {n}.'
      },
      next: 'sigue',
      continues: 'La línea continúa contigo.'
    },
    faq: {
      title: 'Preguntas',
      items: {
        what: {
          q: '¿Qué es HHS?',
          a: 'Una comunidad sin fines de lucro de hackers, artesanos y exploradores de Mesopotamia que crean juntos. {identity}'
        },
        join: {
          q: '¿Cómo me uno?',
          a: 'Únete a la comunidad de WhatsApp o ven a uno de los eventos presenciales. Eso es todo.'
        },
        free: {
          q: '¿Es gratis?',
          a: 'Sí. Unirse y la mayoría de los eventos son gratis. Algunos talleres especiales pueden pedirte que cubras el costo de los materiales.'
        },
        code: {
          q: '¿Necesito saber programar?',
          a: 'No. Los principiantes son la razón de todo esto. Trae curiosidad y lee las tres reglas.'
        },
        run: {
          q: '¿Puedo organizar un evento o empezar un proyecto?',
          a: 'Sí. Esa es la regla #2, la do-ocracia: si quieres que se haga, hazlo. La regla #3 dice que enseñes lo que aprendes.'
        }
      },
      more: '¿Te quedan dudas? <visit>Planea una primera visita</visit> o <join>únete a la comunidad</join>.'
    },
    legal: {
      title: 'identidad legal',
      legalName: 'Nombre legal',
      registry: 'Registro',
      address: 'Dirección',
      email: 'Correo'
    }
  },
  projects: {
    meta: {
      title: 'Proyectos',
      description: 'Herramientas de seguridad, OSINT e IA de código abierto creadas por la comunidad de Happy Hacking Space.'
    },
    tools: {
      vt: { summary: 'Levanta laboratorios vulnerables a propósito, como DVWA, Juice Shop y WebGoat, desde tu terminal.' },
      sindoq: {
        meaning: 'caja',
        summary: 'Una sola API para ejecutar código no confiable generado por IA en Docker, Podman, gVisor, Firecracker, Kubernetes o la nube.'
      },
      gakido: { summary: 'Un cliente HTTP rápido en Python que se hace pasar por navegadores reales sobre HTTP/1.1, 2 y 3.' },
      dit: {
        meaning: 'encontró',
        summary: 'Te dice para qué sirven una página HTML, un formulario y cada uno de sus campos, usando machine learning.'
      },
      funURL: { summary: 'Una navaja suiza para URLs: analiza, valida, modifica, codifica, decodifica y elimina duplicados.' },
      pirebok: {
        meaning: 'bruja',
        summary: 'Un fuzzer adversarial guiado que hace evolucionar payloads con búsqueda evolutiva.'
      },
      metamaska: { summary: 'Clasifica payloads maliciosos: SQL injection, XSS, path traversal y command injection.' },
      witness: { summary: 'Captura evidencias web y las sella con integridad criptográfica, para que puedas probar que lo viste.' },
      osmctl: { summary: 'OpenStreetMap desde la terminal: lee, busca, edita y contribuye de vuelta al mapa.' },
      hush: { summary: 'Un teleprompter invisible en el notch de tu MacBook que sigue tu voz. Funciona en local.' },
      'awesome-hackathon': { summary: 'Herramientas y recursos para ayudarte a construir, diseñar y ganar hackathons.' }
    },
    index: {
      lead: 'Todo lo que creamos es de código abierto. Elige uno, lee los issues, abre un pull request. Ese es todo el onboarding.',
      patternHint: 'Cada patrón nace del nombre de la herramienta. Pasa el cursor para ejecutarlo.',
      issues: {
        title: 'Toma algo',
        lead: '{count} issues abiertos que nadie ha tomado todavía. Primero los aptos para principiantes. Comenta que te encargas tú y luego abre un pull request.'
      },
      repos: {
        title: 'Todos los repositorios',
        lead: '{count} activos, primero el push más reciente. Cada uno tiene aquí una página con su README.',
        pushed: 'push {time}'
      },
      archived: {
        title: 'Archivados',
        lead: 'Terminados o dejados de lado. Todavía se pueden leer y se les puede hacer fork.'
      },
      merges: {
        title: 'Un año de merges',
        recent: 'fusionados hace poco, por {count} personas',
        byline: '{repo} por @{author}'
      },
      agents: {
        title: 'Úsalas desde tu agente',
        lead: 'Cada herramienta viene como skill para Claude Code, Codex y Gemini CLI.',
        mcp: 'O conecta tu agente a este sitio:',
        skills: 'Cómo funcionan las skills',
        all: 'Todos los repositorios'
      }
    },
    repo: {
      archived: 'archivado',
      pushed: 'push {time}',
      kurdishFor: '“{meaning}” en kurdo',
      oak: 'mira su rama en el roble',
      contribute: 'contribuye en github',
      noReadme: 'Este repositorio todavía no tiene README. Escribir uno es un buen primer pull request.',
      install: 'instalar',
      merged: 'fusionados hace poco',
      noMerges: 'Todavía no hay pull requests fusionados. El tuyo podría ser el primero.',
      all: 'todos los proyectos',
      commits: {
        title: '{count} commits en 52 semanas',
        label: '{count} commits en las últimas 52 semanas',
        week: '{count} commits',
        start: 'hace un año',
        end: 'esta semana'
      }
    }
  },
  people: {
    team: {
      meta: {
        title: 'Personas',
        description: 'Las personas voluntarias que llevan Happy Hacking Space, y todas las que publican código con ellas.'
      },
      title: 'Personas',
      lead: '{count} personas voluntarias dirigen los clubes, llevan el espacio y mantienen vivos los martes. Señala una cara para conocerla bien.',
      departments: {
        HQ: 'Sede central',
        HHSHD: 'División de secundaria',
        HHSCD: 'HHS Dicle'
      },
      shippers: {
        title: 'Todas las personas que han publicado código aquí',
        lead: 'Cualquiera con un commit en uno de nuestros proyectos de código abierto. Los cargos son opcionales; los commits no. Elige una cara para iluminar sus hojas en el roble.',
        tipOne: '@{login}: {commits} commits en {repos} proyecto',
        tipOther: '@{login}: {commits} commits en {repos} proyectos'
      },
      alumni: {
        title: 'Gracias',
        lead: 'Construyeron parte de lo que hay aquí y luego lo pasaron a otros.'
      },
      outro: 'Aquí nadie fue nombrado. Cada una de estas personas vio algo que había que hacer y lo hizo. Esa es la regla #2, y la lista está abierta.'
    },
    support: {
      meta: {
        title: 'Apoya',
        description: 'Cómo apoyar a Happy Hacking Space: tiempo, habilidades, espacio y hardware.'
      },
      title: 'Apoya',
      lead: 'Ahora mismo no aceptamos donaciones en dinero. Lo que mantiene vivo el espacio es tiempo, habilidades, salas y hardware, y todo eso lo aceptamos con gusto.',
      ways: {
        teach: { title: 'Enseña algo', body: 'Da un taller o una charla. Todo lo que sabemos nos lo enseñó alguien de aquí.' },
        code: { title: 'Publica código', body: 'Todas las herramientas son de código abierto. Elige un issue y abre un pull request.' },
        host: { title: 'Acógenos', body: 'Una sala, un rincón de café o un laboratorio por una tarde: así suceden los eventos.' },
        hardware: { title: 'Presta hardware', body: 'Laptops para quien no tiene, placas, impresoras, piezas.' },
        sponsor: { title: 'Patrocina un evento', body: 'Té, comida y premios para un hackathon o un fin de semana de talleres.' },
        bring: { title: 'Trae gente', body: 'Cuéntale a una persona curiosa lo de los martes. Así llegamos la mayoría.' }
      },
      roles: {
        title: 'Puestos abiertos',
        body: 'No hay puestos pagados ni puestos abiertos a los que postularse ahora mismo. Todos los roles aquí son voluntarios, y la mayoría empezaron porque alguien hizo el trabajo antes de que nadie lo pidiera. Eso es do-ocracia.',
        team: 'Conoce a quienes lo hicieron'
      },
      institutions: {
        title: 'para instituciones',
        body: '{identity} Las consultas sobre alianzas y subvenciones van a <a>{email}</a>.'
      }
    },
    contact: {
      meta: {
        title: 'Contacto',
        description: 'Todas las formas de contactar con Happy Hacking Space.'
      },
      title: 'Contacto',
      lead: 'Escríbenos, o encuéntranos donde ya estés.',
      email: {
        title: 'correo',
        body: 'Charlas, alianzas, visitas escolares, prensa. Una persona lee cada mensaje.'
      },
      post: {
        title: 'correo postal',
        visit: 'mejor planea una visita'
      },
      groups: {
        talk: 'habla',
        watch: 'mira y escucha',
        follow: 'sigue',
        build: 'construye'
      },
      channels: {
        whatsapp: 'Comunidad de WhatsApp',
        podcast: 'Podcast en Spotify'
      }
    }
  },
  policy: {
    conduct: {
      meta: {
        title: 'Código de conducta',
        description: 'Cómo nos tratamos en Happy Hacking Space y cómo reportar un problema.'
      },
      title: 'Código de conducta',
      lead: 'La versión corta es la regla #1: sean excelentes los unos con los otros. La versión larga está abajo, con cómo reportar un problema.',
      report: {
        title: 'reporta un problema',
        body: 'Escribe a <a>{email}</a> o díselo en persona a cualquier miembro del equipo. Los reportes son confidenciales.'
      },
      rules: 'las tres reglas',
      unavailable: 'Ahora no se pudo cargar el texto completo.'
    },
    security: {
      meta: {
        title: 'Seguridad',
        description: 'Cómo reportar una vulnerabilidad en los proyectos de Happy Hacking Space.'
      },
      title: 'Reporta una vulnerabilidad',
      lead: 'Creamos herramientas de seguridad, así que nos tomamos en serio los reportes. Gracias por avisarnos primero.',
      unavailable: 'Ahora no se pudo cargar la política.'
    },
    brand: {
      meta: {
        title: 'Marca',
        description: 'Logos, colores, tipografía y stickers de Happy Hacking Space.'
      },
      title: 'Marca',
      lead: 'Logos, colores y tipografía para quien haga algo con HHS o sobre HHS. Úsalos libremente; mantén la bandera amarilla.',
      download: 'Descargar todo (.zip)',
      logos: {
        title: 'Logos',
        flagColor: { label: 'Bandera, color', download: 'Descargar bandera, color' },
        flagWhite: { label: 'Bandera, blanco', download: 'Descargar bandera, blanco' },
        wordmarkWhite: { label: 'Logotipo, blanco', download: 'Descargar logotipo, blanco' },
        wordmarkBlack: { label: 'Logotipo, negro', download: 'Descargar logotipo, negro' }
      },
      alive: {
        title: 'La bandera está viva',
        body: 'En la web, la bandera se dibuja con celdas del Juego de la vida y lanza planeadores, el emblema hacker. Usa la versión de celdas para pantallas y animación; usa la bandera vectorial para imprimir.',
        why: 'por qué planeadores'
      },
      colors: {
        title: 'Colores',
        notes: {
          flag: 'El único acento. Celdas vivas, enlaces, la propia bandera.',
          night: 'Fondo.',
          mortar: 'Texto, por la cal entre las piedras de basalto de {city}.',
          dust: 'Texto secundario.',
          ash: 'Etiquetas y metadatos.'
        }
      },
      type: {
        title: 'Tipografía',
        roles: {
          doto: 'Display. Una fuente de matriz de puntos hecha con las mismas celdas que el Juego de la vida.',
          departure: 'Etiquetas, horas, la terminal.',
          geist: 'Todo lo que lees.'
        }
      },
      stickers: {
        title: 'Stickers',
        body: '<a>Mira todos los stickers</a> y luego consigue los de verdad en un meetup.'
      }
    }
  }
}

export default dict
