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
      groups: { happen: 'pasa', make: 'crea', belong: 'comunidad', org: 'org' },
      shop: 'Tienda',
      clubs: 'Clubes',
      parents: 'Para madres y padres',
      safety: 'Seguridad personal',
      philanthropy: 'Filantropía',
      privacy: 'Privacidad',
      terms: 'Términos'
    },
    terminal: {
      label: 'Terminal',
      close: 'esc para cerrar',
      welcome: 'Happy Hacking Space, {city}. Escribe `help`.',
      help: {
        snow: 'activa o desactiva el tema de invierno',
        theme: 'cambia el tema: main, winter, spring, summer, autumn o auto',
        next: 'qué hay esta semana',
        tools: 'las herramientas que creamos, con `man <tool>` para una',
        rules: 'las reglas, o abre el póster n',
        log: 'lo que la gente hace en GitHub, en vivo',
        ls: 'todas las páginas; `open <page>` para ir',
        grep: 'busca eventos, posts, proyectos y personas',
        issues: 'trabajo abierto que cualquiera puede tomar',
        join: 'entra',
        stats: 'números, en vivo',
        fortune: 'una frase de quienes vinieron antes',
        glider: 'el emblema hacker',
        jazari: 'quién programó máquinas aquí primero',
        ctf: 'hay seis flags escondidas en este sitio',
        mcp: 'conecta tu agente de IA a este sitio',
        finger: 'ilumina las hojas de una persona en el roble',
        fox: 'encuentra al zorro en la puerta'
      },
      log: { empty: 'Todavía no se ha cargado actividad. Inténtalo de nuevo en un momento.' },
      rules: { missing: 'No hay regla {n}. Las reglas van de {first} a {last}.' },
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
        intro: 'Hay seis flags escondidas en este sitio web. Formato: HHS{...}. Encontradas {found} de {total}.',
        hints: {
          '1': 'Los desarrolladores tienen sus herramientas abiertas. Tú también deberías.',
          '2': 'A los robots se les dice adónde no ir. Lee lo que se les dice.',
          '3': 'Pregúntale al espacio si está abierto y luego mira más allá del body.'
        },
        submit: 'Envía una con `submit HHS{...}`. ¿Encontraste las seis? Enséñalo en un meetup.'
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
        line1: 'Ismail al-Jazari sirvió a la corte artúquida de Amed. Su Libro del',
        line2: 'conocimiento de ingeniosos mecanismos se terminó en Amed en 1206.',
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
        zero: "Tras la cosecha, el campo está cubierto de rastrojo. Un zorro limpia un trozo y en la tierra despejada brota un tallo.",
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
      snow: {
        started: 'Que nieve.',
        stopped: 'La nieve está apagada en todo el sitio. `snow` la trae de vuelta.'
      },
      theme: 'Tema: {theme}. Cambia con `theme main`, `theme winter`, `theme spring`, `theme summer`, `theme autumn` o `theme auto`.',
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
        noName: 'Escribe tu nombre, por favor.',
        emailPlaceholder: "Tu correo electrónico",
        note: "Puedes darte de baja cuando quieras. Cómo tratamos tu dirección: {privacy}.",
        privacy: "política de privacidad"
      },
      video: {
        play: 'Reproducir {title}'
      }
    },
    shop: {
      products: {
        pixelated: 'Pixelated',
        believeIt: 'Believe it',
        frenz: 'Frenz',
        fanta: 'Fanta, edición HHS',
        minecraft: 'Minecraft, edición HHS',
        pack: 'Pack de stickers'
      },
      priceSoon: 'precio pronto',
      add: 'Añadir al carrito',
      addNamed: 'Añadir {name} al carrito',
      inCart: 'en el carrito: {n}',
      cart: {
        title: 'carrito',
        empty: 'Todavía no hay nada aquí. Elige un sticker.',
        count: 'artículos: {n}',
        more: 'Uno más de {name}',
        less: 'Uno menos de {name}',
        remove: 'Quitar {name}',
        max: 'Como máximo {n} de cada uno.',
        total: 'total',
        totalLater: 'El total se fija cuando se abran los pagos.',
        clear: 'Vaciar el carrito',
        added: '{name} añadido. Artículos en el carrito: {n}.',
        changed: '{name}: {n} en el carrito.',
        removed: '{name} quitado.',
        cleared: 'El carrito está vacío.'
      },
      checkout: {
        button: 'Pagar',
        sending: 'Procesando el pago...',
        paymentsClosed:
          'Los pagos todavía no están abiertos. Mientras tanto, <meetup>recoge tus stickers en un meetup</meetup> o escribe a <mail>{email}</mail> con lo que tienes en el carrito.',
        notPriced: 'Algunos todavía no tienen precio, así que no se pueden pagar en línea. Escribe a {email} y lo resolvemos.',
        badCart: 'No se pudo leer el carrito. Vacíalo e inténtalo de nuevo.',
        unknownItem: 'Algo del carrito ya no está en la tienda. Quítalo e inténtalo de nuevo.',
        badQuantity: 'Cada artículo se puede pedir de 1 a {max} veces.',
        tooManyItems: 'Son demasiadas líneas para un solo pedido.',
        soldOut: 'Algo del carrito se agotó. Quítalo e inténtalo de nuevo.',
        failed: 'El pago no se inició. Inténtalo de nuevo o escribe a {email}.'
      }
    }
  },
  common: {
    voices: "En sus propias palabras",
    skip: 'Saltar al contenido',
    siteDescription: 'Un hackerspace sin fines de lucro en {city}. Herramientas de seguridad de código abierto, eventos, hackathons y talleres, abiertos a cualquiera que quiera aprender.',
    footer: {
      identity: '{publicName} es el nombre público de {legalName}, una asociación sin fines de lucro registrada ({registry}).',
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
      kicker: 'Amed, 1206',
      title: 'Alguien en esta ciudad programó una máquina hace 820 años.',
      p1: 'Ismail al-Jazari sirvió a la corte artúquida de Amed. En 1206, en Amed, terminó el <em>Libro del conocimiento de ingeniosos mecanismos</em>: cincuenta máquinas, cada una con instrucciones para construirla.',
      p2: 'Una era una banda de músicos autómatas. Unas clavijas en un tambor giratorio levantaban palancas que los hacían tocar, así que mover las clavijas cambiaba la música. Es quizá una de las primeras máquinas programables, y él dejó escrito cómo funcionaba para que cualquiera la construyera.',
      try: 'Mueve las clavijas y gira el tambor.'
    },
    tools: {
      title: 'Creamos en abierto las herramientas con las que queríamos aprender.',
      stars: '<count/> estrellas en nuestros repositorios, contadas en vivo.',
      more: 'Ver los {count} en GitHub',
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
      wall: 'Todas las personas que han contribuido a Happy Hacking Space en GitHub, alrededor de la sonrisa de HHS'
    },
    kinds: {
      title: 'Además de los meetups semanales.',
      hackathons: { label: 'hackathons', body: 'Un fin de semana y un problema de esta ciudad.' },
      workshops: { label: 'talleres', body: 'IA, Git, impresión 3D, electrónica, impartidos por miembros.' },
      events: { label: 'eventos', body: 'Clubes, charlas, encuentros y jornadas de código abierto, todo registrado.' },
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
      jazari: 'En Amed, al-Jazari termina un libro de cincuenta máquinas y cómo construirlas.',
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
      p3: 'No es de nadie. Cualquiera que comparta la cultura puede usarlo, con una condición que Raymond dejó clara: identifica a quienes construyen, no a quienes entran sin permiso. Lo encontrarás al final del titular de nuestra página de inicio.',
      p4: 'Pon en marcha el tablero. Luego carga el cañón de planeadores y mira nacer el emblema.'
    },
    jazari: {
      kicker: 'amid, 1206',
      title: 'La primera máquina programable de esta ciudad.',
      p1: 'Ismail al-Jazari sirvió a la corte artúquida de Amed durante unos veinticinco años. Su <em>Libro del conocimiento de ingeniosos mecanismos</em> se terminó en Amed en 1206. Describe cincuenta máquinas, desde relojes de agua hasta autómatas, cada una con instrucciones para que otra persona pudiera construirla.',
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
    },
    hhs: {
      title: "Happy Hacking Space, entre dos ríos.",
      p1: "Nuestro primer evento fue en {city} en {year}. {count} eventos después, los encuentros, talleres, AMAs y hackatones los siguen organizando quienes se presentan a hacerlos.",
      p2: "Nuestra parte de la línea, evento a evento, está en la <a>página sobre nosotros</a>. La próxima entrada es tuya."
    },
    eras: {
      tape: { read: "Cinta perforada, desplázate a los lados", chart: "Cómo leer los agujeros", caption: "Si HHS hubiera existido en 1955, un teleimpresor habría anunciado el encuentro así: cinco agujeros por letra. Señala la cinta para leerla. La cinta sigue después del mensaje, y para el resto basta la tabla." },
      bbs: { dial: "Marcar", hangup: "Colgar", mute: "Sin sonido", caption: "En 1984 habrías llamado a HHS por módem. Pulsa marcar y luego escribe HELP.", prompt: ">" },
      wiki: { caption: "Nuestra página tal como habría aparecido en una wiki de hackerspaces en 2007. Todo lo que dice es cierto. Las wikis también guardaban cosas que la página no mostraba." },
      now: { door: "Puerta", open: "abierta", closed: "cerrada", unknown: "sin señal", next: "Próximo evento", none: "nada programado", merges: "Fusionado esta semana", flag: "La flag de hoy no está en la página. Pregúntale a la puerta, en el formato que hablan todos los hackerspaces.", caption: "Y hoy, en directo. Sin época." }
    }
  },
  rules: {
    zero: { title: "Una vida de pirêze no se puede vivir derecha", meaning: "«Pirêze hayat doxrî yaşanmaz.» Pirêze es el rastrojo que queda en el campo tras la cosecha. En Amed también significa mentira.", body: "Mientras el rastrojo cubre la tierra, nada nuevo puede crecer. Límpialo primero: di lo que es verdad, sobre el código, sobre los demás y sobre esta ciudad. Las otras tres reglas se apoyan en ese suelo.", read: "Leer el ensayo" },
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
      lead: '{count} eventos desde {since}. Abiertos a todo el mundo. Las horas son de {city}, UTC+3.',
      subscribe: '+ suscríbete en tu calendario',
      departing: 'Próximas salidas',
      status: { today: 'hoy', tomorrow: 'mañana', inDays: 'en {n} días' },
      archiveTitle: 'Todos los eventos que hemos hecho',
      archiveLead: 'Una fila por año, una celda por semana. Las celdas más brillantes tuvieron más de un evento.',
      wall: {
        title: 'El muro de carteles',
        lead: '{posters} carteles anunciaron {events} eventos. Señala uno para verlo; el número indica cuántos eventos anunció.'
      },
      glossary: {
        title: 'Palabras que usamos',
        lead: 'Abreviaturas que verás en nuestros chats y publicaciones.',
        items: {
          hhs: '<b>HHS</b>: Happy Hacking Space, o sea, nosotros.',
          weekly: '<b>Weekly</b>: HHS Weekly, nuestro encuentro semanal en el espacio.',
          hhh: '<b>HHH</b>: Happy Hacker Hour, nuestro encuentro mensual por la tarde en un café.',
          at: '<b>@lugar</b>: dónde está alguien ahora. «@nevada» significa en Nevada, una cafetería de {city}.'
        }
      },
      years: 'Años',
      year: {
        summary: '{events}, {oneOffs}',
        summaryWithSeries: '{events}, {oneOffs}, {series}',
        eventsOne: '{n} evento',
        eventsOther: '{n} eventos',
        oneOffs: '{n} puntuales',
        series: '{n} series'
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
      next: 'Mira qué sale después',
      recording: { label: 'Reproducir la grabación', note: 'carga el reproductor de YouTube' }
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
      empty: 'Ahora no hay ningún hackathon programado. ¿Quieres organizar uno? Esa es la regla #2.',
      partners: {
        title: 'Organizados con socios',
        lead: 'Hackathons mundiales con una edición en {city}, hechos junto a otros.',
        spaceApps2026: 'Dos días, gratis, con los datos abiertos de la NASA. Un miembro fue Local Lead por segundo año y HHS fue el socio organizador local, con mentores y jurado de la comunidad.',
        spaceApps2025: 'Miembros de HHS en el equipo organizador, como mentores de los equipos y en el jurado.',
        daydream2025: 'La edición local de Daydream, la game jam mundial para adolescentes. 24 horas, cinco juegos.'
      }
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
      rss: 'O síguenos por <a>RSS</a>.',
      all: 'Todos',
      topics: 'Temas',
      topicNames: { security: "Seguridad", ai: "IA y datos", code: "Código", opensource: "Código abierto", community: "Comunidad", ideas: "Ideas" },
      search: "Buscar artículos",
      language: "Idioma",
      page: "Página {n} de {total}",
      empty: "Ningún artículo coincide.",
      clear: "Quitar filtros"
    },
    post: {
      author: "Autor",
      topics: "Temas",
      published: "Publicado",
      minutes: "{n} min de lectura",
      tree: "Contenido",
      newer: "Más reciente",
      older: "Más antiguo",
      writeTitle: "Escribe para el blog",
      writeBody: "Cualquiera puede enviar un artículo: una crónica, la solución de un lab, una charla o un ensayo. Rellena el formulario en GitHub; alguien del equipo lo lee y se publica aquí.",
      writeCta: "Enviar un artículo"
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
      description: 'Happy Hacking Space es un hackerspace sin fines de lucro en {city}. Esto es de dónde viene.'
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
      title: 'Por los hackers, para los hackers.',
      lead:
        'Creemos en un mundo donde cada persona tiene el poder de ser el cambio que quiere ver a su alrededor. {count} personas voluntarias dirigen los clubes, llevan el espacio y mantienen vivos los martes.',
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
      outro: 'Aquí nadie fue nombrado. Cada una de estas personas vio algo que había que hacer y lo hizo. Esa es la regla #2, y la lista está abierta.',
      photo: 'El equipo de Happy Hacking Space, todo junto',
      board: {
        title: 'Junta y asesores',
        roles: { founder: 'Fundador y Chief Hacking Officer', cofounder: 'Cofundador y Ninja' },
        seat: 'Tu nombre aquí',
        seatRole: 'Asesor de la junta',
        seatAsk: '¿Te interesa asesorarnos? <a>Escríbenos.</a>'
      },
      units: {
        hq: { title: 'Sede central', lead: 'Lleva el espacio en {city}: las herramientas, los clubes y los meetups semanales.' },
        campus: { title: 'División universitaria', lead: 'Clubes que llevan estudiantes en sus propias universidades.' },
        school: { title: 'HHS NextGen', lead: 'Para estudiantes de secundaria que quieren empezar pronto.' }
      },
      teams: {
        openSource: { title: 'Código abierto', lead: 'Mantiene las herramientas y revisa lo que envía la gente.' },
        academy: { title: 'Academia y clubes', lead: 'Clubes de lectura, escritura, idiomas y juegos, y las personas que hacen que sigan reuniéndose.' },
        career: { title: 'Carrera', lead: 'CV, entrevistas y primeros empleos.' },
        interns: { title: 'Pasantes', lead: 'Aprenden llevando partes reales de HHS.' },
        dicle: { title: 'HHS Dicle', lead: 'Universidad de Dicle.' },
        sirnak: { title: 'HHS Şırnak', lead: 'Universidad de Şırnak.' },
        highschool: { title: 'Responsables', lead: '' }
      },
      leadsSoon: 'Pronto anunciaremos a las personas responsables. <a>Sobre los clubes</a>',
      community: { title: 'Comunidad', lead: 'Los cargos son opcionales. Todas las personas de abajo publicaron algo.' },
      more: 'Leer más',
      less: 'Mostrar menos'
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
  },
  clubs: {
    meta: {
      title: 'Clubes',
      description:
        'Los clubes de Happy Hacking Space en la Universidad de Dicle y la Universidad de Şırnak, y cómo empezar uno en tu propia universidad o escuela secundaria.'
    },
    title: 'Clubes',
    lead:
      'Happy Hacking Space tiene clubes en dos universidades. Los estudiantes se reúnen en su propio campus, organizan sus propios eventos y siguen las mismas tres reglas que el espacio de {city}.',
    startCta: 'Empieza un club',
    labels: { university: 'universidad', city: 'ciudad', people: 'personas', events: 'eventos' },
    list: {
      dicle: { university: 'Universidad de Dicle', city: '{city}' },
      sirnak: { university: 'Universidad de Şırnak', city: 'Şırnak' }
    },
    soon: { title: 'Pronto anunciaremos a las personas responsables', body: '¿Estudias aquí y quieres ayudar a llevarlo? <a>Escríbenos</a>.' },
    noEvents: 'Todavía no hay eventos. El primero aparecerá aquí.',
    highSchool: {
      title: 'También en secundaria',
      body:
        'HHS NextGen lleva la misma idea a las escuelas secundarias. Una escuela secundaria puede empezar un club igual que una universidad.',
      ledBy: 'Dirigida por {name}.'
    },
    start: {
      title: 'Empieza un club en tu escuela',
      lead: 'Sin cuota y sin formulario de solicitud. Necesitas unas cuantas personas con ganas de construir cosas, una sala y un horario fijo.',
      steps: {
        friends: {
          title: 'Encuentra a dos o tres amigos',
          body: 'Compañeros de clase, alguien del laboratorio, alguien de otra facultad. Un club empieza con unas pocas personas que quieren aprender juntas.'
        },
        write: { title: 'Escríbenos', body: 'Cuéntanos tu escuela, quién eres y qué quieres hacer: <a>{email}</a>. Lo hablamos contigo. Para respuestas más rápidas, pregunta en nuestra <wa>comunidad de WhatsApp</wa>.' },
        first: {
          title: 'Haz una primera reunión',
          body: 'Reserva una sala, trae laptops, elige una cosa para aprender o construir. Empezar en pequeño está bien.'
        },
        weekly: {
          title: 'Mantenlo cada semana',
          body: 'El mismo día, a la misma hora, cada semana. Una reunión regular importa más que una grande: así funciona HHS Weekly todos los martes.'
        }
      }
    },
    rules: { title: 'Las mismas tres reglas', lead: 'Un club es parte de Happy Hacking Space, así que funciona con las mismas reglas que el espacio.' },
    offer: {
      title: 'Lo que aportamos',
      items: {
        firstEvent: 'Ayuda para planear y organizar tu primer evento.',
        speakers: 'Ponentes de la comunidad para dar charlas.',
        playbook: 'Lo que nos funcionó, y lo que no.',
        stickers: '<a>Stickers</a>.'
      },
      not: 'No financiamos clubes ni repartimos hardware. Un club funciona gracias a sus miembros.'
    },
    close: { title: '¿Tu escuela es la siguiente?', body: 'Escribe a <a>{email}</a> con tu escuela, tu ciudad y quién se apunta.' }
  },
  care: {
    parents: {
      meta: {
        title: 'Para madres y padres',
        description: 'Qué es Happy Hacking Space, qué hacen allí los jóvenes, cuánto cuesta y cómo contactar con quienes lo llevan.'
      },
      title: 'Para madres y padres',
      lead: 'Tu hijo o tu hija quiere venir a un hackerspace. Aquí te contamos qué pasa allí, quién está en la sala, qué se lleva a casa y cómo puedes venir a verlo en persona.',
      proof: {
        label: 'hasta ahora',
        events: 'eventos desde {year}',
        workshops: 'talleres y charlas',
        people: 'personas han hecho nuestro código abierto',
        cost: 'liras por participar'
      },
      evening: {
        label: 'una tarde en hhs',
        title: 'Así es un meetup semanal',
        lead: 'Cada {day}, a la misma hora y en el mismo sitio. Así transcurre la tarde.',
        steps: {
          arrive: { title: 'Llegar', body: 'Se abren las puertas. Quien viene por primera vez recibe un saludo y alguien con quien sentarse.' },
          hello: { title: 'Saludar', body: 'Una ronda rápida: quién eres y en qué estás trabajando. Decir “nada todavía” está bien.' },
          work: { title: 'Hacer cosas', body: 'La gente se junta en parejas, se ayuda y trabaja en código, electrónica o lo que le despierte curiosidad.' },
          share: { title: 'Enseñar lo que hiciste', body: 'Quien quiere enseña lo que ha hecho. Las cosas pequeñas también cuentan.' },
          home: { title: 'Volver a casa', body: 'El meetup termina a la hora que indica la página del evento.' }
        }
      },
      gain: {
        label: 'lo que se llevan',
        title: 'Habilidades que se notan',
        items: {
          portfolio: { title: 'Un portafolio público', body: 'Su trabajo queda en GitHub con su propio nombre. Universidades y empresas pueden ver lo que han construido, no solo lo que han estudiado.' },
          speak: { title: 'Seguridad para hablar', body: 'Explicar un proyecto ante una sala y luego dar un taller: así es como aquí los principiantes tímidos acaban enseñando.' },
          team: { title: 'Trabajar con otras personas', body: 'Los proyectos reales implican revisiones, plazos y ayudar a alguien que se ha atascado.' },
          network: { title: 'Gente de la que aprender', body: 'Ingenieros, investigadores y estudiantes unos años por delante, todos en la misma sala cada semana, en su propia ciudad.' }
        }
      },
      visit: {
        title: 'Acompáñale la primera vez',
        body: 'Las madres y los padres son bienvenidos en todos los meetups. Siéntate, conoce a quienes organizan y pregunta lo que quieras.',
        next: 'Próximo meetup: {when}, {place}',
        none: 'El próximo meetup aparecerá en la página de eventos.',
        cta: 'Cómo llegar',
        write: 'O escríbenos antes'
      },
      what: {
        label: 'qué es',
        title: 'Un lugar para aprender haciendo cosas',
        body:
          'Happy Hacking Space es una comunidad de personas en {city} a las que les gusta desarmar cosas, construir otras nuevas y enseñarse unas a otras. {identity}',
        hacking:
          'Aquí, hacking significa curiosidad: descubrir cómo funciona algo y hacer algo propio. No tiene nada que ver con entrar en los sistemas de otras personas.'
      },
      do: {
        label: 'qué hacen',
        title: 'Qué hacen aquí los jóvenes',
        items: {
          weekly: 'Vienen al meetup semanal, conocen gente y trabajan en lo que les despierte curiosidad.',
          workshops: 'Aprenden en talleres prácticos: Git, electrónica, impresión 3D, programación y más.',
          projects: 'Construyen proyectos con otras personas y los publican como código abierto.',
          teach: 'Enseñan lo que aprendieron. Explicar algo es la mejor forma de entenderlo.',
          clubs: 'Se unen a un club de lectura, juegos, deportes, inglés o programación competitiva.'
        }
      },
      facts: {
        cost: {
          label: 'costo',
          value: 'Unirse es gratis',
          body: 'Unirse y la mayoría de los eventos son gratis. Algunos talleres especiales pueden pedirte que cubras el costo de los materiales. No aceptamos donaciones en dinero.'
        },
        where: {
          label: 'dónde',
          value: 'En lugares públicos',
          body:
            'Los meetups son en cafés públicos y en nuestro espacio en {city}. Algunos eventos son en línea. Cada <events>página de evento</events> indica el lugar y la hora exactos.'
        },
        who: {
          label: 'quién',
          value: 'Cualquier persona curiosa',
          body: 'No hace falta experiencia. Hay una División de secundaria para adolescentes, y <clubs>clubes universitarios</clubs> para estudiantes.'
        }
      },
      people: {
        label: 'quién lo lleva',
        title: 'Personas voluntarias, no personal contratado',
        body:
          'HHS lo llevan personas voluntarias de la comunidad. Puedes ver quiénes son en la <team>página del equipo</team> y hablar con cualquiera de ellas en un evento.'
      },
      safety: {
        label: 'seguridad',
        title: 'Lo básico',
        rules: 'Todo el mundo sigue las mismas reglas:',
        conduct: 'Un <conduct>código de conducta</conduct> se aplica en cada evento y en nuestros espacios en línea.',
        more: 'Cómo cuidamos la seguridad en los eventos y en línea, y cómo reportar un problema: <safety>Seguridad personal</safety>.'
      },
      contact: {
        title: 'Habla con nosotros',
        body: 'Escribe a <a>{email}</a> con cualquier pregunta, o ven a un evento con tu hijo o tu hija y conoce a la gente.'
      },
      faq: {
        title: 'Preguntas',
        items: {
          cost: { q: '¿Cuesta algo?', a: 'Unirse y la mayoría de los eventos son gratis. Algunos talleres especiales pueden pedirte que cubras el costo de los materiales. No aceptamos donaciones en dinero.' },
          experience: {
            q: '¿Mi hijo o mi hija necesita saber programar?',
            a: 'No. Los principiantes son bienvenidos y la mayoría empezó sin saber nada. Basta con la curiosidad.'
          },
          age: {
            q: '¿Qué edad tiene que tener mi hijo o mi hija?',
            a: 'Escribe a {email} con su edad y te diremos qué eventos le van bien. Para adolescentes está la División de secundaria, y el alumnado universitario tiene sus propios clubes.'
          },
          adults: {
            q: '¿Quién está a cargo en un evento?',
            a: 'Cada evento lo llevan personas voluntarias del equipo de organización. Puedes preguntarles lo que sea, cuando quieras, o conocerlas antes en la página del equipo.'
          },
          come: { q: '¿Puedo acompañarle?', a: 'Sí. Los eventos son abiertos, y venir es una buena forma de conocer el lugar en persona.' },
          where: {
            q: '¿Dónde y cuándo son los eventos?',
            a: 'El meetup semanal es la forma más fácil de empezar. Cada página de evento indica el lugar y la hora exactos; algunos eventos son en línea.'
          },
          photos: {
            q: '¿Se toman fotos en los eventos?',
            a: 'Sí, y algunas aparecen en este sitio. Cualquiera puede pedir no salir, o que se quite una foto, escribiendo a {email}.'
          },
          other: { q: 'Mi pregunta no está aquí.', a: 'Escribe a {email}. Alguien del equipo la leerá y te responderá.' }
        }
      }
    },
    safety: {
      meta: {
        title: 'Seguridad personal',
        description: 'Cómo Happy Hacking Space mantiene seguros sus eventos y espacios en línea, y cómo reportar un problema.'
      },
      title: 'Seguridad personal',
      lead: 'Todo el mundo debería sentirse seguro en HHS, en persona y en línea. Esto es lo que esperamos, y qué hacer cuando algo va mal.',
      report: {
        label: 'reportar un problema',
        body: 'Escribe a <a>{email}</a> o habla con alguien de la organización en el evento. No necesitas pruebas, y no necesitas estar seguro.'
      },
      principles: {
        label: 'principios',
        title: 'Lo que esperamos',
        rules: 'Las mismas reglas se aplican en todas partes:',
        conduct: 'Nuestro <conduct>código de conducta</conduct> detalla lo que no es aceptable. Se aplica en cada evento y en cada espacio en línea.'
      },
      events: {
        label: 'en los eventos',
        title: 'En persona',
        items: {
          public: 'Los meetups son en lugares públicos: cafés y nuestro espacio en {city}. Cada página de evento indica el lugar y la hora exactos.',
          open: 'Los eventos son abiertos. Madres, padres, amistades y quienes vienen por primera vez pueden venir a ver.',
          organizers: 'Si algo no te parece bien, díselo enseguida a alguien de la organización.',
          leave: 'Siempre puedes apartarte o irte. Nadie tiene que quedarse en una situación que no le gusta.'
        }
      },
      online: {
        label: 'en línea',
        title: 'En nuestros espacios en línea',
        body: 'La comunidad habla en <whatsapp>WhatsApp</whatsapp> y <discord>Discord</discord>. El código de conducta se aplica allí igual que en la sala.',
        items: {
          personal: 'Ten cuidado con tu información personal: tu dirección, tu número de teléfono o tu escuela. Comparte solo lo que quieras compartir.',
          dm: 'Si alguien te escribe en privado de una forma que te incomoda, puedes dejar de responder y contárnoslo.',
          report: 'Reportar algo en línea funciona igual: escríbenos, y adjunta una captura de pantalla si puedes.'
        }
      },
      photos: {
        label: 'fotos y privacidad',
        title: 'Fotos',
        body:
          'Tomamos fotos en los eventos y algunas aparecen en este sitio. Si no quieres salir en ellas, díselo a quien esté tomando las fotos. Para que se quite una foto, escribe a <a>{email}</a>. Más información en la <privacy>política de privacidad</privacy>.'
      },
      after: {
        label: 'después de un reporte',
        title: 'Qué pasa después',
        items: {
          read: 'Leemos todos los reportes.',
          decide:
            'Las personas que llevan el espacio deciden qué hacer según el código de conducta, desde una conversación hasta pedirle a alguien que se vaya.',
          ask: 'Si quieres saber en qué quedó tu reporte, pregúntanos.'
        }
      },
      software: '¿Encontraste una vulnerabilidad en uno de nuestros proyectos? Eso es otra cosa: consulta la <security>política de seguridad</security>.',
      contacts: {
        label: 'contactos',
        email: 'Correo',
        event: 'En un evento',
        eventBody: 'Cualquier persona de la organización',
        online: 'En línea',
        onlineBody: 'Escribe a alguien de la organización, o mándanos un correo'
      }
    }
  },
  legal: {
    shared: {
      updated: 'Última actualización: {date}',
      contents: 'en esta página',
      note: {
        title: 'lenguaje claro',
        body: 'Esta es una versión en lenguaje claro. Seguirá una versión jurídicamente vinculante. ¿Preguntas? Escribe a <mail>{email}</mail>.'
      }
    },
    privacy: {
      meta: {
        title: 'Privacidad',
        description: 'Qué hace el sitio web de Happy Hacking Space con tus datos, y tus derechos según la ley de protección de datos (KVKK).'
      },
      title: 'Privacidad',
      lead: 'Puedes leer todo este sitio sin una cuenta, y no rastreamos a nadie. Esto es exactamente lo que sí maneja.',
      sections: {
        controller: {
          title: 'Quiénes somos',
          p1:
            '{publicName} es el nombre público de {legalName}, una asociación sin fines de lucro registrada ({registry}). Según la Ley de Protección de Datos Personales (KVKK, Ley n.º 6698), la asociación es la responsable del tratamiento de los datos de este sitio web.',
          p2: 'Dirección: {address}. Correo: <mail>{email}</mail>.'
        },
        collect: {
          title: 'Qué recopilamos y por qué',
          p1: 'Leer el sitio no te pide nada. Esto es todo lo que maneja:',
          list: {
            newsletter:
              '<b>Boletín.</b> Si te suscribes, enviamos el nombre y el correo electrónico que escribes a Loops, el servicio que envía nuestro boletín, marcados como suscripción desde el sitio web. Los usamos solo para enviarte el boletín. En las direcciones de Gmail quitamos antes los puntos y las etiquetas "+", para que una misma bandeja de entrada no pueda suscribirse muchas veces. Esto se basa en tu consentimiento, que puedes retirar en cualquier momento.',
            spam:
              '<b>Protección contra spam.</b> Cuando se envía el formulario de suscripción, nuestro servidor guarda tu dirección IP en memoria durante unos diez minutos, para no permitir más de tres suscripciones desde una misma dirección en ese tiempo. Nunca se escribe en disco ni se comparte. El formulario también tiene un campo oculto y anota cuánto tiempo estuvo abierto, para detectar bots; ninguna de las dos cosas se guarda.',
            logs:
              '<b>Registros de solicitudes.</b> Cada página que abres pasa por nuestro proveedor de alojamiento, cuyos servidores registran datos técnicos como tu dirección IP, la dirección solicitada, la hora y tu navegador. Se usan para hacer funcionar y proteger el sitio. Las búsquedas que escribes en el sitio llegan a nuestro propio servidor como cualquier otra solicitud; no las guardamos.',
            language:
              '<b>Idioma.</b> Tu navegador le dice a cada sitio web qué idiomas prefieres. En tu primera visita lo usamos para mostrarte el sitio en tu idioma, y no lo guardamos.',
            email: '<b>Mensajes.</b> Si nos escribes, recibimos lo que envías y lo usamos para responderte.',
            people:
              '<b>Personas en el sitio.</b> La página del equipo muestra los nombres y las fotos de sus miembros, las páginas de eventos pueden mostrar fotos de nuestros eventos, y el feed de actividad muestra los nombres de usuario públicos de GitHub de quienes contribuyen a nuestros proyectos. Si apareces en algún lugar y quieres que se cambie o se quite, escríbenos.'
          }
        },
        storage: {
          title: 'Cookies y almacenamiento del navegador',
          p1: 'El sitio usa una cookie y un elemento de almacenamiento del navegador. Ambos existen solo para que el sitio funcione, y ninguno te rastrea.',
          list: {
            lang:
              '<code>hhs-lang</code> (cookie): se guarda solo cuando eliges un idioma en el selector de idioma, para que el sitio recuerde tu elección. Contiene un código de idioma y caduca al cabo de un año.',
            ctf:
              '<code>hhs-ctf</code> (almacenamiento local): si juegas al capture-the-flag oculto, recuerda qué flags encontraste. Nunca sale de tu navegador.'
          }
        },
        never: {
          title: 'Lo que no hacemos',
          list: {
            tracking: 'Nada de analítica, píxeles de seguimiento ni scripts publicitarios.',
            ads: 'Nada de anuncios, y no vendemos ni alquilamos tus datos a nadie.',
            profiling: 'Nada de perfiles ni decisiones automatizadas sobre ti.',
            fonts: 'Nada de servicios externos de fuentes o scripts: las fuentes se sirven desde este sitio.'
          }
        },
        thirdParties: {
          title: 'Terceros',
          p1:
            'Algunas funciones usan otros servicios. Cada vez que tu navegador carga algo de otro servicio, ese servicio ve tu dirección IP y los datos de tu navegador, y los trata según su propia política de privacidad.',
          list: {
            loops:
              '<b>Loops</b> guarda la lista de suscriptores del boletín y envía el boletín. Está en el extranjero, así que al suscribirte tu nombre y tu correo electrónico se transfieren al extranjero.',
            hosting: '<b>Nuestro proveedor de alojamiento</b> sirve el sitio y guarda los registros de solicitudes descritos arriba.',
            youtube:
              '<b>YouTube.</b> Las grabaciones de la página en vivo y de las páginas de eventos cargan el reproductor, en el modo de privacidad mejorada de YouTube (youtube-nocookie.com), solo después de que pulsas reproducir. Hasta entonces, las miniaturas pasan por nuestro propio servidor y tu navegador no contacta con YouTube.',
            kick: '<b>Kick.</b> El reproductor de la transmisión en vivo se carga solo después de que pulsas reproducir.',
            github:
              '<b>GitHub.</b> Todo lo que mostramos de GitHub, incluidas las fotos de perfil, lo obtiene nuestro servidor, así que tu navegador no contacta con GitHub mientras lees el sitio.',
            links: '<b>Los enlaces</b> a otros sitios, como GitHub, WhatsApp o redes sociales, te conectan con ellos solo cuando los sigues.'
          }
        },
        retention: {
          title: 'Cuánto tiempo lo guardamos',
          list: {
            newsletter: '<b>Boletín:</b> hasta que te des de baja, con el enlace de cualquier boletín o escribiéndonos. Entonces te quitamos de la lista.',
            spam: '<b>Dirección IP para la protección contra spam:</b> unos diez minutos, solo en memoria.',
            logs: '<b>Registros de solicitudes:</b> mientras nuestro proveedor de alojamiento los conserve.',
            storage: '<b>Cookie y almacenamiento local:</b> en tu propio navegador, hasta que caduquen o los borres.'
          }
        },
        rights: {
          title: 'Tus derechos',
          p1: 'El artículo 11 de la KVKK te da derecho a:',
          list: {
            learn: 'saber si tratamos datos personales sobre ti;',
            info: 'pedir información sobre ellos si los tratamos;',
            purpose: 'saber por qué los tratamos y si se usan para ese fin;',
            recipients: 'conocer a los terceros, en el país o en el extranjero, a quienes se transfieren;',
            correct: 'que se corrijan si están incompletos o son incorrectos;',
            erase: 'que se borren o destruyan en las condiciones del artículo 7;',
            notify: 'que esas correcciones y supresiones se comuniquen a los terceros que los recibieron;',
            object: 'oponerte a un resultado en tu contra que provenga exclusivamente de un análisis automatizado;',
            compensation: 'reclamar una indemnización si sufres un daño porque se trataron de forma ilícita.'
          },
          p2:
            'Para ejercer cualquiera de estos derechos, escribe a <mail>{email}</mail> o envía una carta a la dirección de arriba. Di quién eres y qué pides. La KVKK nos obliga a responder en un plazo de 30 días y, por regla general, de forma gratuita.',
          p3:
            'Si no estás conforme con nuestra respuesta, puedes presentar una queja ante la Autoridad de Protección de Datos Personales (Kişisel Verileri Koruma Kurulu).'
        },
        children: {
          title: 'Menores',
          p1:
            'Nuestros eventos están abiertos tanto a adolescentes como a adultos. El sitio web en sí no recopila nada de nadie, joven o no, salvo que se suscriba al boletín. Si eres madre, padre o tutor y crees que tu hijo o tu hija se suscribió sin tu consentimiento, escríbenos y quitaremos la dirección.'
        },
        changes: { title: 'Cambios', p1: 'Cuando el sitio cambie la forma en que trata los datos, actualizaremos esta página y la fecha de arriba.' }
      }
    },
    terms: {
      meta: {
        title: 'Términos',
        description: 'Los términos de uso del sitio web de Happy Hacking Space: contenido, licencias, eventos, la tienda y responsabilidad.'
      },
      title: 'Términos',
      lead: 'Las reglas para usar este sitio web, breves y en palabras sencillas.',
      sections: {
        operator: {
          title: 'Quién lleva el sitio',
          p1:
            'Este sitio web lo lleva {legalName}, una asociación sin fines de lucro registrada ({registry}), conocida públicamente como {publicName}.',
          p2: 'Dirección: {address}. Correo: <mail>{email}</mail>.'
        },
        use: {
          title: 'Uso del sitio',
          p1:
            'El sitio es de uso gratuito y no necesita una cuenta. Leerlo, compartir enlaces a él y usar sus feeds, su calendario y sus endpoints legibles por máquina es bienvenido.',
          p2:
            'Por favor, no ataques el sitio, no lo sobrecargues ni lo uses para infringir la ley. Si encuentras un problema de seguridad, repórtalo según nuestra <security>política de seguridad</security>.'
        },
        content: {
          title: 'Contenido y licencias',
          list: {
            projects: '<b>Los proyectos</b> son de código abierto, cada uno bajo la licencia de su propio repositorio.',
            site: '<b>Los textos y las fotos del sitio</b> pertenecen a {publicName}, salvo que se indique lo contrario.',
            brand: '<b>Nuestro nombre y logotipos:</b> la <brand>página de marca</brand> los tiene, y explica cómo usarlos.'
          }
        },
        events: {
          title: 'Eventos y código de conducta',
          p1:
            'Participar en nuestros eventos, en línea o en persona, implica seguir nuestro <conduct>código de conducta</conduct>. También explica cómo reportar un problema.'
        },
        shop: {
          title: 'Tienda',
          p1: 'Se está preparando una tienda. Cuando se abran los pagos, las condiciones de venta se publicarán allí antes de que se pueda comprar nada.'
        },
        warranty: {
          title: 'Sin garantía',
          p1:
            'Hacemos lo posible por mantener el sitio correcto y en funcionamiento, pero lo ofrecemos tal cual. Los horarios de los eventos, el estado de la puerta, los datos en vivo y otra información pueden ser incorrectos o estar desactualizados. Nuestro software viene con las condiciones de garantía de su propia licencia.'
        },
        liability: {
          title: 'Responsabilidad',
          p1:
            'En la medida en que la ley lo permita, {publicName} no es responsable de los daños derivados del uso del sitio o de confiar en él. Esto no limita ninguna responsabilidad que la ley no permita limitar.'
        },
        law: { title: 'Legislación aplicable', p1: 'Estos términos se rigen por las leyes de la República de Türkiye.' },
        changes: { title: 'Cambios', p1: 'Podemos actualizar estos términos. Cuando lo hagamos, cambiaremos esta página y la fecha de arriba.' },
        contact: { title: 'Contacto', p1: '¿Preguntas sobre estos términos? Escribe a <mail>{email}</mail>.' }
      }
    }
  },
  give: {
    meta: {
      title: 'Filantropía',
      description: 'Para empresas, fundaciones e instituciones: cómo apoyar a Happy Hacking Space con salas, hardware, eventos y personas.'
    },
    title: 'Filantropía',
    lead: 'Para empresas, fundaciones e instituciones que quieren que más personas en {city} construyan cosas con computadoras.',
    noMoney: {
      label: 'antes que nada',
      title: 'No aceptamos donaciones en dinero.',
      body:
        'Ni por transferencia, ni con tarjeta, ni en efectivo. Lo que pedimos a cambio es en especie: una sala, una laptop, la cuenta de un catering que pagas directamente, una tarde del tiempo de tus ingenieros. Así las cuentas se mantienen simples y todo apoyo queda a la vista.'
    },
    ledger: {
      title: 'Lo que nos dieron y lo que gastamos',
      lead: 'Cada regalo y cada lira que gasta la asociación, tomados de la misma lista que llevamos para nosotros. Se actualiza a medida que la completamos.',
      stats: {
        given: 'donados, en especie y en dinero',
        spent: 'gastados por la asociación',
        items: 'cosas en el espacio hoy',
        people: 'personas y empresas que donaron'
      },
      needed: {
        title: 'Todavía nos falta',
        lead: 'Lo que le falta al espacio ahora mismo. Si puedes dar algo, escríbenos y te diremos dónde llevarlo.',
        offer: 'Lo puedo dar',
        subject: 'Puedo dar: {item}'
      },
      filters: { all: 'Todo', given: 'Recibido', spent: 'Gastado' },
      cols: { date: 'Fecha', item: 'Qué', category: 'Para', from: 'De', value: 'Valor' },
      us: 'La asociación',
      noValue: 'sin valorar',
      more: 'Ver los {count}',
      note: 'Los valores son estimaciones en liras turcas. Cada colaborador aparece con el nombre que pidió.',
      categories: {
        utilities: 'Servicios y local',
        furniture: 'Muebles',
        electronics: 'Electrónica y electrodomésticos',
        education: 'Libros y aprendizaje',
        food: 'Comida y bebida',
        support: 'Apoyo general',
        cleaning: 'Limpieza y suministros',
        media: 'Equipo audiovisual',
        programs: 'Competencias y programas',
        games: 'Juegos',
        other: 'Otros'
      }
    },
    impact: {
      title: 'Lo que ya existe',
      lead: 'Contado a partir del archivo de eventos y de la organización pública en GitHub, no escrito a mano.',
      since: 'desde {date}',
      events: { label: 'eventos', body: 'Meetups, talleres, hackathons y AMAs realizados, cada uno en el archivo público.' },
      merges: { label: 'pull requests fusionados', body: 'Cambios hechos por personas, sin contar bots, aceptados en nuestro código abierto.' },
      repos: { label: 'repositorios públicos', body: 'Todo lo que construye la comunidad es público.' },
      projects: { label: 'herramientas', body: 'Herramientas destacadas de código abierto que la comunidad construye y mantiene.' },
      contributors: { label: 'contribuidores', body: 'Personas con al menos un commit en un repositorio público.' },
      volunteers: { label: 'personas voluntarias', body: 'Las personas que llevan el espacio hoy. Ninguna cobra.' },
      clubs: { label: 'clubes universitarios', body: 'En las universidades de Dicle y Şırnak, más una división de secundaria.' }
    },
    ask: {
      title: 'Lo que pedimos',
      lead: 'Cada una de estas cosas se convierte directamente en algo que la gente de aquí puede usar. Cuéntanos qué puedes ofrecer y te diremos dónde encaja.',
      items: {
        host: { title: 'Espacio', body: 'Una sala, un salón o un laboratorio por una tarde o un fin de semana. El espacio decide si un evento sucede o no.' },
        hardware: { title: 'Hardware', body: 'Laptops para quien no tiene, placas de desarrollo, impresoras, piezas. Prestado o regalado, sigue en uso.' },
        events: {
          title: 'Patrocina un evento',
          body: 'Comida, té, premios o el costo del lugar para un hackathon o un taller, pagados por ti directamente al proveedor.'
        },
        people: { title: 'Ponentes y mentores', body: 'Un ingeniero o una ingeniera que dé una charla, organice un taller o revise proyectos en un hackathon.' },
        partner: {
          title: 'Alianzas y aportes en especie',
          body: 'Programas institucionales, créditos de nube, licencias, o un acuerdo continuo con una universidad o una empresa.'
        }
      }
    },
    where: {
      title: 'A dónde va',
      body:
        'A eventos abiertos a cualquiera que entre por la puerta, y a hardware que termina en manos de personas que de otro modo no lo tendrían. No damos una cifra de lo que cuesta un evento: varía demasiado para dar un número honesto. Pregúntanos y te diremos qué necesita un evento concreto.'
    },
    thanks: {
      title: 'Cómo damos las gracias',
      body: 'Si quieres, tu nombre aparece en la página del evento que hiciste posible. Eso es lo que prometemos, y lo cumplimos.'
    },
    transparency: {
      title: 'Con quién tratas',
      body: '{identity} La dirección registrada y los datos están en <a>la página legal</a>.',
      open: 'Nuestro código, nuestro archivo de eventos y las personas que llevan el espacio son públicos.'
    },
    contact: {
      title: 'Empieza con un correo',
      body: 'Escribe lo que tienes en mente. Te responde una persona del equipo.',
      individuals: '¿Quieres apoyar a título personal? <a>Así puedes hacerlo</a>.'
    },
    supportLink: '¿Representas a una empresa o institución? <a>Lee nuestra página de filantropía</a>.'
  },
  shop: {
    meta: {
      title: 'Tienda',
      description: 'Stickers de Happy Hacking Space. Los pagos todavía no están abiertos: recógelos en un meetup en {city} o escríbenos.'
    },
    title: 'Tienda',
    lead: 'Stickers de {city}, para tu laptop. Llena el carrito ahora; los pagos se abren más adelante.',
    status: { closed: 'pagos: todavía no abiertos', open: 'pagos: abiertos' },
    products: {
      pixelated: 'Píxeles, como nos gustan.',
      believeIt: 'Para la noche antes de la demo.',
      frenz: 'Para la gente con la que hackeas.',
      fanta: 'Una lata conocida, con nuestros colores.',
      minecraft: 'Hecho de bloques, como las mejores construcciones.',
      pack: 'Los cinco stickers en un solo pack.'
    },
    meanwhile: {
      label: 'hasta que se abran los pagos',
      title: 'Consíguelos ya',
      meetup: { title: 'En un meetup', body: 'Hay stickers en la mesa en cada meetup. Pásate y llévate algunos.', link: 'Próximos eventos' },
      mail: { title: 'Por correo', body: 'Escribe a <mail>{email}</mail> con lo que quieres y dónde estás. Te diremos cómo conseguirlo.' }
    },
    legal: {
      label: 'antes de abrir el pago',
      title: 'Primero, los papeles',
      body:
        'Antes de que nadie pueda pagar, publicaremos aquí el contrato de venta a distancia, el formulario de información previa y la política de devoluciones que exige la ley. Hasta entonces no se cobra nada.',
      seller: 'Vendedor',
      registry: 'Registro',
      address: 'Dirección',
      email: 'Correo'
    }
  }
}

export default dict
