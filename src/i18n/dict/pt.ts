import type { PartialDict } from '../server'

const dict: PartialDict = {
  client: {
    nav: {
      events: 'Eventos',
      hackathons: 'Hackathons',
      workshops: 'Oficinas',
      amas: 'AMAs',
      live: 'Ao vivo',
      visit: 'Visite',
      projects: 'Projetos',
      blog: 'Blog',
      philosophy: 'Filosofia',
      culture: 'Cultura',
      stickers: 'Adesivos',
      team: 'Pessoas',
      rules: 'Regras',
      conduct: 'Código de conduta',
      support: 'Apoie',
      contact: 'Contato',
      about: 'Sobre',
      aboutLegal: 'Sobre e informações legais',
      brand: 'Marca',
      security: 'Segurança',
      join: 'Participe',
      home: 'Página inicial do Happy Hacking Space',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
      openTerminal: '$ abrir o terminal',
      language: 'Idioma',
      groups: { happen: 'agenda', make: 'criar', belong: 'comunidade', org: 'org' }
    },
    terminal: {
      label: 'Terminal',
      close: 'esc para fechar',
      welcome: 'Happy Hacking Space, {city}. Digite `help`.',
      help: {
        next: 'o que rola esta semana',
        tools: 'as ferramentas que criamos, com `man <tool>` para uma',
        rules: 'as três regras, ou abra o pôster n',
        log: 'o que o pessoal está fazendo no GitHub, ao vivo',
        ls: 'todas as páginas; `open <page>` para ir',
        grep: 'busca em eventos, posts, projetos e pessoas',
        issues: 'trabalho aberto que qualquer um pode pegar',
        join: 'entre',
        stats: 'números, ao vivo',
        fortune: 'uma frase de quem veio antes',
        glider: 'o emblema hacker',
        jazari: 'quem programou máquinas aqui primeiro',
        ctf: 'há três flags escondidas neste site',
        mcp: 'conecte seu agente de IA a este site',
        finger: 'acende as folhas de uma pessoa no carvalho',
        fox: 'encontre a raposa no portão'
      },
      log: { empty: 'Nenhuma atividade carregou ainda. Tente de novo daqui a pouco.' },
      man: {
        missing: 'Nenhuma entrada de manual para {name}. Tente `tools`.',
        ask: 'Qual página do manual você quer? Tente `man vt`.',
        name: 'NOME',
        about: 'SOBRE',
        install: 'INSTALAR',
        source: 'CÓDIGO',
        meaning: ', "{meaning}" em curdo'
      },
      join: { opening: 'Abrindo {url}' },
      open: { missing: 'Página não encontrada: {page}. Tente {pages}.', none: '(nenhuma)' },
      date: {
        base60: '{h};{m};{s} em base 60, como se escrevia na Babilônia. Veja em argila:'
      },
      grep: {
        usage: 'Uso: grep <words>, por exemplo `grep git workshop`.',
        none: 'Nada corresponde a "{query}".',
        down: 'A busca está indisponível agora.'
      },
      issues: {
        total: '{total} issues abertas que ninguém pegou. As mais novas e boas para iniciantes primeiro:',
        howTo: 'Comente que você está nela e depois abra um pull request. Essa é a regra #2.',
        down: 'O GitHub não está respondendo agora.'
      },
      mcp: { intro: 'Conecte seu agente a este site:', then: 'Depois pergunte o que rola esta semana.' },
      ctf: {
        intro: 'Há três flags escondidas neste site. Formato: HHS{...}. Encontradas {found} de {total}.',
        hints: {
          '1': 'Desenvolvedores deixam suas ferramentas abertas. Você também deveria.',
          '2': 'Os robôs ouvem aonde não ir. Leia o que dizem a eles.',
          '3': 'Pergunte ao espaço se ele está aberto e depois olhe além do body.'
        },
        submit: 'Envie uma com `submit HHS{...}`. Achou as três? Mostre isso num meetup.'
      },
      submit: {
        usage: 'Uso: submit HHS{...}',
        https: 'As flags só podem ser verificadas via HTTPS.',
        wrong: 'Isso não é uma flag. Continue hackeando.',
        all: 'Correto. São todas as {total}. Venha mostrar pra gente num meetup: você ganhou um adesivo.',
        some: 'Correto. {found} de {total} encontradas.'
      },
      finger: { usage: 'uso: finger <github login>', lighting: 'Acendendo as folhas de {login} no carvalho.' },
      whoami: 'visitante. Rode `join` para mudar isso.',
      stats: {
        events: '{n} eventos desde 2022',
        merges: '{n} pull requests mesclados por pessoas',
        tools: '{n} ferramentas open source',
        stars: '{n} estrelas nos nossos repositórios, ao vivo'
      },
      fortunes: {
        torvalds: { quote: 'Falar é fácil. Me mostre o código.', by: 'Linus Torvalds, 2000' },
        raymond: { quote: 'Lance cedo. Lance com frequência.', by: 'Eric S. Raymond, A Catedral e o Bazar' },
        linusLaw: { quote: 'Com olhos suficientes, todos os bugs são superficiais.', by: 'Lei de Linus, como batizada por Eric S. Raymond' },
        kay: { quote: 'A melhor forma de prever o futuro é inventá-lo.', by: 'Alan Kay' },
        dijkstra: { quote: 'A simplicidade é pré-requisito para a confiabilidade.', by: 'Edsger W. Dijkstra' },
        knuth: { quote: 'A otimização prematura é a raiz de todo mal.', by: 'Donald Knuth' },
        babylon: { quote: 'Este é o procedimento.', by: 'como as tábuas de argila babilônicas terminam seus algoritmos, ~1800 a.C.' },
        mentor: { quote: 'Meu crime é a curiosidade.', by: 'The Mentor, Phrack #7, 1986' },
        blinkenlights: { quote: 'Zo relaxen und watschen der blinkenlichten.', by: 'aviso de sala de computadores, início dos anos 1960' },
        stallman: { quote: 'Que você tenha um happy hacking.', by: 'Richard Stallman, sobre a despedida que ele criou' }
      },
      glider: {
        about: 'O planador do Jogo da Vida de Conway, proposto como emblema hacker em 2003.',
        moves: 'Ele anda uma célula na diagonal a cada quatro gerações. Desenhe na grade da página inicial para fazer o seu.',
        link: '/culture#emblem: a história, e um tabuleiro para brincar'
      },
      jazari: {
        line1: 'Ismail al-Jazari serviu a corte artúquida de Diyar Bakr. Seu Livro do Conhecimento',
        line2: 'dos Engenhosos Dispositivos Mecânicos foi concluído em Amid em 1206.',
        line3: 'Ele explica como construir 50 máquinas. Uma, um autômato musical, tocava o ritmo',
        line4: 'que você definisse com pinos num tambor: talvez uma das primeiras máquinas programáveis.',
        line5: 'Open source, 820 anos atrás, nesta cidade.'
      },
      door: {
        unknown: 'Nenhum sinal da fechadura agora.',
        stale: 'A fechadura informou {state} por último. Nada mais recente.',
        staleOn: 'A fechadura informou {state} por último em {date}. Nada mais recente.',
        open: 'A porta está destrancada: tem alguém no espaço. Dá uma passada.',
        closed: 'A porta está trancada. Não tem ninguém agora.'
      },
      fox: 'A raposa mora no portão da cidade velha, no pé de cada página.',
      sudo: 'A regra #2 diz: faça. Mas não desse jeito.',
      notFound: '{cmd}: comando não encontrado. Digite `help`.'
    },
    oak: {
      flatAria: 'Um carvalho que cresceu a partir de {weeks} semanas de HHS: um galho por projeto, uma folha por pull request mesclado.',
      now: 'agora',
      replay: 'repetir as semanas',
      arrowKeys: 'as setas funcionam',
      weekAria: 'O carvalho como era na semana de {week}',
      nowAria: 'Agora',
      noEvent: 'Nenhum evento naquela semana.',
      merged: '{n} mesclados.',
      findLeaves: 'encontre suas folhas',
      placeholder: 'seu usuário do GitHub',
      count: {
        leaves: { one: '1 folha', other: '{n} folhas' },
        people: { one: '1 pessoa', other: '{n} pessoas' },
        pullRequests: { one: '1 pull request', other: '{n} pull requests' },
        projects: { one: '1 projeto', other: '{n} projetos' }
      },
      repoLeaves: '<repo/>: {leaves} de {people} desde {since}. O galho dele está aceso.',
      repoEmpty: 'Nada foi mesclado em {repo} ainda.',
      mine: '<login/> fez crescer {leaves} em {repos} desde {since}. Elas estão acesas.',
      moreRepos: '{repos} e mais {n}',
      mineEmpty: 'Ainda não há folhas de {login}. A sua brota na semana em que seu primeiro pull request for mesclado. <a>Pegue algo para fazer</a>',
      sprouted: 'acabou de brotar: {who} {what} {repo}',
      hover: {
        weekOf: 'Semana de {week}',
        merge: '{who} mesclou um pull request em {repo}.',
        mergeFoot: 'uma folha, um merge. clique para abrir o projeto',
        repo: '{pullRequests} mesclados por {people} desde {since}.',
        repoFoot: 'um galho por projeto. clique para abrir',
        year: '{projects} tiveram o primeiro merge este ano. Cada um é um galho deste ramo.',
        yearFoot: 'um ramo por ano',
        series: '{count} meetups desde {since}. A raiz cresce um pouco depois de cada um.',
        seriesFoot: 'uma raiz por série de meetups. clique para ver os eventos',
        acorn: 'uma bolota: {kind}. clique para abrir',
        acornKinds: { workshop: 'uma oficina', hackathon: 'um hackathon', event: 'uma palestra ou evento avulso' },
        wood: 'Esta madeira cresceu na semana de {week}',
        woodEmpty: 'O tronco engrossa toda semana, com eventos ou não.',
        woodFoot: '{n} semanas desde o primeiro evento'
      }
    },
    fox: {
      says: {
        open: 'A porta está aberta. Tem alguém no espaço agora mesmo.',
        locked: 'A porta está trancada, então estou tirando uma soneca. Venha ao próximo meetup.',
        unknown: 'A fechadura não deu sinal ultimamente, então não sei se tem alguém lá.',
        next: 'Próximo: {title}, {when}.',
        merged: '{who} mesclou em {repo}.',
        mergedDetail: '{who} mesclou em {repo}: {detail}.',
        activity: '{who} {what} {repo}.',
        activityDetail: '{who} {what} {repo}: {detail}.',
        moon: 'Hoje à noite sobre as muralhas: {moon}, {lit}% iluminada.'
      },
      scene: {
        aria: '{city} à noite: as muralhas de basalto e o portão, a Ponte dos Dez Olhos sobre o Tigre e a lua de hoje, {moon}.',
        ariaOpen: '{city} à noite: as muralhas de basalto e o portão, a Ponte dos Dez Olhos sobre o Tigre e a lua de hoje, {moon}. O portão está aceso porque a porta do espaço está aberta.',
        wake: 'Acorde a raposa',
        ask: 'Pergunte à raposa o que está rolando',
        caption: '{city} hoje à noite, {moon}'
      },
      moon: {
        newMoon: 'lua nova',
        waxingCrescent: 'lua crescente',
        firstQuarter: 'quarto crescente',
        waxingGibbous: 'crescente gibosa',
        fullMoon: 'lua cheia',
        waningGibbous: 'minguante gibosa',
        lastQuarter: 'quarto minguante',
        waningCrescent: 'lua minguante'
      },
      rules: {
        excellent: 'Uma raposa vai até alguém novo sentado sozinho e se senta ao lado.',
        doOcracy: 'Falta um tijolo num muro. Uma raposa chega e o coloca de volta sem pedir a ninguém.',
        owing: 'Uma raposa manda uma nave do Jogo da Vida por um tabuleiro até uma raposa mais nova, que se ilumina quando ela chega.'
      }
    },
    live: {
      line: '<who/> <what/> <repo/>',
      activity: {
        pushed: 'fez push em',
        mergedPr: 'mesclou um pull request em',
        openedPr: 'abriu um pull request em',
        reviewedPr: 'revisou um pull request em',
        openedIssue: 'abriu uma issue em',
        closedIssue: 'fechou uma issue em',
        commented: 'comentou em',
        starred: 'deu estrela em',
        forked: 'fez fork de',
        released: 'lançou',
        created: 'criou'
      },
      ago: { s: 'há {n} s', m: 'há {n} min', h: 'há {n} h', d: 'há {n} d' },
      span: { s: '{n} s', m: '{n} min', h: '{n} h', d: '{n} d' },
      countdownDays: '{n} d',
      countdown: 'T-{time}',
      spanDays: '{d}d {h}h {m}m',
      spanHours: '{h}h {m}m {s}s',
      door: {
        states: { open: 'aberta', closed: 'fechada' },
        openText: 'Tem alguém no espaço agora mesmo.',
        closedText: 'Não tem ninguém no espaço agora.',
        unknownText: 'O sensor da porta não está respondendo.',
        staleText: 'O sensor da porta não deu sinal recentemente.',
        noSignal: 'porta: sem sinal',
        lastSeen: 'porta: vista {state} por último',
        lastSeenOn: 'porta: vista {state} por último em {day}',
        state: 'porta {state}',
        stateFor: 'porta {state}, {span}'
      },
      cityTime: '{city} {time}',
      happeningNow: 'acontecendo agora',
      happeningNowTitle: 'acontecendo agora: {title}',
      nextIn: '{title} em <time/>',
      feedNote: 'ao vivo do github, atualiza a cada 30 s',
      board: {
        cityTime: 'hora em {city}',
        door: 'porta',
        doorLastSeen: 'porta, vista {state} por último {day}',
        noSignal: 'sem sinal',
        nextEvent: 'próximo evento',
        stars: 'estrelas, todos os repos'
      },
      stream: {
        streaming: 'transmitindo agora',
        checking: 'verificando a transmissão…',
        offAir: 'fora do ar',
        onAir: 'no ar',
        onAirTitle: 'no ar: {title}',
        watching: '{n} assistindo',
        started: 'começou {ago}'
      }
    },
    home: {
      copy: { copy: 'Copiar comando', copied: 'Copiado', copiedStatus: 'Copiado para a área de transferência' },
      board: { day: 'dia', time: 'hora', event: 'evento', where: 'onde', status: 'status' },
      tool: { kurdishFor: '“{meaning}” em curdo' },
      drum: {
        voices: { lowDrum: 'tambor grave', highDrum: 'tambor agudo', harp: 'harpa', flute: 'flauta' },
        aria: 'Um tambor de pinos giratório que levanta quatro alavancas',
        pegs: 'Pinos: quatro vozes por dezesseis passos',
        peg: '{voice}, passo {step}',
        play: 'Gire o tambor',
        stop: 'Pare o tambor',
        clear: 'Tire todos os pinos',
        soundNote: 'o som só toca depois que você clicar'
      }
    },
    life: {
      sandbox: {
        patterns: {
          glider: 'planador',
          gun: 'canhão de planadores',
          rPentomino: 'r-pentominó',
          acorn: 'bolota'
        },
        notes: {
          glider: 'O emblema hacker. Cinco células que andam para sempre.',
          gun: 'O canhão de Gosper, 1970: o primeiro padrão encontrado que cresce para sempre. Dispara um planador a cada 30 gerações.',
          rPentomino: 'Cinco células que continuam caóticas por 1.103 gerações.',
          acorn: 'Sete células que levam 5.206 gerações para se estabilizar.'
        },
        status: 'ger {gen} / {alive} vivas',
        board: 'Tabuleiro do Jogo da Vida, {alive} células vivas. Clique nas células para alterná-las.',
        run: 'Rodar',
        pause: 'Pausar',
        step: 'Passo',
        clear: 'Limpar',
        draw: 'Clique ou arraste no tabuleiro para desenhar.'
      },
      decay: {
        generation: 'geração {n}',
        alive: '{n} células vivas',
        reseed: 'semeie de novo'
      },
      clock: {
        label: '{h} horas, {m} minutos, {s} segundos em base 60',
        caption:
          'A hora em {city} agora, horas, minutos e segundos, escrita do jeito que um escriba babilônico escrevia números. Um zero é um espaço vazio: o sinal deles para marcá-lo veio depois.'
      }
    },
    events: {
      search: {
        label: 'Busque em todos os eventos',
        noHits: 'Nenhum evento menciona “{q}”.'
      },
      archive: {
        cell: '{titles}, semana {week} de {year}',
        empty: 'Aponte para uma célula acesa.',
        months: { jan: 'jan', feb: 'fev', mar: 'mar', apr: 'abr', may: 'mai', jun: 'jun', jul: 'jul', aug: 'ago', sep: 'set', oct: 'out', nov: 'nov', dec: 'dez' }
      }
    },
    misc: {
      newsletter: {
        name: 'Nome',
        namePlaceholder: 'Seu nome',
        email: 'E-mail',
        submit: 'Inscrever-se',
        sending: 'Inscrevendo',
        done: 'Você está na lista. Até a próxima, na sua caixa de entrada.',
        failed: 'A inscrição falhou. Tente de novo mais tarde.',
        unavailable: 'A newsletter ainda não está configurada.',
        rateLimited: 'Tentativas demais. Espere alguns minutos.',
        badEmail: 'Esse endereço de e-mail não parece certo.',
        noName: 'Escreva seu nome, por favor.'
      },
      video: {
        play: 'Reproduzir {title}'
      }
    }
  },
  common: {
    skip: 'Pular para o conteúdo',
    siteDescription: 'Um hackerspace sem fins lucrativos em {city}. Ferramentas de segurança open source, eventos, hackathons e oficinas, abertos a qualquer pessoa que queira aprender.',
    footer: {
      identity: '{publicName} é o nome público de {legalName}, uma associação sem fins lucrativos registrada na Türkiye ({registry}).',
      sitemap: 'Mapa do site',
      emblem: 'O emblema hacker',
      signoff: 'Happy hacking.'
    },
    notFound: {
      title: 'Esta página morreu.',
      body: 'No Jogo da Vida, a maioria dos padrões termina assim. O que vivia aqui foi movido ou nunca existiu. Tente o terminal, ou volte para onde as coisas estão vivas.',
      home: 'Ir para o início',
      terminal: 'Abrir o terminal',
      error: 'cd: arquivo ou diretório inexistente'
    }
  },
  home: {
    status: { today: 'hoje', tomorrow: 'amanhã', inDays: 'em {n} dias' },
    hero: {
      lede: 'Somos hackers da Mesopotâmia e arredores que hackeiam juntos. Código aberto, portas abertas, toda semana em {city}.',
      join: 'Participe',
      oak: 'Este carvalho são {weeks} semanas de HHS, crescido a partir do nosso registro. Cada um dos {merges} pull requests mesclados é um tufo de folhas em forma de <pattern/>, no galho do seu projeto. Cada ano é um ramo, cada série de meetups uma raiz, e cada oficina, hackathon e palestra uma bolota no chão. Passe o mouse sobre qualquer coisa para ver o que é. Novos merges brotam enquanto você olha.'
    },
    departures: {
      title: 'Toda semana sai alguma coisa.',
      lede: 'Meetups em cafés de {city}, palestras online, oficinas que qualquer um pode dar. Escolha uma e apareça. Ninguém confere o que você sabe.',
      all: 'Todos os {count} eventos desde {year}'
    },
    jazari: {
      kicker: 'Amid, 1206',
      title: 'Alguém nesta cidade programou uma máquina há 820 anos.',
      p1: 'Ismail al-Jazari serviu a corte artúquida de Diyar Bakr. Em 1206, em Amid, ele concluiu o <em>Livro do Conhecimento dos Engenhosos Dispositivos Mecânicos</em>: cinquenta máquinas, cada uma com instruções para construí-la.',
      p2: 'Uma delas era uma banda de músicos autômatos. Pinos num tambor giratório levantavam alavancas que os faziam tocar, então mudar os pinos mudava a música. É talvez uma das primeiras máquinas programáveis, e ele escreveu como ela funcionava para qualquer um construir.',
      try: 'Mude os pinos e gire o tambor.'
    },
    tools: {
      title: 'Criamos, em aberto, as ferramentas com que queríamos aprender.',
      stars: '<count/> estrelas nos nossos repositórios, contadas ao vivo.',
      patternHint: 'Cada padrão nasce do nome da ferramenta. Passe o mouse para rodá-lo.',
      agentTitle: 'Seu agente também pode usá-las.',
      agentBody: 'Toda ferramenta vem como skill para Claude Code, Codex e Gemini CLI. As máquinas também ganham <llms/>, <ics/> e <spaceapi/>.',
      mcpHint: 'A segunda linha conecta seu agente a este site: pergunte o que rola esta semana, ou se o espaço está aberto.',
      skills: 'Como as skills funcionam'
    },
    rules: {
      title: 'Três regras. O resto depende de quem aparecer.'
    },
    photos: {
      hint: 'Passe o mouse sobre uma foto para vê-la como era.',
      group: 'A comunidade numa foto de grupo depois de um evento',
      laptop: 'Dois hackers trabalhando num notebook coberto de adesivos',
      talk: 'Uma pessoa apontando para um slide durante uma palestra',
      table: 'Hackers reunidos em volta de notebooks numa mesa comprida',
      trophy: 'Uma participante sorridente segurando um troféu',
      stage: 'Estudantes apresentando seu projeto no palco'
    },
    kinds: {
      title: 'Além dos meetups semanais.',
      hackathons: { label: 'hackathons', body: 'Um fim de semana e um problema desta cidade.' },
      workshops: { label: 'oficinas', body: 'IA, Git, impressão 3D, eletrônica, dadas por membros.' },
      amas: { label: 'AMAs', body: 'Pessoas a quem queríamos perguntar, respondendo ao vivo.' },
      posts: { label: 'posts', body: 'O que os membros criaram e aprenderam, por escrito.' }
    },
    cta: {
      title: 'Apareça uma vez.',
      body: 'Esse é o processo seletivo inteiro. Entre na comunidade no WhatsApp para saber do próximo meetup e venha dar um oi. Iniciantes são o objetivo.',
      join: 'Entre na comunidade',
      github: 'Comece no GitHub'
    },
    activity: {
      label: '{total} pull requests mesclados por pessoas nas últimas {weeks} semanas',
      day: '{date}: {count} mesclados',
      caption: '{total} pull requests mesclados por pessoas em {weeks} semanas. Um quadrado, um dia.'
    },
    patterns: {
      merge: { name: 'planador', meaning: 'um pull request mesclado. O emblema hacker: pequeno, e não para de se mover.' },
      meetup: { name: 'pisca-pisca', meaning: 'um meetup semanal. Período dois: sempre volta, sempre no mesmo lugar.' },
      workshop: { name: 'nave espacial', meaning: 'uma oficina. Leva algo para o outro lado do universo.' },
      hackathon: { name: 'R-pentominó', meaning: 'um hackathon. Cinco células que continuam caóticas por 1.103 gerações.' },
      event: { name: 'pi-heptominó', meaning: 'uma palestra, AMA ou evento avulso. Cresce até virar algo maior do que começou.' }
    }
  },
  culture: {
    metaTitle: 'Cultura',
    metaDescription: 'O emblema hacker, a ética hacker e a longa linhagem de criadores da Mesopotâmia à qual o Happy Hacking Space pertence.',
    title: 'Cultura hacker',
    lead: 'Os hackerspaces não começaram com a gente, e o hacking não começou com os computadores. Esta é a linhagem em que estamos, e os símbolos que carregamos.',
    chapters: 'Capítulos',
    chapter: 'Capítulo {n}',
    gliderLabel: 'O emblema hacker, um planador',
    lineage: {
      procedure: 'Escribas babilônicos escrevem procedimentos passo a passo em argila e os terminam com "Este é o procedimento."',
      jazari: 'Em Amid, al-Jazari conclui um livro de cinquenta máquinas e de como construí-las.',
      hack: 'A palavra "hacking" aparece nas atas do Tech Model Railroad Club do MIT. Significa fuçar.',
      life: 'O Jogo da Vida de Conway é publicado. Cinco de suas células viram um planador.',
      ethic: 'Steven Levy registra por escrito a ética hacker. O Chaos Computer Club acrescenta duas linhas sobre dados.',
      emblem: 'Eric S. Raymond propõe o planador como emblema hacker.',
      spaces: 'Os padrões de design de hackerspaces são apresentados no 24º Chaos Communication Congress.'
    },
    emblem: {
      kicker: 'o emblema hacker',
      title: 'Cinco células que andam para sempre.',
      p1: 'Em 1970, a coluna de Martin Gardner na <em>Scientific American</em> apresentou o Jogo da Vida de John Conway: uma grade em que cada célula vive ou morre contando suas vizinhas. Duas regras, nenhum jogador, comportamento sem fim.',
      p2: 'Uma forma, o planador, anda uma célula na diagonal a cada quatro gerações, para sempre. Em 2003, Eric S. Raymond o propôs como emblema hacker: o Jogo da Vida nasceu mais ou menos na mesma época que a Internet e o Unix, e o planador é o que os hackers acham bonito nos três. Regras simples, resultados surpreendentes.',
      p3: 'Ele não é de ninguém. Qualquer pessoa que compartilhe a cultura pode usá-lo, com uma condição que Raymond deixou clara: ele marca quem constrói, não quem invade. Você vai encontrá-lo no nosso rodapé e rodando atrás da nossa página inicial.',
      p4: 'Rode o tabuleiro. Depois carregue o canhão de planadores e veja o emblema nascer.'
    },
    jazari: {
      kicker: 'amid, 1206',
      title: 'A primeira máquina programável desta cidade.',
      p1: 'Ismail al-Jazari serviu a corte artúquida de Diyar Bakr por cerca de vinte e cinco anos. Seu <em>Livro do Conhecimento dos Engenhosos Dispositivos Mecânicos</em> foi concluído em Amid em 1206. Ele descreve cinquenta máquinas, de relógios d’água a autômatos, cada uma com instruções para que outra pessoa pudesse construí-la.',
      p2: 'Uma das máquinas era um barco de músicos autômatos. Pinos num tambor giratório levantavam alavancas que os faziam tocar, então mudar os pinos mudava o ritmo. É talvez uma das primeiras máquinas programáveis. Publicar como ela funcionava é a parte em que mais nos reconhecemos.'
    },
    procedure: {
      kicker: '~1800 a.C.',
      title: '“Este é o procedimento.”',
      p1: 'Rio abaixo, no Tigre e no Eufrates, escribas babilônicos resolviam problemas em tábuas de argila, passo a passo, em base 60. Muitas terminam com a mesma linha: “Este é o procedimento.” Em 1972, Donald Knuth as leu como algoritmos, métodos gerais escritos para qualquer um seguir.',
      p2: 'A base 60 ainda está no seu pulso: sessenta segundos, sessenta minutos. A Mesopotâmia escreve procedimentos faz tempo.'
    },
    hack: {
      kicker: '1955',
      title: 'Hackear significava fuçar. Ainda significa.',
      p1: 'A palavra aparece pela primeira vez nas atas do Tech Model Railroad Club do MIT em 5 de abril de 1955: quem estivesse “trabalhando ou hackeando no sistema elétrico” devia desligar a energia antes. Um hack era um trabalho esperto e divertido.',
      p2: 'Esse é o sentido do nosso nome. Quando dizemos happy hacking, queremos dizer desmontar algo para ver como funciona e montar de volta melhor. Richard Stallman diz que criou “happy hacking” como despedida: que você tenha um happy hacking.'
    },
    ethic: {
      kicker: '1984',
      title: 'A ética hacker.',
      p1: 'Steven Levy registrou o que os primeiros hackers acreditavam: o acesso a tudo que te ensine como o mundo funciona deve ser ilimitado, a informação deve ser livre, as pessoas devem ser julgadas pelo seu hacking e nada mais, e computadores podem criar arte e mudar vidas. O Chaos Computer Club acrescentou duas linhas: não suje os dados dos outros, e torne públicos os dados públicos enquanto protege os privados.',
      p2: 'Nossas <a>três regras</a> se apoiam nisso, e a ética completa está listada lá.'
    },
    spaces: {
      kicker: '2007',
      title: 'Hackerspaces, como padrão.',
      p1: 'No 24º Chaos Communication Congress, em Berlim, Jens Ohlig e Lars Weiler apresentaram os padrões de design de hackerspaces: como manter um espaço sustentável, independente, regular e criativamente caótico. Depois disso, espaços abriram pelo mundo todo.',
      p2: '“Sejam excelentes uns com os outros” e a do-ocracia vêm dessa mesma tradição, por meio de espaços como o Noisebridge. O HHS é o de {city}, e o <a>meetup semanal regular</a> é o padrão que mantemos.'
    }
  },
  rules: {
    items: {
      '1': {
        title: 'Sejam excelentes uns com os outros',
        body: 'Todo o resto se apoia nisso. Discorde do código, nunca das pessoas. Ajude quem chega do jeito que alguém um dia te ajudou.'
      },
      '2': {
        title: 'Do-ocracia',
        body: 'Se você quer que algo seja feito, faça. Ninguém precisa de permissão para consertar o que está quebrado, começar o projeto ou organizar o evento. Mas lembre da regra #1 enquanto faz.'
      },
      '3': {
        title: 'Saber é dever',
        body: 'O que você sabe não é para guardar. Dê a oficina, escreva o README, responda a pergunta que um dia você teve.'
      }
    },
    index: {
      metaTitle: 'Regras',
      metaDescription: 'As três regras do Happy Hacking Space, e a ética hacker de onde elas vêm.',
      title: 'Três regras',
      lead: 'O regulamento é curto de propósito. Lembre destas e você sabe como as coisas funcionam aqui.',
      ruleLabel: 'Regra {n}: ',
      poster: 'abra o pôster e imprima',
      originTitle: 'De onde vêm as regras',
      origin:
        '“Sejam excelentes uns com os outros” e a do-ocracia são o jeito como hackerspaces como o Noisebridge funcionam há anos. Por baixo delas está a ética hacker, mais antiga: Steven Levy a registrou em 1984, e o Chaos Computer Club acrescentou duas linhas sobre dados que importam ainda mais para um espaço que cria ferramentas de segurança.',
      originLink: 'a história por trás'
    },
    ethic: {
      access: 'O acesso a computadores, e a qualquer coisa que possa te ensinar como o mundo funciona, deve ser ilimitado e total.',
      information: 'Toda informação deve ser livre.',
      authority: 'Desconfie da autoridade. Promova a descentralização.',
      judged: 'Hackers devem ser julgados pelo seu hacking, não por diplomas, idade, raça ou posição.',
      art: 'Você pode criar arte e beleza num computador.',
      better: 'Computadores podem mudar sua vida para melhor.',
      litter: 'Não suje os dados dos outros.',
      publicData: 'Torne públicos os dados públicos, proteja os dados privados.'
    },
    poster: {
      metaTitle: 'Regra #{n}: {title}',
      kicker: 'Happy Hacking Space, regra',
      tagline: 'Um espaço comunitário para<br/>hackers, artesãos, exploradores',
      print: 'Imprimir este pôster'
    }
  },
  events: {
    index: {
      metaDescription: 'Meetups, oficinas e palestras do Happy Hacking Space em {city} e online.',
      title: 'Eventos',
      lead: '{count} eventos desde {since}. Todos gratuitos, todos abertos. Os horários são de {city}, UTC+3.',
      subscribe: '+ assine no seu calendário',
      departing: 'Próximas partidas',
      status: { today: 'hoje', tomorrow: 'amanhã', inDays: 'em {n} dias' },
      archiveTitle: 'Todos os eventos que já fizemos',
      archiveLead: 'Uma linha por ano, uma célula por semana. Células mais brilhantes tiveram mais de um evento.',
      years: 'Anos',
      year: {
        summary: '{events}, {oneOffs}',
        summaryWithSeries: '{events}, {oneOffs}, {series}',
        eventsOne: '{n} evento',
        eventsOther: '{n} eventos',
        oneOffs: '{n} avulsos',
        series: '{n} séries em andamento'
      }
    },
    detail: {
      departed: 'partiu {day}',
      canceled: 'cancelado {day}',
      departing: 'parte {day}',
      seriesNumber: 'Número {n} deste evento no arquivo',
      time: '{year}, das {start} às {end}, horário de {city}',
      canceledNote: 'Este evento foi cancelado.',
      where: 'onde',
      directions: 'como chegar',
      repeats: 'repete',
      hostedBy: 'organizado por',
      attend: 'Entre na comunidade para participar',
      addToCalendar: 'Adicionar ao calendário',
      next: 'Veja o que parte em seguida'
    },
    collection: {
      comingUp: 'Em breve',
      past: 'Anteriores'
    },
    hackathons: {
      metaDescription: 'Hackathons e code jams organizados pelo Happy Hacking Space em {city}.',
      title: 'Hackathons',
      lead: 'Um fim de semana, um problema desta cidade e uma sala de gente que decide construir a resposta. Patrimônio cultural, transporte, code jams.',
      guide: 'nosso guia para ganhar um',
      empty: 'Nenhum hackathon marcado agora. Quer organizar um? Essa é a regra #2.'
    },
    workshops: {
      metaDescription: 'Oficinas práticas no Happy Hacking Space: IA, Git, impressão 3D, eletrônica e mais.',
      title: 'Oficinas',
      lead: 'IA para crianças e para mulheres, Git como um pirata, impressão 3D, pixel art, laboratórios de eletrônica. Toda oficina é dada por um membro que aprendeu aquilo antes. Saber é dever.',
      empty: 'Nenhuma oficina marcada agora. Sabe algo que vale a pena ensinar? Organize uma.'
    },
    amas: {
      metaTitle: 'AMAs',
      metaDescription: 'Sessões de pergunte-o-que-quiser com pessoas com quem a comunidade queria conversar.',
      title: 'Pergunte o que quiser',
      lead: 'Chamamos alguém com quem sempre quisemos conversar, e a comunidade toda vem fazer perguntas ao vivo.',
      empty: 'Nenhum AMA marcado agora. Quem devemos chamar? Conte pra gente na comunidade.'
    }
  },
  visit: {
    metaTitle: 'Visite',
    metaDescription: 'Sua primeira visita ao Happy Hacking Space em {city}: quando, onde e o que levar.',
    title: 'Sua primeira visita',
    lead: 'Não tem inscrição nem taxa. Escolha um evento, apareça e diga que é sua primeira vez. Alguém vai te mostrar tudo.',
    when: 'quando',
    directionsTo: 'Como chegar a {place}',
    fallback: 'HHS Weekly, toda terça às 19:00.',
    where: 'onde',
    directions: 'Como chegar',
    elsewhere: 'Alguns eventos acontecem em cafés ou online. A página de cada evento diz onde.',
    bring: {
      label: 'leve',
      curiosity: 'Curiosidade.',
      laptop: 'Um notebook, se tiver. Se não tiver, venha mesmo assim.',
      question: 'Uma dúvida em que você empacou.'
    },
    steps: {
      join: { title: 'Entre na comunidade', body: 'A comunidade no WhatsApp é onde todo evento é anunciado.' },
      pick: { title: 'Escolha um evento', body: 'O HHS Weekly às terças é o jeito mais fácil de começar.' },
      show: { title: 'Apareça', body: 'Diga que é sua primeira vez. Leia as três regras no caminho.' },
      act: { title: 'Faça algo', body: 'Corrija um bug, faça uma pergunta, ensine o que você sabe. Ser membro é isso.' }
    },
    contact: {
      title: 'Fale com a gente antes',
      body: 'Dúvidas antes de vir, uma palestra que você quer dar ou um grupo escolar para trazer: escreva para <a>{email}</a>.'
    }
  },
  blog: {
    index: {
      metaDescription: 'Textos da comunidade Happy Hacking Space.',
      title: 'Blog',
      lead: 'Os membros escrevem sobre o que criaram e aprenderam. Saber é dever.',
      newsletterTitle: 'A newsletter',
      newsletterLead: 'Posts novos, próximos eventos e o que foi lançado, mais ou menos uma vez por mês.',
      rss: 'Ou acompanhe por <a>RSS</a>.'
    },
    philosophy: {
      metaTitle: 'Filosofia',
      metaDescription: 'Damos o nosso melhor quando estamos hackeando, criando, explorando.',
      title: 'Hackeie. Crie. Explore.',
      quote: 'Hackear é explorar os limites do possível com espírito brincalhão. Atividades que mostram inteligência brincalhona têm valor de hack.',
      origin: 'de onde isso vem'
    }
  },
  media: {
    live: {
      metaTitle: 'Ao vivo',
      metaDescription: 'A transmissão ao vivo e as gravações do Happy Hacking Space.',
      title: 'Agora mesmo',
      lead: 'Tudo nesta página se atualiza sozinho: a porta, o relógio, o próximo evento e cada push, revisão e merge assim que chega.',
      onAir: 'No ar',
      stream: {
        title: 'Transmissão ao vivo do Happy Hacking Space',
        label: 'Carregar a transmissão',
        note: 'carrega o player do Kick, que define seus próprios cookies'
      },
      statusNote: 'O status acima é verificado no Kick a cada 30 segundos. Fora do ar, a contagem regressiva diz quando começa o próximo evento.',
      onGithub: 'No GitHub',
      recordings: 'Gravações',
      recordingsLead: 'Os vídeos mais recentes do canal da comunidade, direto do feed.',
      subscribe: 'Inscreva-se no YouTube',
      viewsOne: '{n} visualização',
      viewsOther: '{n} visualizações',
      short: 'short',
      from: 'De {title}'
    },
    stickers: {
      title: 'Adesivos',
      metaDescription: 'Adesivos do Happy Hacking Space.',
      lead: 'Todo notebook num meetup é coberto deles. Venha a um e pegue alguns. Passe o mouse para descolar.',
      names: {
        pixelated: 'Pixelado',
        believeIt: 'Acredite',
        frenz: 'Frenz',
        fanta: 'Fanta, edição HHS',
        minecraft: 'Minecraft, edição HHS'
      }
    }
  },
  about: {
    meta: {
      title: 'Sobre',
      description: 'O Happy Hacking Space é um hackerspace sem fins lucrativos em {city}, na Türkiye, e de onde ele vem.'
    },
    header: {
      title: 'Uma casa para hackers na Mesopotâmia',
      lead: 'Hackers, artesãos e exploradores que constroem coisas juntos em {city} e online. Aqui está o que entendemos por hacking, e de onde isso vem.'
    },
    hacking: {
      title: 'O que entendemos por hacking',
      body: 'Explorar os limites do possível com espírito brincalhão. Desmontar coisas para ver como funcionam, construir aquilo que ninguém pediu e compartilhar o que você aprendeu. A palavra nasceu numa ferrovia em miniatura em 1955, e aqui ainda significa isso.',
      activities: {
        weekly: 'HHS Weekly, toda terça às 19:00, no espaço e online.',
        fridays: 'Open Source Fridays, quando escolhemos um projeto e entregamos.',
        workshops: 'Oficinas de Git, Docker, impressão 3D, IA e eletrônica.',
        clubs: 'Clubes de livros, jogos, esportes, inglês e programação competitiva.',
        tools: 'Ferramentas de segurança open source, criadas e mantidas por membros.'
      }
    },
    lineage: {
      title: 'A linhagem',
      hint: 'Role para o lado. Cada item abre sua história.',
      milestones: {
        first: 'O Happy Hacking Space faz seu primeiro evento.',
        workshop: 'A primeira oficina: um membro ensina o que sabe.',
        ama: 'O primeiro AMA: alguém a quem queríamos perguntar, respondendo ao vivo.',
        hackathon: 'O primeiro hackathon: um fim de semana e um problema desta cidade.',
        nth: 'O {n}º evento.'
      },
      next: 'próximo',
      continues: 'A linhagem continua com você.'
    },
    faq: {
      title: 'Perguntas',
      items: {
        what: {
          q: 'O que é o HHS?',
          a: 'Uma comunidade sem fins lucrativos de hackers, artesãos e exploradores na Mesopotâmia que constroem juntos. {identity}'
        },
        join: {
          q: 'Como eu participo?',
          a: 'Entre na comunidade do WhatsApp ou venha a um dos eventos presenciais. É só isso.'
        },
        free: {
          q: 'É de graça?',
          a: 'Sim. Participar e a maioria dos eventos são de graça. Algumas oficinas especiais podem pedir que você cubra o custo do material.'
        },
        code: {
          q: 'Preciso saber programar?',
          a: 'Não. Iniciantes são o objetivo. Traga curiosidade e leia as três regras.'
        },
        run: {
          q: 'Posso organizar um evento ou começar um projeto?',
          a: 'Sim. Essa é a regra #2, a do-ocracia: se você quer que seja feito, faça. A regra #3 diz para ensinar o que você aprende.'
        }
      },
      more: 'Ainda curioso? <visit>Planeje uma primeira visita</visit> ou <join>entre na comunidade</join>.'
    },
    legal: {
      title: 'identidade legal',
      legalName: 'Razão social',
      registry: 'Registro',
      address: 'Endereço',
      email: 'E-mail'
    }
  },
  projects: {
    meta: {
      title: 'Projetos',
      description: 'Ferramentas open source de segurança, OSINT e IA criadas pela comunidade Happy Hacking Space.'
    },
    tools: {
      vt: { summary: 'Suba laboratórios propositalmente vulneráveis, como DVWA, Juice Shop e WebGoat, direto do seu terminal.' },
      sindoq: {
        meaning: 'caixa',
        summary: 'Uma única API para rodar código não confiável gerado por IA em Docker, Podman, gVisor, Firecracker, Kubernetes ou na nuvem.'
      },
      gakido: { summary: 'Um cliente HTTP rápido em Python que se passa por navegadores reais sobre HTTP/1.1, 2 e 3.' },
      dit: {
        meaning: 'encontrou',
        summary: 'Diz para que servem uma página HTML, um formulário e cada um dos seus campos, usando machine learning.'
      },
      funURL: { summary: 'Um canivete suíço para URLs: parse, validação, modificação, encode, decode e deduplicação.' },
      pirebok: {
        meaning: 'bruxa',
        summary: 'Um fuzzer adversarial guiado que evolui payloads com busca evolutiva.'
      },
      metamaska: { summary: 'Classifica payloads maliciosos: SQL injection, XSS, path traversal e command injection.' },
      witness: { summary: 'Captura evidências da web e as sela com integridade criptográfica, para você provar que viu.' },
      osmctl: { summary: 'OpenStreetMap no terminal: leia, busque, edite e contribua de volta com o mapa.' },
      hush: { summary: 'Um teleprompter invisível no notch do seu MacBook que acompanha sua voz. Roda localmente.' },
      'awesome-hackathon': { summary: 'Ferramentas e recursos para te ajudar a construir, desenhar e ganhar hackathons.' }
    },
    index: {
      lead: 'Tudo o que criamos é open source. Escolha um, leia as issues, abra um pull request. Esse é todo o onboarding.',
      patternHint: 'Cada padrão nasce do nome da ferramenta. Passe o mouse para rodá-lo.',
      issues: {
        title: 'Pegue algo para fazer',
        lead: '{count} issues abertas que ninguém pegou ainda. As boas para iniciantes vêm primeiro. Comente que você está nela e depois abra um pull request.'
      },
      repos: {
        title: 'Todos os repositórios',
        lead: '{count} ativos, push mais recente primeiro. Cada um tem uma página aqui com seu README.',
        pushed: 'push {time}'
      },
      archived: {
        title: 'Arquivados',
        lead: 'Concluídos ou deixados de lado. Ainda dá para ler, ainda dá para fazer fork.'
      },
      merges: {
        title: 'Um ano de merges',
        recent: 'mesclados recentemente, por {count} pessoas',
        byline: '{repo} por @{author}'
      },
      agents: {
        title: 'Use pelo seu agente',
        lead: 'Toda ferramenta vem como skill para Claude Code, Codex e Gemini CLI.',
        mcp: 'Ou conecte seu agente a este site:',
        skills: 'Como as skills funcionam',
        all: 'Todos os repositórios'
      }
    },
    repo: {
      archived: 'arquivado',
      pushed: 'push {time}',
      kurdishFor: '“{meaning}” em curdo',
      oak: 'veja o galho dele no carvalho',
      contribute: 'contribua no github',
      noReadme: 'Este repositório ainda não tem README. Escrever um é um ótimo primeiro pull request.',
      install: 'instalar',
      merged: 'mesclados recentemente',
      noMerges: 'Nenhum pull request mesclado ainda. O seu pode ser o primeiro.',
      all: 'todos os projetos',
      commits: {
        title: '{count} commits em 52 semanas',
        label: '{count} commits nas últimas 52 semanas',
        week: '{count} commits',
        start: 'um ano atrás',
        end: 'esta semana'
      }
    }
  },
  people: {
    team: {
      meta: {
        title: 'Pessoas',
        description: 'Os voluntários que tocam o Happy Hacking Space, e todo mundo que entrega código com eles.'
      },
      title: 'Pessoas',
      lead: '{count} voluntários lideram os clubes, tocam o espaço e mantêm as terças rolando. Aponte para um rosto para conhecer a pessoa de verdade.',
      departments: {
        HQ: 'Sede',
        HHSHD: 'Divisão do Ensino Médio',
        HHSCD: 'HHS Dicle'
      },
      shippers: {
        title: 'Todo mundo que já entregou código aqui',
        lead: 'Qualquer pessoa com um commit em um dos nossos projetos open source. Cargos são opcionais; commits, não. Escolha um rosto para acender as folhas da pessoa no carvalho.',
        tipOne: '@{login}: {commits} commits em {repos} projeto',
        tipOther: '@{login}: {commits} commits em {repos} projetos'
      },
      alumni: {
        title: 'Obrigado',
        lead: 'Construíram parte do que está aqui e depois passaram adiante.'
      },
      outro: 'Ninguém aqui foi nomeado. Cada um viu algo que precisava ser feito e fez. Essa é a regra #2, e a lista está aberta.'
    },
    support: {
      meta: {
        title: 'Apoie',
        description: 'Como apoiar o Happy Hacking Space: tempo, habilidades, espaço e hardware.'
      },
      title: 'Apoie',
      lead: 'No momento não aceitamos doações em dinheiro. O que mantém o espaço funcionando é tempo, habilidades, salas e hardware, e tudo isso a gente aceita com prazer.',
      ways: {
        teach: { title: 'Ensine algo', body: 'Dê uma oficina ou uma palestra. Tudo o que sabemos, alguém aqui nos ensinou.' },
        code: { title: 'Entregue código', body: 'Toda ferramenta é open source. Escolha uma issue e abra um pull request.' },
        host: { title: 'Receba a gente', body: 'Uma sala, um canto de café ou um laboratório por uma noite: é assim que os eventos acontecem.' },
        hardware: { title: 'Empreste hardware', body: 'Notebooks para quem não tem, placas, impressoras, peças.' },
        sponsor: { title: 'Patrocine um evento', body: 'Chá, comida e prêmios para um hackathon ou um fim de semana de oficinas.' },
        bring: { title: 'Traga gente', body: 'Conte das terças para uma pessoa curiosa. Foi assim que a maioria de nós chegou.' }
      },
      roles: {
        title: 'Vagas abertas',
        body: 'Não há vagas remuneradas, nem vagas abertas para se candidatar agora. Todo papel aqui é voluntário, e a maioria começou porque alguém fez o trabalho antes que alguém pedisse. Isso é do-ocracia.',
        team: 'Conheça quem fez'
      },
      institutions: {
        title: 'para instituições',
        body: '{identity} Pedidos de parceria e de financiamento vão para <a>{email}</a>.'
      }
    },
    contact: {
      meta: {
        title: 'Contato',
        description: 'Todas as formas de falar com o Happy Hacking Space.'
      },
      title: 'Contato',
      lead: 'Escreva para a gente, ou nos encontre onde você já está.',
      email: {
        title: 'e-mail',
        body: 'Palestras, parcerias, visitas escolares, imprensa. Uma pessoa lê cada mensagem.'
      },
      post: {
        title: 'correio',
        visit: 'planeje uma visita em vez disso'
      },
      groups: {
        talk: 'converse',
        watch: 'assista e ouça',
        follow: 'siga',
        build: 'construa'
      },
      channels: {
        whatsapp: 'Comunidade no WhatsApp',
        podcast: 'Podcast no Spotify'
      }
    }
  },
  policy: {
    conduct: {
      meta: {
        title: 'Código de conduta',
        description: 'Como tratamos uns aos outros no Happy Hacking Space, e como relatar um problema.'
      },
      title: 'Código de conduta',
      lead: 'A versão curta é a regra #1: sejam excelentes uns com os outros. A versão longa está abaixo, com como relatar um problema.',
      report: {
        title: 'relate um problema',
        body: 'Escreva para <a>{email}</a>, ou conte pessoalmente a qualquer membro da equipe. Os relatos são mantidos em sigilo.'
      },
      rules: 'as três regras',
      unavailable: 'Não foi possível carregar o texto completo agora.'
    },
    security: {
      meta: {
        title: 'Segurança',
        description: 'Como relatar uma vulnerabilidade nos projetos do Happy Hacking Space.'
      },
      title: 'Relate uma vulnerabilidade',
      lead: 'Criamos ferramentas de segurança, então levamos relatos a sério. Obrigado por nos avisar primeiro.',
      unavailable: 'Não foi possível carregar a política agora.'
    },
    brand: {
      meta: {
        title: 'Marca',
        description: 'Logos, cores, tipografia e adesivos do Happy Hacking Space.'
      },
      title: 'Marca',
      lead: 'Logos, cores e tipografia para quem for fazer algo com o HHS ou sobre ele. Use à vontade; mantenha a bandeira amarela.',
      download: 'Baixar tudo (.zip)',
      logos: {
        title: 'Logos',
        flagColor: { label: 'Bandeira, colorida', download: 'Baixar bandeira, colorida' },
        flagWhite: { label: 'Bandeira, branca', download: 'Baixar bandeira, branca' },
        wordmarkWhite: { label: 'Logotipo, branco', download: 'Baixar logotipo, branco' },
        wordmarkBlack: { label: 'Logotipo, preto', download: 'Baixar logotipo, preto' }
      },
      alive: {
        title: 'A bandeira está viva',
        body: 'Na web, a bandeira é desenhada com células do Jogo da Vida e lança planadores, o emblema hacker. Use a versão em células para telas e animação; use a bandeira vetorial para impressão.',
        why: 'por que planadores'
      },
      colors: {
        title: 'Cores',
        notes: {
          flag: 'O único destaque. Células vivas, links, a própria bandeira.',
          night: 'Fundo.',
          mortar: 'Texto, inspirado na cal entre as pedras de basalto de {city}.',
          dust: 'Texto secundário.',
          ash: 'Rótulos e metadados.'
        }
      },
      type: {
        title: 'Tipografia',
        roles: {
          doto: 'Display. Uma fonte de matriz de pontos feita das mesmas células do Jogo da Vida.',
          departure: 'Rótulos, horários, o terminal.',
          geist: 'Tudo o que você lê.'
        }
      },
      stickers: {
        title: 'Adesivos',
        body: '<a>Veja todos os adesivos</a>, depois pegue os de verdade num meetup.'
      }
    }
  }
}

export default dict
