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
      groups: { happen: 'agenda', make: 'criar', belong: 'comunidade', org: 'org' },
      shop: 'Loja',
      clubs: 'Clubes',
      parents: 'Para pais e mães',
      safety: 'Segurança pessoal',
      philanthropy: 'Filantropia',
      privacy: 'Privacidade',
      terms: 'Termos'
    },
    terminal: {
      label: 'Terminal',
      close: 'esc para fechar',
      welcome: 'Happy Hacking Space, {city}. Digite `help`.',
      help: {
        snow: 'liga ou desliga o tema de inverno',
        theme: 'muda o tema: main, winter, spring, summer, autumn ou auto',
        next: 'o que rola esta semana',
        tools: 'as ferramentas que criamos, com `man <tool>` para uma',
        rules: 'as regras, ou abra o pôster n',
        log: 'o que o pessoal está fazendo no GitHub, ao vivo',
        ls: 'todas as páginas; `open <page>` para ir',
        grep: 'busca em eventos, posts, projetos e pessoas',
        issues: 'trabalho aberto que qualquer um pode pegar',
        join: 'entre',
        stats: 'números, ao vivo',
        fortune: 'uma frase de quem veio antes',
        glider: 'o emblema hacker',
        jazari: 'quem programou máquinas aqui primeiro',
        ctf: 'há seis flags escondidas neste site',
        mcp: 'conecte seu agente de IA a este site',
        finger: 'acende as folhas de uma pessoa no carvalho',
        fox: 'encontre a raposa no portão'
      },
      log: { empty: 'Nenhuma atividade carregou ainda. Tente de novo daqui a pouco.' },
      rules: { missing: 'Não há regra {n}. As regras vão de {first} a {last}.' },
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
        intro: 'Há seis flags escondidas neste site. Formato: HHS{...}. Encontradas {found} de {total}.',
        hints: {
          '1': 'Desenvolvedores deixam suas ferramentas abertas. Você também deveria.',
          '2': 'Os robôs ouvem aonde não ir. Leia o que dizem a eles.',
          '3': 'Pergunte ao espaço se ele está aberto e depois olhe além do body.'
        },
        submit: 'Envie uma com `submit HHS{...}`. Achou as seis? Mostre isso num meetup.'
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
        line1: 'Ismail al-Jazari serviu a corte artúquida de Amed. Seu Livro do Conhecimento',
        line2: 'dos Engenhosos Dispositivos Mecânicos foi concluído em Amed em 1206.',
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
        zero: "Depois da colheita, o campo está coberto de restolho. Uma raposa limpa um pedaço, e um broto nasce na terra livre.",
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
      snow: {
        started: 'Que neve.',
        stopped: 'A neve está desligada em todo o site. `snow` traz de volta.'
      },
      theme: 'Tema: {theme}. Muda com `theme main`, `theme winter`, `theme spring`, `theme summer`, `theme autumn` ou `theme auto`.',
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
        noName: 'Escreva seu nome, por favor.',
        emailPlaceholder: "Seu e-mail",
        note: "Cancele quando quiser. Como tratamos seu endereço: {privacy}.",
        privacy: "política de privacidade"
      },
      video: {
        play: 'Reproduzir {title}'
      }
    },
    shop: {
      products: {
        pixelated: 'Pixelated',
        believeIt: 'Believe it',
        frenz: 'Frenz',
        fanta: 'Fanta, edição HHS',
        minecraft: 'Minecraft, edição HHS',
        pack: 'Pacote de adesivos'
      },
      priceSoon: 'preço em breve',
      add: 'Adicionar ao carrinho',
      addNamed: 'Adicionar {name} ao carrinho',
      inCart: 'no carrinho: {n}',
      cart: {
        title: 'carrinho',
        empty: 'Nada aqui ainda. Escolha um adesivo.',
        count: 'itens: {n}',
        more: 'Mais um {name}',
        less: 'Um {name} a menos',
        remove: 'Remover {name}',
        max: 'No máximo {n} de cada.',
        total: 'total',
        totalLater: 'O total é definido quando os pagamentos abrirem.',
        clear: 'Esvaziar o carrinho',
        added: '{name} adicionado. Itens no carrinho: {n}.',
        changed: '{name}: {n} no carrinho.',
        removed: '{name} removido.',
        cleared: 'O carrinho está vazio.'
      },
      checkout: {
        button: 'Finalizar compra',
        sending: 'Finalizando...',
        paymentsClosed:
          'Os pagamentos ainda não estão abertos. Até lá, <meetup>pegue seus adesivos num meetup</meetup> ou escreva para <mail>{email}</mail> com o que está no seu carrinho.',
        notPriced: 'Alguns ainda não têm preço, então não dá para pagar por eles online. Escreva para {email} e a gente resolve.',
        badCart: 'Não foi possível ler o carrinho. Esvazie e tente de novo.',
        unknownItem: 'Algo no carrinho não está mais na loja. Remova e tente de novo.',
        badQuantity: 'Cada item pode ser pedido de 1 a {max} vezes.',
        tooManyItems: 'São linhas demais para um só pedido.',
        soldOut: 'Algo no carrinho esgotou. Remova e tente de novo.',
        failed: 'A finalização da compra não começou. Tente de novo ou escreva para {email}.'
      }
    }
  },
  common: {
    voices: "Nas palavras deles",
    skip: 'Pular para o conteúdo',
    siteDescription: 'Um hackerspace sem fins lucrativos em {city}. Ferramentas de segurança open source, eventos, hackathons e oficinas, abertos a qualquer pessoa que queira aprender.',
    footer: {
      identity: '{publicName} é o nome público de {legalName}, uma associação sem fins lucrativos registrada ({registry}).',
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
      kicker: 'Amed, 1206',
      title: 'Alguém nesta cidade programou uma máquina há 820 anos.',
      p1: 'Ismail al-Jazari serviu a corte artúquida de Amed. Em 1206, em Amed, ele concluiu o <em>Livro do Conhecimento dos Engenhosos Dispositivos Mecânicos</em>: cinquenta máquinas, cada uma com instruções para construí-la.',
      p2: 'Uma delas era uma banda de músicos autômatos. Pinos num tambor giratório levantavam alavancas que os faziam tocar, então mudar os pinos mudava a música. É talvez uma das primeiras máquinas programáveis, e ele escreveu como ela funcionava para qualquer um construir.',
      try: 'Mude os pinos e gire o tambor.'
    },
    tools: {
      title: 'Criamos, em aberto, as ferramentas com que queríamos aprender.',
      stars: '<count/> estrelas nos nossos repositórios, contadas ao vivo.',
      more: 'Ver todos os {count} no GitHub',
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
      wall: 'Todas as pessoas que contribuíram para a Happy Hacking Space no GitHub, em volta do sorriso da HHS'
    },
    kinds: {
      title: 'Além dos meetups semanais.',
      hackathons: { label: 'hackathons', body: 'Um fim de semana e um problema desta cidade.' },
      workshops: { label: 'oficinas', body: 'IA, Git, impressão 3D, eletrônica, dadas por membros.' },
      events: { label: 'eventos', body: 'Clubes, palestras, encontros e dias de código aberto, tudo registrado.' },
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
      jazari: 'Em Amed, al-Jazari conclui um livro de cinquenta máquinas e de como construí-las.',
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
      p3: 'Ele não é de ninguém. Qualquer pessoa que compartilhe a cultura pode usá-lo, com uma condição que Raymond deixou clara: ele marca quem constrói, não quem invade. Você vai encontrá-lo no fim do título da nossa página inicial.',
      p4: 'Rode o tabuleiro. Depois carregue o canhão de planadores e veja o emblema nascer.'
    },
    jazari: {
      kicker: 'amid, 1206',
      title: 'A primeira máquina programável desta cidade.',
      p1: 'Ismail al-Jazari serviu a corte artúquida de Amed por cerca de vinte e cinco anos. Seu <em>Livro do Conhecimento dos Engenhosos Dispositivos Mecânicos</em> foi concluído em Amed em 1206. Ele descreve cinquenta máquinas, de relógios d’água a autômatos, cada uma com instruções para que outra pessoa pudesse construí-la.',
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
    },
    hhs: {
      title: "Happy Hacking Space, entre dois rios.",
      p1: "Nosso primeiro evento foi em {city}, em {year}. {count} eventos depois, os encontros, oficinas, AMAs e hackathons continuam sendo feitos por quem aparece para fazê-los.",
      p2: "Nossa parte da linha, evento por evento, está na <a>página sobre</a>. A próxima entrada é sua."
    },
    eras: {
      tape: { read: "Fita perfurada, role para o lado", chart: "Como ler os furos", caption: "Se o HHS existisse em 1955, um teleimpressor teria anunciado o encontro assim: cinco furos por letra. Aponte para a fita para ler. A fita continua depois da mensagem, e para o resto basta a tabela." },
      bbs: { dial: "Discar", hangup: "Desligar", mute: "Sem som", caption: "Em 1984 você teria discado para o HHS. Clique em discar e depois digite HELP.", prompt: ">" },
      wiki: { caption: "Nossa página como teria ficado num wiki de hackerspaces em 2007. Tudo nela é verdade. Os wikis também guardavam coisas que a página não mostrava." },
      now: { door: "Porta", open: "aberta", closed: "fechada", unknown: "sem sinal", next: "Próximo evento", none: "nada marcado", merges: "Mesclado nesta semana", flag: "A flag de hoje não está na página. Pergunte à porta, no formato que todo hackerspace fala.", caption: "E hoje, ao vivo. Sem época." }
    }
  },
  rules: {
    zero: { title: "Uma vida de pirêze não se vive direito", meaning: "“Pirêze hayat doxrî yaşanmaz.” Pirêze é o restolho que fica no campo depois da colheita. Em Amed, a palavra também quer dizer mentira.", body: "Enquanto o restolho cobre a terra, nada novo pode crescer. Limpe-o primeiro: diga o que é verdade, sobre o código, sobre os outros e sobre esta cidade. As outras três regras se apoiam nesse chão.", read: "Ler o ensaio" },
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
      lead: '{count} eventos desde {since}. Abertos a todos. Os horários são de {city}, UTC+3.',
      subscribe: '+ assine no seu calendário',
      departing: 'Próximas partidas',
      status: { today: 'hoje', tomorrow: 'amanhã', inDays: 'em {n} dias' },
      archiveTitle: 'Todos os eventos que já fizemos',
      archiveLead: 'Uma linha por ano, uma célula por semana. Células mais brilhantes tiveram mais de um evento.',
      wall: {
        title: 'O mural de cartazes',
        lead: '{posters} cartazes anunciaram {events} eventos. Aponte para um para vê-lo; o número indica quantos eventos ele anunciou.'
      },
      glossary: {
        title: 'Palavras que usamos',
        lead: 'Abreviações que você verá nas nossas conversas e publicações.',
        items: {
          hhs: '<b>HHS</b>: Happy Hacking Space, ou seja, nós.',
          weekly: '<b>Weekly</b>: HHS Weekly, nosso encontro semanal no espaço.',
          hhh: '<b>HHH</b>: Happy Hacker Hour, nosso encontro mensal à noite num café.',
          at: '<b>@lugar</b>: onde alguém está agora. “@nevada” quer dizer no Nevada, um café em {city}.'
        }
      },
      years: 'Anos',
      year: {
        summary: '{events}, {oneOffs}',
        summaryWithSeries: '{events}, {oneOffs}, {series}',
        eventsOne: '{n} evento',
        eventsOther: '{n} eventos',
        oneOffs: '{n} avulsos',
        series: '{n} séries'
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
      next: 'Veja o que parte em seguida',
      recording: { label: 'Reproduzir a gravação', note: 'carrega o player do YouTube' }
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
      empty: 'Nenhum hackathon marcado agora. Quer organizar um? Essa é a regra #2.',
      partners: {
        title: 'Organizados com parceiros',
        lead: 'Hackathons mundiais com uma edição em {city}, feitos junto com outros.',
        spaceApps2026: 'Dois dias, grátis, com os dados abertos da NASA. Um membro foi Local Lead pelo segundo ano e a HHS foi a parceira local de organização, com mentores e júri da comunidade.',
        spaceApps2025: 'Membros da HHS na equipe de organização, como mentores das equipes e no júri.',
        daydream2025: 'A edição local do Daydream, a game jam mundial para adolescentes. 24 horas, cinco jogos.'
      }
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
      rss: 'Ou acompanhe por <a>RSS</a>.',
      all: 'Todos',
      topics: 'Temas',
      topicNames: { security: "Segurança", ai: "IA e dados", code: "Código", opensource: "Código aberto", community: "Comunidade", ideas: "Ideias" },
      search: "Buscar textos",
      language: "Idioma",
      page: "Página {n} de {total}",
      empty: "Nenhum texto encontrado.",
      clear: "Limpar filtros"
    },
    post: {
      author: "Autor",
      topics: "Temas",
      published: "Publicado",
      minutes: "{n} min de leitura",
      tree: "Conteúdo",
      newer: "Mais recente",
      older: "Mais antigo",
      writeTitle: "Escreva para o blog",
      writeBody: "Qualquer pessoa pode enviar um texto: um relato, a solução de um lab, uma palestra, um ensaio. Preencha o formulário no GitHub; alguém da equipe lê e ele é publicado aqui.",
      writeCta: "Enviar um texto"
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
      description: 'O Happy Hacking Space é um hackerspace sem fins lucrativos em {city}, e de onde ele vem.'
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
      title: 'Por hackers, para hackers.',
      lead:
        'Acreditamos num mundo em que cada pessoa tem o poder de ser a mudança que quer ver ao seu redor. {count} voluntários lideram os clubes, tocam o espaço e mantêm as terças rolando.',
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
      outro: 'Ninguém aqui foi nomeado. Cada um viu algo que precisava ser feito e fez. Essa é a regra #2, e a lista está aberta.',
      photo: 'A equipe do Happy Hacking Space reunida',
      board: {
        title: 'Conselho e conselheiros',
        roles: { founder: 'Fundador e Chief Hacking Officer', cofounder: 'Cofundador e Ninja' },
        seat: 'Seu nome aqui',
        seatRole: 'Conselheiro',
        seatAsk: 'Quer ser conselheiro? <a>Escreva pra gente.</a>'
      },
      units: {
        hq: { title: 'Sede', lead: 'Toca o espaço em {city}: as ferramentas, os clubes e os meetups semanais.' },
        campus: { title: 'Divisão Universitária', lead: 'Clubes tocados por estudantes nas suas próprias universidades.' },
        school: { title: 'HHS NextGen', lead: 'Para estudantes do ensino médio que querem começar cedo.' }
      },
      teams: {
        openSource: { title: 'Open source', lead: 'Mantém as ferramentas e revisa o que as pessoas enviam.' },
        academy: { title: 'Academia e clubes', lead: 'Clubes de leitura, escrita, idiomas e jogos, e as pessoas que mantêm os encontros acontecendo.' },
        career: { title: 'Carreira', lead: 'Currículos, entrevistas e primeiros empregos.' },
        interns: { title: 'Estagiários', lead: 'Aprendem tocando partes reais do HHS.' },
        dicle: { title: 'HHS Dicle', lead: 'Universidade Dicle.' },
        sirnak: { title: 'HHS Şırnak', lead: 'Universidade de Şırnak.' },
        highschool: { title: 'Responsáveis', lead: '' }
      },
      leadsSoon: 'Responsáveis anunciados em breve. <a>Sobre os clubes</a>',
      community: { title: 'Comunidade', lead: 'Cargos são opcionais. Todo mundo abaixo entregou alguma coisa.' },
      more: 'Ler mais',
      less: 'Mostrar menos'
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
  },
  clubs: {
    meta: {
      title: 'Clubes',
      description:
        'Os clubes do Happy Hacking Space na Universidade Dicle e na Universidade de Şırnak, e como começar um na sua própria universidade ou escola de ensino médio.'
    },
    title: 'Clubes',
    lead:
      'O Happy Hacking Space tem clubes em duas universidades. Os estudantes se encontram no próprio campus, organizam os próprios eventos e seguem as mesmas três regras do espaço em {city}.',
    startCta: 'Comece um clube',
    labels: { university: 'universidade', city: 'cidade', people: 'pessoas', events: 'eventos' },
    list: {
      dicle: { university: 'Universidade Dicle', city: '{city}' },
      sirnak: { university: 'Universidade de Şırnak', city: 'Şırnak' }
    },
    soon: { title: 'Responsáveis anunciados em breve', body: 'Estuda aqui e quer ajudar a tocar o clube? <a>Escreva pra gente</a>.' },
    noEvents: 'Nenhum evento ainda. O primeiro vai aparecer aqui.',
    highSchool: {
      title: 'Escolas de ensino médio também',
      body:
        'HHS NextGen leva a mesma ideia para as escolas. Uma escola de ensino médio pode começar um clube do mesmo jeito que uma universidade.',
      ledBy: 'Liderada por {name}.'
    },
    start: {
      title: 'Comece um clube na sua escola ou universidade',
      lead: 'Sem taxa e sem formulário de inscrição. Você precisa de algumas pessoas a fim de construir coisas, uma sala e um horário fixo.',
      steps: {
        friends: {
          title: 'Encontre dois ou três amigos',
          body: 'Colegas de turma, uma dupla de laboratório, alguém de outro departamento. Um clube começa com poucas pessoas que querem aprender juntas.'
        },
        write: {
          title: 'Escreva pra gente',
          body: 'Conte qual é a sua escola, quem você é e o que quer fazer: <a>{email}</a>. A gente conversa sobre isso com você. Para respostas mais rápidas, pergunte na nossa <wa>comunidade no WhatsApp</wa>.'
        },
        first: {
          title: 'Faça um primeiro encontro',
          body: 'Reserve uma sala, tragam notebooks, escolham uma coisa para aprender ou construir. Começar pequeno não tem problema.'
        },
        weekly: {
          title: 'Mantenha toda semana',
          body: 'Mesmo dia, mesmo horário, toda semana. Um encontro regular importa mais do que um grande: é assim que o HHS Weekly acontece toda terça.'
        }
      }
    },
    rules: { title: 'As mesmas três regras', lead: 'Um clube faz parte do Happy Hacking Space, então funciona com as mesmas regras do espaço.' },
    offer: {
      title: 'O que a gente oferece',
      items: {
        firstEvent: 'Ajuda para planejar e realizar o seu primeiro evento.',
        speakers: 'Palestrantes da comunidade.',
        playbook: 'O que funcionou para nós, e o que não funcionou.',
        stickers: '<a>Adesivos</a>.'
      },
      not: 'Não financiamos clubes nem distribuímos hardware. Um clube anda graças aos seus membros.'
    },
    close: { title: 'A sua escola é a próxima?', body: 'Escreva para <a>{email}</a> com a sua escola, a sua cidade e quem está dentro.' }
  },
  care: {
    parents: {
      meta: {
        title: 'Para pais e mães',
        description: 'O que é o Happy Hacking Space, o que os jovens fazem lá, quanto custa e como falar com as pessoas que tocam o espaço.'
      },
      title: 'Para pais e mães',
      lead: 'Seu filho ou sua filha quer ir a um hackerspace. Aqui explicamos o que acontece lá, quem está na sala, o que eles levam para casa e como você pode ir ver com seus próprios olhos.',
      proof: {
        label: 'até agora',
        events: 'eventos desde {year}',
        workshops: 'oficinas e palestras',
        people: 'pessoas construíram nosso código aberto',
        cost: 'liras para participar'
      },
      evening: {
        label: 'uma noite no hhs',
        title: 'Como é um meetup semanal',
        lead: 'Dia de encontro: {day}. Mesmo horário, mesmo lugar, toda semana. A noite funciona assim.',
        steps: {
          arrive: { title: 'Chegar', body: 'As portas abrem. Quem é novo recebe um oi e alguém para sentar junto.' },
          hello: { title: 'Dizer oi', body: 'Uma rodada rápida: quem você é e no que está trabalhando. Tudo bem dizer “nada ainda”.' },
          work: { title: 'Fazer coisas', body: 'O pessoal forma duplas, um ajuda o outro, e todo mundo mexe com código, eletrônica ou o que despertar a curiosidade.' },
          share: { title: 'Mostrar o que fez', body: 'Quem quiser mostra o que fez. Coisas pequenas também contam.' },
          home: { title: 'Voltar para casa', body: 'O meetup termina no horário que está na página do evento.' }
        }
      },
      gain: {
        label: 'o que eles levam',
        title: 'Habilidades que aparecem',
        items: {
          portfolio: { title: 'Um portfólio público', body: 'O trabalho deles fica no GitHub, com o próprio nome. Universidades e empregadores podem ver o que construíram, não só o que estudaram.' },
          speak: { title: 'Confiança para falar', body: 'Explicar um projeto para uma sala e depois conduzir uma oficina: é assim que iniciantes tímidos viram professores aqui.' },
          team: { title: 'Trabalhar em equipe', body: 'Projetos de verdade envolvem revisões, prazos e ajudar alguém que travou.' },
          network: { title: 'Gente com quem aprender', body: 'Engenheiros, pesquisadores e estudantes alguns anos à frente, todos na mesma sala toda semana, na própria cidade.' }
        }
      },
      visit: {
        title: 'Venha junto na primeira vez',
        body: 'Pais e mães são bem-vindos em todos os meetups. Sente com a gente, conheça quem organiza, pergunte o que quiser.',
        next: 'Próximo meetup: {when}, {place}',
        none: 'O próximo meetup vai aparecer na página de eventos.',
        cta: 'Veja como chegar',
        write: 'Ou escreva para a gente antes'
      },
      what: {
        label: 'o que é',
        title: 'Um lugar para aprender fazendo coisas',
        body:
          'O Happy Hacking Space é uma comunidade de pessoas em {city} que gostam de desmontar coisas, construir coisas novas e ensinar umas às outras. {identity}',
        hacking:
          'Aqui, hacking quer dizer curiosidade: descobrir como algo funciona e criar algo seu. Não tem nada a ver com invadir os sistemas de outras pessoas.'
      },
      do: {
        label: 'o que eles fazem',
        title: 'O que os jovens fazem aqui',
        items: {
          weekly: 'Vêm ao meetup semanal, conhecem pessoas e trabalham no que despertar a curiosidade deles.',
          workshops: 'Aprendem em oficinas práticas: Git, eletrônica, impressão 3D, programação e mais.',
          projects: 'Constroem projetos com outras pessoas e publicam como open source.',
          teach: 'Ensinam o que aprenderam. Explicar algo é a melhor forma de entender.',
          clubs: 'Entram num clube de leitura, jogos, esportes, inglês ou programação competitiva.'
        }
      },
      facts: {
        cost: {
          label: 'custo',
          value: 'Participação gratuita',
          body: 'Participar e a maioria dos eventos são de graça. Algumas oficinas especiais podem pedir que você cubra o custo do material. Não aceitamos doações em dinheiro.'
        },
        where: {
          label: 'onde',
          value: 'Em lugares públicos',
          body:
            'Os meetups acontecem em cafés abertos ao público e no nosso espaço em {city}. Alguns eventos são online. Cada <events>página de evento</events> informa o local e o horário exatos.'
        },
        who: {
          label: 'quem',
          value: 'Qualquer pessoa curiosa',
          body: 'Não precisa de experiência. Há uma Divisão do Ensino Médio para adolescentes, e <clubs>clubes universitários</clubs> para estudantes.'
        }
      },
      people: {
        label: 'quem toca',
        title: 'Voluntários, não funcionários',
        body:
          'O HHS é tocado por voluntários da comunidade. Você pode ver quem são na <team>página da equipe</team> e conversar com qualquer um deles num evento.'
      },
      safety: {
        label: 'segurança',
        title: 'O básico',
        rules: 'Todo mundo segue as mesmas regras:',
        conduct: 'Um <conduct>código de conduta</conduct> vale em todo evento e nos nossos espaços online.',
        more: 'Como cuidamos da segurança nos eventos e online, e como relatar um problema: <safety>Segurança pessoal</safety>.'
      },
      contact: {
        title: 'Fale com a gente',
        body: 'Escreva para <a>{email}</a> com qualquer dúvida, ou venha a um evento com seu filho ou sua filha e conheça as pessoas de lá.'
      },
      faq: {
        title: 'Perguntas',
        items: {
          cost: { q: 'Custa alguma coisa?', a: 'Participar e a maioria dos eventos são de graça. Algumas oficinas especiais podem pedir que você cubra o custo do material. Não aceitamos doações em dinheiro.' },
          experience: {
            q: 'Meu filho ou minha filha precisa saber programar?',
            a: 'Não. Iniciantes são bem-vindos, e a maioria começou sem saber nada. Curiosidade basta.'
          },
          age: {
            q: 'Qual idade meu filho ou minha filha precisa ter?',
            a: 'Escreva para {email} contando a idade, e a gente diz quais eventos combinam. Adolescentes têm a Divisão do Ensino Médio, e universitários têm os próprios clubes.'
          },
          adults: {
            q: 'Quem é responsável num evento?',
            a: 'Todo evento é conduzido por voluntários da equipe de organização. Pergunte qualquer coisa a qualquer um deles, a qualquer momento, ou conheça a equipe antes na página da equipe.'
          },
          come: { q: 'Posso ir junto?', a: 'Pode. Os eventos são abertos, e ir junto é um bom jeito de conhecer o lugar pessoalmente.' },
          where: {
            q: 'Onde e quando acontecem os eventos?',
            a: 'O meetup semanal é o jeito mais fácil de começar. Cada página de evento traz o local e o horário exatos; alguns eventos são online.'
          },
          photos: {
            q: 'Tiram fotos nos eventos?',
            a: 'Sim, e algumas aparecem neste site. Qualquer pessoa pode pedir para não aparecer, ou para remover uma foto, escrevendo para {email}.'
          },
          other: { q: 'Minha pergunta não está aqui.', a: 'Escreva para {email}. Alguém da equipe vai ler e responder.' }
        }
      }
    },
    safety: {
      meta: { title: 'Segurança pessoal', description: 'Como o Happy Hacking Space mantém seus eventos e espaços online seguros, e como relatar um problema.' },
      title: 'Segurança pessoal',
      lead: 'Todo mundo deve se sentir seguro no HHS, pessoalmente e online. Aqui está o que esperamos, e o que fazer quando algo está errado.',
      report: {
        label: 'relatar um problema',
        body: 'Escreva para <a>{email}</a> ou fale com alguém da organização no evento. Você não precisa de provas, e não precisa ter certeza.'
      },
      principles: {
        label: 'princípios',
        title: 'O que esperamos',
        rules: 'As mesmas regras valem em todo lugar:',
        conduct: 'Nosso <conduct>código de conduta</conduct> detalha o que não é aceitável. Ele vale em todo evento e em todo espaço online.'
      },
      events: {
        label: 'nos eventos',
        title: 'Pessoalmente',
        items: {
          public: 'Os meetups acontecem em lugares públicos: cafés e o nosso espaço em {city}. Cada página de evento informa o local e o horário exatos.',
          open: 'Os eventos são abertos. Pais, mães, amigos e quem vem pela primeira vez podem vir ver.',
          organizers: 'Se algo parecer errado, avise na hora alguém da organização.',
          leave: 'Você sempre pode se afastar ou ir embora. Ninguém precisa ficar numa situação de que não gosta.'
        }
      },
      online: {
        label: 'online',
        title: 'Nos nossos espaços online',
        body: 'A comunidade conversa no <whatsapp>WhatsApp</whatsapp> e no <discord>Discord</discord>. O código de conduta vale lá do mesmo jeito que na sala.',
        items: {
          personal: 'Cuidado com informações pessoais: seu endereço, seu telefone ou sua escola. Compartilhe só o que você quiser compartilhar.',
          dm: 'Se alguém mandar mensagens privadas de um jeito que te deixa desconfortável, você pode parar de responder e contar pra gente.',
          report: 'Relatar algo online funciona do mesmo jeito: escreva pra gente e inclua uma captura de tela, se puder.'
        }
      },
      photos: {
        label: 'fotos e privacidade',
        title: 'Fotos',
        body:
          'Tiramos fotos nos eventos, e algumas aparecem neste site. Se você não quiser aparecer, avise quem estiver fotografando. Para remover uma foto, escreva para <a>{email}</a>. Mais na <privacy>política de privacidade</privacy>.'
      },
      after: {
        label: 'depois de um relato',
        title: 'O que acontece depois',
        items: {
          read: 'Lemos todos os relatos.',
          decide: 'As pessoas que tocam o espaço decidem o que fazer com base no código de conduta, de uma conversa até pedir para alguém ir embora.',
          ask: 'Se quiser saber no que deu o seu relato, pergunte pra gente.'
        }
      },
      software: 'Achou uma vulnerabilidade em um dos nossos projetos? Isso é outra coisa: veja a <security>política de segurança</security>.',
      contacts: {
        label: 'contatos',
        email: 'E-mail',
        event: 'Num evento',
        eventBody: 'Qualquer pessoa da organização',
        online: 'Online',
        onlineBody: 'Mande mensagem para alguém da organização, ou um e-mail pra gente'
      }
    }
  },
  legal: {
    shared: {
      updated: 'Última atualização: {date}',
      contents: 'nesta página',
      note: {
        title: 'linguagem simples',
        body: 'Esta é uma versão em linguagem simples. Uma versão juridicamente vinculante virá em seguida. Dúvidas? Escreva para <mail>{email}</mail>.'
      }
    },
    privacy: {
      meta: {
        title: 'Privacidade',
        description: 'O que o site do Happy Hacking Space faz com seus dados, e seus direitos segundo a lei de proteção de dados (KVKK).'
      },
      title: 'Privacidade',
      lead: 'Você pode ler este site inteiro sem conta, e não rastreamos ninguém. Aqui está exatamente o que ele trata.',
      sections: {
        controller: {
          title: 'Quem somos',
          p1:
            '{publicName} é o nome público de {legalName}, uma associação sem fins lucrativos registrada ({registry}). Nos termos da Lei de Proteção de Dados Pessoais (KVKK, Lei nº 6698), a associação é a controladora dos dados deste site.',
          p2: 'Endereço: {address}. E-mail: <mail>{email}</mail>.'
        },
        collect: {
          title: 'O que coletamos e por quê',
          p1: 'Ler o site não exige nada de você. Isto é tudo o que ele trata:',
          list: {
            newsletter:
              '<b>Newsletter.</b> Se você se inscrever, enviamos o nome e o endereço de e-mail que você informar para a Loops, o serviço que envia a nossa newsletter, marcados como inscrição pelo site. Usamos esses dados só para enviar a newsletter. Em endereços do Gmail, removemos antes os pontos e as tags "+", para que uma mesma caixa de entrada não possa se inscrever várias vezes. Isso se baseia no seu consentimento, que você pode retirar a qualquer momento.',
            spam:
              '<b>Proteção contra spam.</b> Quando o formulário de inscrição é enviado, nosso servidor guarda o seu endereço IP na memória por cerca de dez minutos, para não permitir mais de três inscrições de um mesmo endereço nesse período. Ele nunca é gravado em disco nem compartilhado. O formulário também tem um campo oculto e registra por quanto tempo ficou aberto, para pegar bots; nenhum dos dois é armazenado.',
            logs:
              '<b>Logs de requisições.</b> Cada página que você abre passa pelo nosso provedor de hospedagem, cujos servidores registram detalhes técnicos como o seu endereço IP, o endereço solicitado, o horário e o seu navegador. Eles são usados para operar e proteger o site. As buscas que você digita no site chegam ao nosso próprio servidor como qualquer outra requisição; não as armazenamos.',
            language:
              '<b>Idioma.</b> Seu navegador informa a todo site quais idiomas você prefere. Na sua primeira visita, usamos isso para mostrar o site no seu idioma, e não armazenamos essa informação.',
            email: '<b>Mensagens.</b> Se você nos escrever, recebemos o que você enviar e usamos isso para responder.',
            people:
              '<b>Pessoas no site.</b> A página da equipe mostra os nomes e as fotos dos membros da equipe, as páginas de eventos podem mostrar fotos dos nossos eventos, e o feed de atividade mostra os nomes de usuário públicos do GitHub de quem contribui com os nossos projetos. Se você aparece em algum lugar e quer que isso seja alterado ou removido, escreva pra gente.'
          }
        },
        storage: {
          title: 'Cookies e armazenamento do navegador',
          p1: 'O site define um cookie e um item de armazenamento do navegador. Os dois existem só para o site funcionar, e nenhum deles rastreia você.',
          list: {
            lang:
              '<code>hhs-lang</code> (cookie): definido só quando você escolhe um idioma no seletor de idioma, para o site lembrar da sua escolha. Ele guarda um código de idioma e expira depois de um ano.',
            ctf:
              '<code>hhs-ctf</code> (armazenamento local): se você jogar o capture-the-flag escondido, ele lembra quais flags você encontrou. Ele nunca sai do seu navegador.'
          }
        },
        never: {
          title: 'O que não fazemos',
          list: {
            tracking: 'Nada de analytics, pixels de rastreamento ou scripts de publicidade.',
            ads: 'Nada de anúncios, e nenhuma venda ou aluguel dos seus dados para ninguém.',
            profiling: 'Nada de criação de perfis nem decisões automatizadas sobre você.',
            fonts: 'Nada de serviços externos de fontes ou scripts: as fontes são servidas por este site.'
          }
        },
        thirdParties: {
          title: 'Terceiros',
          p1:
            'Alguns recursos envolvem outros serviços. Sempre que o seu navegador carrega algo de outro serviço, esse serviço vê o seu endereço IP e os detalhes do seu navegador, e os trata segundo a sua própria política de privacidade.',
          list: {
            loops:
              '<b>A Loops</b> armazena os inscritos na newsletter e envia a newsletter. Ela fica no exterior, então ao se inscrever o seu nome e o seu e-mail são transferidos para o exterior.',
            hosting: '<b>Nosso provedor de hospedagem</b> serve o site e mantém os logs de requisições descritos acima.',
            youtube:
              '<b>YouTube.</b> As gravações na página ao vivo e nas páginas de eventos carregam o player, no modo de privacidade aprimorada do YouTube (youtube-nocookie.com), só depois que você aperta o play. Até lá, as miniaturas passam pelo nosso próprio servidor e o seu navegador não contata o YouTube.',
            kick: '<b>Kick.</b> O player da transmissão ao vivo só carrega depois que você aperta o play.',
            github:
              '<b>GitHub.</b> Tudo o que mostramos do GitHub, inclusive as fotos de perfil, é buscado pelo nosso servidor, então o seu navegador não contata o GitHub enquanto você lê o site.',
            links: '<b>Links</b> para outros sites, como GitHub, WhatsApp ou redes sociais, só conectam você a eles quando você os segue.'
          }
        },
        retention: {
          title: 'Por quanto tempo guardamos',
          list: {
            newsletter:
              '<b>Newsletter:</b> até você cancelar a inscrição, pelo link em qualquer newsletter ou escrevendo pra gente. Aí removemos você da lista.',
            spam: '<b>Endereço IP para proteção contra spam:</b> cerca de dez minutos, só na memória.',
            logs: '<b>Logs de requisições:</b> pelo tempo que o nosso provedor de hospedagem os mantiver.',
            storage: '<b>Cookie e armazenamento local:</b> no seu próprio navegador, até expirarem ou você apagá-los.'
          }
        },
        rights: {
          title: 'Seus direitos',
          p1: 'O artigo 11 da KVKK dá a você o direito de:',
          list: {
            learn: 'saber se tratamos dados pessoais sobre você;',
            info: 'pedir informações sobre eles, se tratarmos;',
            purpose: 'saber por que os tratamos e se são usados para essa finalidade;',
            recipients: 'conhecer os terceiros, no país ou no exterior, para quem eles são transferidos;',
            correct: 'tê-los corrigidos se estiverem incompletos ou errados;',
            erase: 'tê-los apagados ou destruídos nas condições do artigo 7;',
            notify: 'ter essas correções e exclusões comunicadas aos terceiros que os receberam;',
            object: 'se opor a um resultado contra você que venha exclusivamente de análise automatizada;',
            compensation: 'pedir indenização se sofrer danos porque eles foram tratados de forma ilícita.'
          },
          p2:
            'Para exercer qualquer um desses direitos, escreva para <mail>{email}</mail> ou envie uma carta para o endereço acima. Diga quem você é e o que está pedindo. A KVKK nos obriga a responder em até 30 dias e, como regra, sem custo.',
          p3: 'Se não ficar satisfeito com a nossa resposta, você pode reclamar à Autoridade de Proteção de Dados Pessoais (Kişisel Verileri Koruma Kurulu).'
        },
        children: {
          title: 'Crianças e adolescentes',
          p1:
            'Nossos eventos são abertos a adolescentes e a adultos. O site em si não coleta nada de ninguém, jovem ou não, a menos que a pessoa se inscreva na newsletter. Se você é pai, mãe ou responsável e acredita que seu filho ou sua filha se inscreveu sem a sua autorização, escreva pra gente e removeremos o endereço.'
        },
        changes: { title: 'Mudanças', p1: 'Quando o site mudar a forma como trata dados, atualizaremos esta página e a data no topo.' }
      }
    },
    terms: {
      meta: { title: 'Termos', description: 'Os termos de uso do site do Happy Hacking Space: conteúdo, licenças, eventos, a loja e responsabilidade.' },
      title: 'Termos',
      lead: 'As regras para usar este site, curtas e em palavras simples.',
      sections: {
        operator: {
          title: 'Quem mantém o site',
          p1:
            'Este site é mantido por {legalName}, uma associação sem fins lucrativos registrada ({registry}), conhecida publicamente como {publicName}.',
          p2: 'Endereço: {address}. E-mail: <mail>{email}</mail>.'
        },
        use: {
          title: 'Uso do site',
          p1:
            'O site é de uso gratuito e não exige conta. Ler, compartilhar links para ele e usar os seus feeds, o seu calendário e os seus endpoints legíveis por máquina, tudo isso é bem-vindo.',
          p2:
            'Por favor, não ataque o site, não o sobrecarregue nem o use para violar a lei. Se encontrar um problema de segurança, relate pela nossa <security>política de segurança</security>.'
        },
        content: {
          title: 'Conteúdo e licenças',
          list: {
            projects: '<b>Os projetos</b> são open source, cada um sob a licença do seu próprio repositório.',
            site: '<b>Os textos e as fotos do site</b> pertencem a {publicName}, salvo indicação em contrário.',
            brand: '<b>Nosso nome e logos:</b> a <brand>página da marca</brand> traz os arquivos e explica como usá-los.'
          }
        },
        events: {
          title: 'Eventos e o código de conduta',
          p1:
            'Participar dos nossos eventos, online ou presencialmente, significa seguir o nosso <conduct>código de conduta</conduct>. Ele também explica como relatar um problema.'
        },
        shop: {
          title: 'Loja',
          p1:
            'Uma loja está sendo preparada. Quando os pagamentos abrirem, as condições de venda serão publicadas lá antes que qualquer coisa possa ser comprada.'
        },
        warranty: {
          title: 'Sem garantia',
          p1:
            'Fazemos o possível para manter o site correto e funcionando, mas o oferecemos no estado em que se encontra. Horários de eventos, status da porta, dados ao vivo e outras informações podem estar errados ou desatualizados. Nosso software vem com os termos de garantia da sua própria licença.'
        },
        liability: {
          title: 'Responsabilidade',
          p1:
            'Na medida permitida por lei, {publicName} não se responsabiliza por danos decorrentes do uso do site ou da confiança nele. Isso não limita nenhuma responsabilidade que a lei não permita limitar.'
        },
        law: { title: 'Lei aplicável', p1: 'Estes termos são regidos pelas leis da República da Türkiye.' },
        changes: { title: 'Mudanças', p1: 'Podemos atualizar estes termos. Quando isso acontecer, mudaremos esta página e a data no topo.' },
        contact: { title: 'Contato', p1: 'Dúvidas sobre estes termos? Escreva para <mail>{email}</mail>.' }
      }
    }
  },
  give: {
    meta: {
      title: 'Filantropia',
      description: 'Para empresas, fundações e instituições: como apoiar o Happy Hacking Space com salas, hardware, eventos e pessoas.'
    },
    title: 'Filantropia',
    lead: 'Para empresas, fundações e instituições que querem mais pessoas em {city} construindo coisas com computadores.',
    noMoney: {
      label: 'antes de tudo',
      title: 'Não aceitamos doações em dinheiro.',
      body:
        'Nem por transferência, nem por cartão, nem em espécie. O que pedimos no lugar disso é apoio em bens e serviços: uma sala, um notebook, uma conta de buffet que vocês pagam diretamente, uma noite do tempo dos seus engenheiros. Isso mantém a contabilidade simples e todo apoio visível.'
    },
    ledger: {
      title: 'O que recebemos e o que gastamos',
      lead: 'Cada doação e cada lira que a associação gasta, tirados da mesma lista que mantemos para nós mesmos. Ela é atualizada conforme acrescentamos itens.',
      stats: {
        given: 'doados, em bens e em dinheiro',
        spent: 'gastos pela associação',
        items: 'itens no espaço hoje',
        people: 'pessoas e empresas que doaram'
      },
      needed: {
        title: 'Ainda precisamos',
        lead: 'O que está faltando no espaço agora. Se vocês puderem doar algum, escrevam para nós e diremos onde entregar.',
        offer: 'Quero doar',
        subject: 'Posso doar: {item}'
      },
      filters: { all: 'Tudo', given: 'Recebido', spent: 'Gasto' },
      cols: { date: 'Data', item: 'O quê', category: 'Para', from: 'De', value: 'Valor' },
      us: 'A associação',
      noValue: 'sem valor estimado',
      more: 'Ver todos os {count}',
      note: 'Os valores são estimativas em liras turcas. Os apoiadores aparecem com o nome que pediram.',
      categories: {
        utilities: 'Contas e espaço',
        furniture: 'Móveis',
        electronics: 'Eletrônicos e eletrodomésticos',
        education: 'Livros e aprendizado',
        food: 'Comida e bebida',
        support: 'Apoio geral',
        cleaning: 'Limpeza e materiais',
        media: 'Equipamento de mídia',
        programs: 'Competições e programas',
        games: 'Jogos',
        other: 'Outros'
      }
    },
    impact: {
      title: 'O que já existe',
      lead: 'Contado a partir do arquivo de eventos e da organização pública no GitHub, não escrito à mão.',
      since: 'desde {date}',
      events: { label: 'eventos', body: 'Meetups, oficinas, hackathons e AMAs realizados, cada um no arquivo público.' },
      merges: { label: 'pull requests mesclados', body: 'Mudanças feitas por pessoas, sem contar bots, aceitas no nosso código open source.' },
      repos: { label: 'repositórios públicos', body: 'Tudo o que a comunidade constrói é público.' },
      projects: { label: 'ferramentas', body: 'Ferramentas open source em destaque que a comunidade constrói e mantém.' },
      contributors: { label: 'contribuidores', body: 'Pessoas com pelo menos um commit em um repositório público.' },
      volunteers: { label: 'voluntários', body: 'As pessoas que tocam o espaço hoje. Nenhuma delas é paga.' },
      clubs: { label: 'clubes universitários', body: 'Nas universidades Dicle e de Şırnak, além de uma divisão do ensino médio.' }
    },
    ask: {
      title: 'O que pedimos',
      lead: 'Cada um destes vira diretamente algo que as pessoas daqui podem usar. Conte o que vocês podem oferecer e diremos onde se encaixa.',
      items: {
        host: {
          title: 'Espaço',
          body: 'Uma sala, um auditório ou um laboratório por uma noite ou um fim de semana. É o espaço que decide se um evento acontece ou não.'
        },
        hardware: {
          title: 'Hardware',
          body: 'Notebooks para quem não tem, placas de desenvolvimento, impressoras, peças. Emprestado ou doado, continua em uso.'
        },
        events: {
          title: 'Patrocine um evento',
          body: 'Comida, chá, prêmios ou custos de local para um hackathon ou oficina, pagos por vocês diretamente ao fornecedor.'
        },
        people: {
          title: 'Palestrantes e mentores',
          body: 'Um engenheiro ou uma engenheira para dar uma palestra, conduzir uma oficina ou avaliar projetos num hackathon.'
        },
        partner: {
          title: 'Parcerias e apoio em bens e serviços',
          body: 'Programas institucionais, créditos de nuvem, licenças, ou um acordo contínuo com uma universidade ou empresa.'
        }
      }
    },
    where: {
      title: 'Para onde vai',
      body:
        'Para eventos abertos a qualquer pessoa que entre pela porta, e para hardware que acaba nas mãos de quem, de outro jeito, ficaria sem. Não informamos quanto custa realizar um evento: varia demais para dar um número honesto. Pergunte, e diremos do que um evento específico precisa.'
    },
    thanks: {
      title: 'Como agradecemos',
      body: 'Se quiserem, o nome de vocês aparece na página do evento que vocês tornaram possível. É isso que prometemos, e cumprimos.'
    },
    transparency: {
      title: 'Com quem vocês estão lidando',
      body: '{identity} O endereço registrado e os demais dados estão na <a>página legal</a>.',
      open: 'Nosso código, nosso arquivo de eventos e as pessoas que tocam o espaço são todos públicos.'
    },
    contact: {
      title: 'Comece com um e-mail',
      body: 'Escrevam o que têm em mente. Uma pessoa da equipe responde.',
      individuals: 'Quer apoiar como pessoa física? <a>Veja como</a>.'
    },
    supportLink: 'Representa uma empresa ou instituição? <a>Leia nossa página de filantropia</a>.'
  },
  shop: {
    meta: {
      title: 'Loja',
      description: 'Adesivos do Happy Hacking Space. Os pagamentos ainda não estão abertos: pegue os seus num meetup em {city} ou escreva pra gente.'
    },
    title: 'Loja',
    lead: 'Adesivos de {city}, para o seu notebook. Monte um carrinho agora; os pagamentos abrem depois.',
    status: { closed: 'pagamentos: ainda não abertos', open: 'pagamentos: abertos' },
    products: {
      pixelated: 'Pixels, do jeito que a gente gosta.',
      believeIt: 'Para a noite antes da demo.',
      frenz: 'Para as pessoas com quem você hackeia.',
      fanta: 'Uma lata conhecida, nas nossas cores.',
      minecraft: 'Quadradão, como as melhores construções.',
      pack: 'Os cinco adesivos num só pacote.'
    },
    meanwhile: {
      label: 'até os pagamentos abrirem',
      title: 'Pegue os seus agora',
      meetup: { title: 'Num meetup', body: 'Tem adesivos na mesa em todo meetup. Passe lá e pegue alguns.', link: 'Próximos eventos' },
      mail: { title: 'Por e-mail', body: 'Escreva para <mail>{email}</mail> com o que você quer e onde você está. A gente explica como fazer chegar até você.' }
    },
    legal: {
      label: 'antes de abrir o pagamento',
      title: 'Primeiro, a papelada',
      body:
        'Antes que alguém possa pagar, vamos publicar aqui o contrato de venda a distância, o formulário de informações prévias e a política de devolução que a lei exige. Até lá, nada é cobrado.',
      seller: 'Vendedor',
      registry: 'Registro',
      address: 'Endereço',
      email: 'E-mail'
    }
  }
}

export default dict
