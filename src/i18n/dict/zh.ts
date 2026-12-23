import type { PartialDict } from '../server'

const dict: PartialDict = {
  client: {
    nav: {
      events: '活动',
      hackathons: '黑客松',
      workshops: '工作坊',
      amas: 'AMA',
      live: '直播',
      visit: '来访',
      projects: '项目',
      blog: '博客',
      philosophy: '理念',
      culture: '文化',
      stickers: '贴纸',
      shop: '小店',
      clubs: '俱乐部',
      parents: '给家长',
      safety: '安全保障',
      philanthropy: '公益支持',
      privacy: '隐私',
      terms: '条款',
      team: '成员',
      rules: '规则',
      conduct: '行为准则',
      support: '支持我们',
      contact: '联系',
      about: '关于',
      aboutLegal: '关于与法律信息',
      brand: '品牌',
      security: '安全',
      join: '加入',
      home: 'Happy Hacking Space 首页',
      openMenu: '打开菜单',
      closeMenu: '关闭菜单',
      openTerminal: '$ 打开终端',
      language: '语言',
      groups: { happen: '活动', make: '创造', belong: '归属', org: '组织' }
    },
    terminal: {
      label: '终端',
      close: '按 esc 关闭',
      welcome: 'Happy Hacking Space，{city}。输入 `help`。',
      help: {
        snow: '开启或关闭冬季主题',
        theme: '切换主题：main、winter、spring、summer、autumn 或 auto',
        next: '本周有什么活动',
        tools: '我们做的工具，用 `man <tool>` 查看单个',
        rules: '规则，或用 rules n 打开海报',
        log: '大家在 GitHub 上正在做什么，实时',
        ls: '所有页面；用 `open <page>` 前往',
        grep: '搜索活动、文章、项目和成员',
        issues: '任何人都能认领的开放任务',
        join: '加入我们',
        stats: '实时数据',
        fortune: '前人留下的一句话',
        glider: '黑客徽标',
        jazari: '谁最早在这里给机器编程',
        ctf: '本站藏着六个 flag',
        mcp: '把你的 AI 智能体连到本站',
        finger: '在橡树上点亮某个人的叶子',
        fox: '去城门找狐狸'
      },
      log: { empty: '还没有加载到动态，稍后再试。' },
      rules: { missing: '没有规则 {n}。规则从 {first} 到 {last}。' },
      man: {
        missing: '没有 {name} 的手册条目。试试 `tools`。',
        ask: '你想看哪个手册页？试试 `man vt`。',
        name: '名称',
        about: '简介',
        install: '安装',
        source: '源码',
        meaning: '，库尔德语意为“{meaning}”'
      },
      join: { opening: '正在打开 {url}' },
      open: { missing: '没有这个页面：{page}。试试 {pages}。', none: '（无）' },
      date: {
        base60: '{h};{m};{s}，六十进制，巴比伦人的写法。在泥板上看看：'
      },
      grep: {
        usage: '用法：grep <words>，例如 `grep git workshop`。',
        none: '没有匹配“{query}”的结果。',
        down: '搜索暂时不可用。'
      },
      issues: {
        total: '{total} 个开放 issue 还没人认领。新手友好的、最新的排在前面：',
        howTo: '先留言说你在做，然后提交拉取请求。这就是规则 #2。',
        down: 'GitHub 暂时没有响应。'
      },
      mcp: { intro: '把你的智能体连到本站：', then: '然后问它本周有什么活动。' },
      ctf: {
        intro: '本站藏着六个 flag。格式：HHS{...}。已找到 {found}/{total}。',
        hints: {
          '1': '开发者总是开着工具。你也应该这样。',
          '2': '机器人会被告知哪里不能去。读读它们被告知了什么。',
          '3': '问问这个空间开没开门，然后看看正文之外的东西。'
        },
        submit: '用 `submit HHS{...}` 提交。六个都找到了？在聚会上给我们看看。'
      },
      submit: {
        usage: '用法：submit HHS{...}',
        https: 'flag 只能通过 HTTPS 校验。',
        wrong: '不是 flag。继续 hack。',
        all: '正确。{total} 个全找到了。来聚会给我们看看：你赢得了一张贴纸。',
        some: '正确。已找到 {found}/{total}。'
      },
      finger: { usage: '用法：finger <github 用户名>', lighting: '正在橡树上点亮 {login} 的叶子。' },
      whoami: '访客。运行 `join` 来改变这一点。',
      stats: {
        events: '2022 年以来 {n} 场活动',
        merges: '大家合并的 {n} 个拉取请求',
        tools: '{n} 个开源工具',
        stars: '我们的仓库共 {n} 颗星，实时'
      },
      fortunes: {
        torvalds: { quote: '空谈无益，给我看代码。', by: 'Linus Torvalds，2000 年' },
        raymond: { quote: '早发布，常发布。', by: 'Eric S. Raymond，《大教堂与集市》' },
        linusLaw: { quote: '只要眼睛足够多，所有 bug 都无处藏身。', by: 'Linus 定律，由 Eric S. Raymond 命名' },
        kay: { quote: '预测未来的最好方法就是创造它。', by: 'Alan Kay' },
        dijkstra: { quote: '简单是可靠的前提。', by: 'Edsger W. Dijkstra' },
        knuth: { quote: '过早优化是万恶之源。', by: 'Donald Knuth' },
        babylon: { quote: '这就是步骤。', by: '巴比伦泥板上算法的结尾，约公元前 1800 年' },
        mentor: { quote: '我的罪行是好奇。', by: 'The Mentor，Phrack 第 7 期，1986 年' },
        blinkenlights: { quote: 'Zo relaxen und watschen der blinkenlichten.', by: '机房告示牌，1960 年代初' },
        stallman: { quote: '祝你 happy hacking。', by: 'Richard Stallman，谈他创造的这句告别语' }
      },
      glider: {
        about: '康威生命游戏中的滑翔机，2003 年被提议为黑客徽标。',
        moves: '它每四代沿对角线移动一格。在首页的网格上画一个你自己的。',
        link: '/culture#emblem：它的故事，还有一块可以玩的棋盘'
      },
      jazari: {
        line1: 'Ismail al-Jazari 效力于Amed 的阿尔图格王朝宫廷。',
        line2: '他的《精巧机械装置知识之书》于 1206 年在 Amed 完成。',
        line3: '书中讲解了 50 台机器的制作方法。其中一台音乐自动机，',
        line4: '能演奏你用鼓上销钉设定的任何节奏：堪称最早的可编程机器之一。',
        line5: '820 年前的开源，就在这座城市。'
      },
      door: {
        unknown: '门锁暂时没有信号。',
        stale: '门锁最后一次报告为 {state}。之后没有新消息。',
        staleOn: '门锁最后一次报告为 {state}，时间是 {date}。之后没有新消息。',
        open: '门开着：空间里有人。过来吧。',
        closed: '门锁着。现在没人在。'
      },
      fox: '狐狸住在老城的城门口，在每个页面的底部。',
      sudo: '规则 #2 说直接去做。但不是这么做的。',
      notFound: '{cmd}：找不到命令。输入 `help`。'
    },
    oak: {
      flatAria: '一棵由 HHS {weeks} 周长成的橡树：每个项目一根树枝，每个合并的拉取请求一片叶子。',
      now: '现在',
      replay: '回放每一周',
      arrowKeys: '可以用方向键',
      weekAria: '{week} 那一周的橡树',
      nowAria: '现在',
      noEvent: '那一周没有活动。',
      merged: '合并了 {n} 个。',
      findLeaves: '找到你的叶子',
      placeholder: '你的 GitHub 用户名',
      count: {
        leaves: { one: '1 片叶子', other: '{n} 片叶子' },
        people: { one: '1 个人', other: '{n} 个人' },
        pullRequests: { one: '1 个拉取请求', other: '{n} 个拉取请求' },
        projects: { one: '1 个项目', other: '{n} 个项目' }
      },
      repoLeaves: '<repo/>：自 {since} 以来，{people}长出了 {leaves}。它的树枝已点亮。',
      repoEmpty: '{repo} 还没有任何合并。',
      mine: '<login/> 自 {since} 以来在 {repos} 上长出了 {leaves}。它们已点亮。',
      moreRepos: '{repos} 等另外 {n} 个',
      mineEmpty: '{login} 还没有叶子。你的第一个拉取请求被合并的那一周，你的叶子就会发芽。<a>认领一个任务</a>',
      sprouted: '刚刚发芽：{who} {what} {repo}',
      hover: {
        weekOf: '{week} 那一周',
        merge: '{who} 向 {repo} 合并了一个拉取请求。',
        mergeFoot: '一片叶子，一次合并。点击打开项目',
        repo: '自 {since} 以来，{people}合并了 {pullRequests}。',
        repoFoot: '每个项目一根树枝。点击打开',
        year: '今年有 {projects}迎来了第一次合并。每个都是这根大枝上的一根树枝。',
        yearFoot: '每年一根大枝',
        series: '自 {since} 以来 {count} 场聚会。每办一场，树根就长一点。',
        seriesFoot: '每个聚会系列一条树根。点击查看活动',
        acorn: '一颗橡果：一场{kind}。点击打开',
        acornKinds: { workshop: '工作坊', hackathon: '黑客松', event: '讲座或单次活动' },
        wood: '这段木头长于 {week} 那一周',
        woodEmpty: '无论有没有活动，树干每周都会变粗。',
        woodFoot: '距第一场活动已 {n} 周'
      }
    },
    fox: {
      says: {
        open: '门开着。现在空间里有人。',
        locked: '门锁着，所以我在打盹。下次聚会来吧。',
        unknown: '门锁最近没有报告，我不知道里面有没有人。',
        next: '下一场：{title}，{when}。',
        merged: '{who} 向 {repo} 合并了代码。',
        mergedDetail: '{who} 向 {repo} 合并了代码：{detail}。',
        activity: '{who} {what} {repo}。',
        activityDetail: '{who} {what} {repo}：{detail}。',
        moon: '今晚城墙上空：{moon}，亮面 {lit}%。'
      },
      scene: {
        aria: '夜晚的{city}：玄武岩城墙与城门，底格里斯河上的十孔桥，还有今晚的月亮，{moon}。',
        ariaOpen: '夜晚的{city}：玄武岩城墙与城门，底格里斯河上的十孔桥，还有今晚的月亮，{moon}。城门亮着，因为空间的门开着。',
        wake: '叫醒狐狸',
        ask: '问问狐狸发生了什么',
        caption: '今晚的{city}，{moon}'
      },
      moon: {
        newMoon: '新月',
        waxingCrescent: '蛾眉月',
        firstQuarter: '上弦月',
        waxingGibbous: '盈凸月',
        fullMoon: '满月',
        waningGibbous: '亏凸月',
        lastQuarter: '下弦月',
        waningCrescent: '残月'
      },
      rules: {
        zero: "收割之后，田里满是残茬。一只狐狸清出一小块地，一株嫩芽从清好的土里冒了出来。",
        excellent: '一只狐狸走到独自坐着的新人身边，在旁边坐下。',
        doOcracy: '墙上少了一块砖。一只狐狸走过去，没问任何人就把它补上了。',
        owing: '一只狐狸把生命游戏里的一艘飞船穿过棋盘送给一只小狐狸，飞船到达时小狐狸亮了起来。'
      }
    },
    live: {
      line: '<who/> <what/> <repo/>',
      activity: {
        pushed: '推送到',
        mergedPr: '合并了拉取请求至',
        openedPr: '提交了拉取请求至',
        reviewedPr: '审查了拉取请求于',
        openedIssue: '新建了 issue 于',
        closedIssue: '关闭了 issue 于',
        commented: '评论了',
        starred: '星标了',
        forked: 'fork 了',
        released: '发布了',
        created: '创建了'
      },
      ago: { s: '{n} 秒前', m: '{n} 分钟前', h: '{n} 小时前', d: '{n} 天前' },
      span: { s: '{n} 秒', m: '{n} 分钟', h: '{n} 小时', d: '{n} 天' },
      countdownDays: '{n} 天',
      countdown: 'T-{time}',
      spanDays: '{d}天 {h}时 {m}分',
      spanHours: '{h}时 {m}分 {s}秒',
      door: {
        states: { open: '开', closed: '关' },
        openText: '现在空间里有人。',
        closedText: '现在空间里没人。',
        unknownText: '门传感器没有报告。',
        staleText: '门传感器最近没有报告。',
        noSignal: '门：无信号',
        lastSeen: '门：最后状态为{state}',
        lastSeenOn: '门：{day}最后状态为{state}',
        state: '门{state}',
        stateFor: '门{state}，{span}'
      },
      cityTime: '{city} {time}',
      happeningNow: '正在进行',
      happeningNowTitle: '正在进行：{title}',
      nextIn: '{title}，还有 <time/>',
      feedNote: '来自 GitHub 的实时动态，每 30 秒刷新',
      board: {
        cityTime: '{city}时间',
        door: '门',
        doorLastSeen: '门，{day}最后状态为{state}',
        noSignal: '无信号',
        nextEvent: '下一场活动',
        stars: '星标，所有仓库'
      },
      stream: {
        streaming: '正在直播',
        checking: '正在检查直播…',
        offAir: '未直播',
        onAir: '直播中',
        onAirTitle: '直播中：{title}',
        watching: '{n} 人在看',
        started: '开始于 {ago}'
      }
    },
    home: {
      copy: { copy: '复制命令', copied: '已复制', copiedStatus: '已复制到剪贴板' },
      board: { day: '日期', time: '时间', event: '活动', where: '地点', status: '状态' },
      tool: { kurdishFor: '库尔德语意为“{meaning}”' },
      drum: {
        voices: { lowDrum: '低音鼓', highDrum: '高音鼓', harp: '竖琴', flute: '长笛' },
        aria: '一个旋转的销钉鼓，抬起四根杠杆',
        pegs: '销钉：四个声部，十六步',
        peg: '{voice}，第 {step} 步',
        play: '转动鼓',
        stop: '停止鼓',
        clear: '拔掉所有销钉',
        soundNote: '按下后才会出声'
      }
    },
    life: {
      sandbox: {
        patterns: {
          glider: '滑翔机',
          gun: '滑翔机枪',
          rPentomino: 'R 五连块',
          acorn: '橡果'
        },
        notes: {
          glider: '黑客徽标。五个细胞，永远前行。',
          gun: 'Gosper 滑翔机枪，1970 年：第一个被发现会无限增长的图案。每 30 代发射一架滑翔机。',
          rPentomino: '五个细胞，混乱持续 1,103 代。',
          acorn: '七个细胞，需要 5,206 代才稳定下来。'
        },
        status: '第 {gen} 代 / {alive} 个存活',
        board: '生命游戏棋盘，{alive} 个活细胞。点击细胞可切换状态。',
        run: '运行',
        pause: '暂停',
        step: '单步',
        clear: '清空',
        draw: '在棋盘上点击或拖动来绘制。'
      },
      decay: {
        generation: '第 {n} 代',
        alive: '{n} 个细胞存活',
        reseed: '重新播种'
      },
      clock: {
        label: '{h} 时 {m} 分 {s} 秒，六十进制',
        caption:
          '{city}此刻的时间，时、分、秒，按巴比伦书吏写数字的方式书写。零是一个空位：他们的占位符号是后来才有的。'
      }
    },
    events: {
      search: {
        label: '搜索所有活动',
        noHits: '没有活动提到“{q}”。'
      },
      archive: {
        cell: '{titles}，{year} 年第 {week} 周',
        empty: '指向一个亮着的格子。',
        months: { jan: '1月', feb: '2月', mar: '3月', apr: '4月', may: '5月', jun: '6月', jul: '7月', aug: '8月', sep: '9月', oct: '10月', nov: '11月', dec: '12月' }
      }
    },
    misc: {
      snow: {
        started: '下雪吧。',
        stopped: '全站的雪已关闭。输入 `snow` 可以恢复。'
      },
      theme: '主题：{theme}。用 `theme main`、`theme winter`、`theme spring`、`theme summer`、`theme autumn` 或 `theme auto` 切换。',
      newsletter: {
        name: '名字',
        namePlaceholder: '你的名字',
        email: '邮箱',
        submit: '订阅',
        sending: '正在订阅',
        done: '你已在名单上。邮箱里见。',
        failed: '订阅失败。请稍后再试。',
        unavailable: '通讯还没有设置好。',
        rateLimited: '尝试次数太多。请等几分钟。',
        badEmail: '这个邮箱地址看起来不对。',
        noName: '请填写你的名字。',
        emailPlaceholder: "输入你的邮箱",
        note: "随时可退订。我们如何处理你的地址：{privacy}。",
        privacy: "隐私政策"
      },
      video: {
        play: '播放 {title}'
      }
    },
    shop: {
      products: {
        pixelated: '像素风',
        believeIt: '信不信由你',
        frenz: '伙伴们',
        fanta: '芬达，HHS 版',
        minecraft: '我的世界，HHS 版',
        pack: '贴纸套装'
      },
      priceSoon: '价格待定',
      add: '加入购物车',
      addNamed: '把 {name} 加入购物车',
      inCart: '购物车中：{n}',
      cart: {
        title: '购物车',
        empty: '这里还是空的。挑一张贴纸吧。',
        count: '件数：{n}',
        more: '再加一个 {name}',
        less: '减少一个 {name}',
        remove: '移除 {name}',
        max: '每种最多 {n} 个。',
        total: '合计',
        totalLater: '合计金额会在开放付款时确定。',
        clear: '清空购物车',
        added: '已加入 {name}。购物车中共 {n} 件。',
        changed: '{name}：购物车中 {n} 个。',
        removed: '已移除 {name}。',
        cleared: '购物车已清空。'
      },
      checkout: {
        button: '结账',
        sending: '正在结账...',
        paymentsClosed:
          '付款尚未开放。在那之前，你可以<meetup>在聚会上领取贴纸</meetup>，或者写信到 <mail>{email}</mail>，告诉我们购物车里有什么。',
        notPriced: '其中有些商品还没有定价，所以暂时无法在线付款。写信到 {email}，我们会帮你安排。',
        badCart: '无法读取购物车。请清空后重试。',
        unknownItem: '购物车里有商品已经下架。请移除后重试。',
        badQuantity: '每件商品可以订购 1 到 {max} 个。',
        tooManyItems: '一个订单里的商品种类太多了。',
        soldOut: '购物车里有商品已经售罄。请移除后重试。',
        failed: '结账没有开始。请重试，或写信到 {email}。'
      }
    }
  },
  common: {
    voices: "他们自己的话",
    skip: '跳到正文',
    siteDescription: '{city}的一家非营利黑客空间。开源安全工具、活动、黑客松和工作坊，向所有想学习的人开放。',
    footer: {
      identity: '{publicName} 是 {legalName} 的对外名称，这是一家依法注册的非营利协会（{registry}）。',
      sitemap: '网站地图',
      emblem: '黑客徽标',
      signoff: 'Happy hacking.'
    },
    notFound: {
      title: '这个页面消亡了。',
      body: '在生命游戏里，大多数图案都这样结束。曾经在这里的东西被移走了，或者从未存在过。试试终端，或者回到有生命的地方。',
      home: '回到首页',
      terminal: '打开终端',
      error: 'cd: no such file or directory'
    }
  },
  home: {
    status: { today: '今天', tomorrow: '明天', inDays: '{n} 天后' },
    hero: {
      lede: '我们是来自美索不达米亚及周边的黑客，一起 hack。开源，开门，每周都在{city}。',
      join: '加入我们',
      oak: '这棵橡树是 HHS 的 {weeks} 周，从记录中长出来。{merges} 个合并的拉取请求，每一个都是一簇形如<pattern/>的叶子，长在它所属项目的树枝上。每一年是一根大枝，每个聚会系列是一条树根，每场工作坊、黑客松和讲座是落在地上的一颗橡果。把鼠标移到任何东西上看看它是什么。新的合并会在你眼前发芽。'
    },
    departures: {
      title: '每周都有一班出发。',
      lede: '在{city}咖啡馆里的聚会，线上讲座，任何人都能教的工作坊。挑一个，来就行。没人会考你懂什么。',
      all: '自 {year} 年以来的全部 {count} 场活动'
    },
    jazari: {
      kicker: 'Amed，1206 年',
      title: '820 年前，这座城市里有人给一台机器编了程。',
      p1: 'Ismail al-Jazari 效力于Amed 的阿尔图格王朝宫廷。1206 年，他在 Amed 完成了<em>《精巧机械装置知识之书》</em>：五十台机器，每台都附有制作说明。',
      p2: '其中一台是一支自动机乐队。转动的鼓上的销钉抬起杠杆来演奏，所以移动销钉就能改变音乐。它堪称最早的可编程机器之一，而他把原理写了下来，让任何人都能造出来。',
      try: '移动销钉，转动鼓。'
    },
    tools: {
      title: '我们公开地做那些我们当初想用来学习的工具。',
      stars: '我们的仓库共有 <count/> 颗星，实时统计。',
      more: '在 GitHub 查看全部 {count} 个',
      patternHint: '每个图案都以工具的名字为种子生成。鼠标悬停即可运行。',
      agentTitle: '你的智能体也能用。',
      agentBody: '每个工具都以 skill 的形式提供给 Claude Code、Codex 和 Gemini CLI。机器还能读取 <llms/>、<ics/> 和 <spaceapi/>。',
      mcpHint: '第二行把你的智能体连到本站：问它本周有什么活动，或者空间现在开没开。',
      skills: 'skill 如何工作'
    },
    rules: {
      title: '三条规则。其他的都由来的人决定。'
    },
    photos: {
      wall: '所有在 GitHub 上为 Happy Hacking Space 做出贡献的人，围绕着 HHS 的笑脸'
    },
    kinds: {
      title: '除了每周的聚会。',
      hackathons: { label: '黑客松', body: '一个周末，一个来自这座城市的问题。' },
      workshops: { label: '工作坊', body: 'AI、Git、3D 打印、电子，由成员来教。' },
      events: { label: '活动', body: '俱乐部、讲座、聚会和开源日，全部有记录。' },
      amas: { label: 'AMA', body: '我们一直想请教的人，现场回答。' },
      posts: { label: '文章', body: '成员们把做了什么、学到了什么写下来。' }
    },
    cta: {
      title: '来一次就好。',
      body: '这就是全部的申请流程。加入 WhatsApp 社区，了解下一次聚会，然后过来打个招呼。我们就是为新手准备的。',
      join: '加入社区',
      github: '从 GitHub 开始'
    },
    activity: {
      label: '过去 {weeks} 周大家合并了 {total} 个拉取请求',
      day: '{date}：合并 {count} 个',
      caption: '{weeks} 周内大家合并了 {total} 个拉取请求。一个方格，一天。'
    },
    patterns: {
      merge: { name: '滑翔机', meaning: '一个合并的拉取请求。黑客徽标：小小的，一直在前进。' },
      meetup: { name: '闪光灯', meaning: '每周的聚会。周期为二：它总会回来，总在同一个地方。' },
      workshop: { name: '飞船', meaning: '一场工作坊。它把东西带到宇宙的另一边。' },
      hackathon: { name: 'R 五连块', meaning: '一场黑客松。五个细胞，混乱持续 1,103 代。' },
      event: { name: 'π 七连块', meaning: '一场讲座、AMA 或单次活动。它会长成比开始时更大的东西。' }
    }
  },
  culture: {
    metaTitle: '文化',
    metaDescription: '黑客徽标、黑客伦理，以及 Happy Hacking Space 所属的美索不达米亚创造者的悠久传承。',
    title: '黑客文化',
    lead: '黑客空间不是从我们开始的，hack 也不是从计算机开始的。这是我们所站的这条线，以及我们带着的符号。',
    chapters: '章节',
    chapter: '第 {n} 章',
    gliderLabel: '黑客徽标，一架滑翔机',
    lineage: {
      procedure: '巴比伦书吏在泥板上写下一步一步的步骤，并以“这就是步骤。”结尾。',
      jazari: '在 Amed，al-Jazari 完成了一本记录五十台机器及其制作方法的书。',
      hack: '“hacking”一词出现在 MIT 铁路模型技术俱乐部的会议记录里。意思是摆弄、捣鼓。',
      life: '康威的生命游戏发表。其中五个细胞成了滑翔机。',
      ethic: 'Steven Levy 写下了黑客伦理。混沌计算机俱乐部补充了两条关于数据的原则。',
      emblem: 'Eric S. Raymond 提议把滑翔机作为黑客徽标。',
      spaces: '黑客空间设计模式在第 24 届混沌通讯大会上发表。'
    },
    emblem: {
      kicker: '黑客徽标',
      title: '五个细胞，永远前行。',
      p1: '1970 年，Martin Gardner 在<em>《科学美国人》</em>的专栏里介绍了 John Conway 的生命游戏：一个网格，每个细胞根据邻居的数量决定生死。两条规则，没有玩家，无穷的变化。',
      p2: '其中一个形状叫滑翔机，每四代沿对角线移动一格，永不停止。2003 年，Eric S. Raymond 提议把它作为黑客徽标：生命游戏和互联网、Unix 几乎同时诞生，而滑翔机正体现了黑客在这三者身上看到的美。简单的规则，惊人的结果。',
      p3: '它不属于任何人。任何认同这种文化的人都可以用，只有一个条件，是 Raymond 明确说过的：它代表的是建造者，不是入侵者。你可以在我们首页标题的末尾找到它。',
      p4: '运行棋盘。然后加载滑翔机枪，看着这个徽标诞生。'
    },
    jazari: {
      kicker: 'amid，1206 年',
      title: '这座城市的第一台可编程机器。',
      p1: 'Ismail al-Jazari 为Amed 的阿尔图格王朝宫廷效力了大约二十五年。他的<em>《精巧机械装置知识之书》</em>于 1206 年在 Amed 完成。书中描述了五十台机器，从水钟到自动机，每一台都附有说明，让别人也能造出来。',
      p2: '其中一台是一艘载着自动机乐手的船。转动的鼓上的销钉抬起杠杆来演奏，所以移动销钉就能改变节奏。它堪称最早的可编程机器之一。把原理公开出来，是我们最有共鸣的部分。'
    },
    procedure: {
      kicker: '约公元前 1800 年',
      title: '“这就是步骤。”',
      p1: '在底格里斯河和幼发拉底河的下游，巴比伦书吏在泥板上一步一步地用六十进制解题。很多泥板都以同一句话结尾：“这就是步骤。”1972 年，Donald Knuth 把它们解读为算法，也就是写给任何人照着做的通用方法。',
      p2: '六十进制至今还在你的手腕上：六十秒，六十分钟。美索不达米亚写步骤已经写了很久了。'
    },
    hack: {
      kicker: '1955 年',
      title: 'hack 的意思是摆弄。现在也还是。',
      p1: '这个词最早出现在 1955 年 4 月 5 日 MIT 铁路模型技术俱乐部的会议记录里：任何“在电气系统上工作或 hack”的人都应先断电。一个 hack 就是一件聪明又好玩的作品。',
      p2: '这就是我们名字里的意思。我们说 happy hacking，指的是把东西拆开看看它怎么运作，再把它装得更好。Richard Stallman 说“happy hacking”这句告别语是他创造的：祝你 happy hacking。'
    },
    ethic: {
      kicker: '1984 年',
      title: '黑客伦理。',
      p1: 'Steven Levy 写下了第一批黑客所信奉的东西：任何能让你了解世界如何运转的东西，获取都应不受限制；信息应该自由；只凭 hack 评判一个人；计算机可以创造艺术、改变生活。混沌计算机俱乐部补充了两条：不要乱翻别人的数据；公开公共数据，保护私人数据。',
      p2: '我们的<a>三条规则</a>建立在它之上，完整的伦理也列在那里。'
    },
    spaces: {
      kicker: '2007 年',
      title: '黑客空间，作为一种模式。',
      p1: '在柏林举行的第 24 届混沌通讯大会上，Jens Ohlig 和 Lars Weiler 发表了黑客空间设计模式：如何让一个空间可持续、独立、规律，并保持有创造力的混乱。此后世界各地纷纷开设了黑客空间。',
      p2: '“善待彼此”和行动主导制都来自同一个传统，经由 Noisebridge 等空间传承下来。HHS 是{city}的那一个，而<a>每周固定的聚会</a>就是我们坚持的模式。'
    },
    hhs: {
      title: "Happy Hacking Space，在两河之间。",
      p1: "我们的第一场活动于 {year} 年在 {city} 举办。{count} 场活动之后，聚会、工作坊、AMA 和黑客松依然由愿意来动手的人来办。",
      p2: "我们在这条线上的部分，一场接一场，都在<a>关于页面</a>上。下一条，由你来写。"
    },
    eras: {
      tape: { read: "穿孔纸带，左右滑动", chart: "怎么读这些孔", caption: "如果 HHS 在 1955 年就存在，电传打字机会这样宣布聚会：每个字母五个孔。指向纸带就能读出来。纸带在消息之后还在继续，剩下的部分看对照表就够了。" },
      bbs: { dial: "拨号", hangup: "挂断", mute: "静音", caption: "1984 年，你会用调制解调器拨入 HHS。点拨号，然后输入 HELP。", prompt: ">" },
      wiki: { caption: "我们的页面在 2007 年黑客空间维基上会是这个样子。里面的一切都是真的。维基也会保存页面上不显示的东西。" },
      now: { door: "门", open: "开着", closed: "关着", unknown: "没有信号", next: "下一场活动", none: "暂无安排", merges: "本周合并", flag: "今天的 flag 不在页面上。去问门，用每个黑客空间都通用的格式。", caption: "还有今天，实时的。不需要年代。" }
    }
  },
  rules: {
    zero: { title: "pirêze 的生活，没法正直地过", meaning: "「Pirêze hayat doxrî yaşanmaz」pirêze 是收割后留在田里的残茬；在 Amed，这个词也指谎言。", body: "残茬盖着土地时，新的东西长不出来。先把它清掉：说真话，关于代码，关于彼此，也关于这座城市。另外三条规则就立在这片土地上。", read: "阅读这篇文章" },
    items: {
      '1': {
        title: '善待彼此',
        body: '其他一切都建立在这条之上。可以对代码有分歧，但不要针对人。像当初别人帮你那样，去帮助新人。'
      },
      '2': {
        title: '行动主导制',
        body: '想让一件事做成，就去做。修好坏掉的东西、发起项目、组织活动，都不需要任何人批准。但做的时候记住规则 #1。'
      },
      '3': {
        title: '知道就要分享',
        body: '你知道的东西不是用来独占的。去教工作坊，去写 README，去回答你曾经也有过的问题。'
      }
    },
    index: {
      metaTitle: '规则',
      metaDescription: 'Happy Hacking Space 的三条规则，以及它们背后的黑客伦理。',
      title: '三条规则',
      lead: '规则手册故意写得很短。记住这几条，你就知道这里是怎么运作的。',
      ruleLabel: '规则 {n}：',
      poster: '打开海报并打印',
      originTitle: '规则从何而来',
      origin:
        '“善待彼此”和行动主导制，是 Noisebridge 这样的黑客空间多年来的运作方式。它们之下是更古老的黑客伦理：Steven Levy 在 1984 年把它写了下来，混沌计算机俱乐部又补充了两条关于数据的原则，对一个做安全工具的空间来说，这两条更加重要。',
      originLink: '背后的故事'
    },
    ethic: {
      access: '对计算机以及任何可能让你了解世界如何运转的东西的获取，都应是不受限制且彻底的。',
      information: '所有信息都应该是自由的。',
      authority: '不信任权威，提倡去中心化。',
      judged: '评判黑客应看他们的 hack，而不是学历、年龄、种族或地位。',
      art: '你可以在计算机上创造艺术和美。',
      better: '计算机可以让你的生活变得更好。',
      litter: '不要乱翻别人的数据。',
      publicData: '公开公共数据，保护私人数据。'
    },
    poster: {
      metaTitle: '规则 #{n}：{title}',
      kicker: 'Happy Hacking Space，规则',
      tagline: '一个属于黑客、手作者、<br/>探索者的社区空间',
      print: '打印这张海报'
    }
  },
  events: {
    index: {
      metaDescription: 'Happy Hacking Space 在{city}和线上举办的聚会、工作坊和讲座。',
      title: '活动',
      lead: '自 {since} 年以来 {count} 场活动。向所有人开放。时间为{city}时间，UTC+3。',
      subscribe: '+ 在你的日历中订阅',
      departing: '即将出发',
      status: { today: '今天', tomorrow: '明天', inDays: '{n} 天后' },
      archiveTitle: '我们办过的每一场活动',
      archiveLead: '每年一行，每周一格。更亮的格子代表那周有不止一场活动。',
      wall: {
        title: '海报墙',
        lead: '{posters} 张海报宣布了 {events} 场活动。指向一张即可查看；数字表示它宣布了几场活动。'
      },
      glossary: {
        title: '我们常用的词',
        lead: '你会在我们的聊天和帖子里看到这些缩写。',
        items: {
          hhs: '<b>HHS</b>：Happy Hacking Space，也就是我们。',
          weekly: '<b>Weekly</b>：HHS Weekly，我们每周在空间的聚会。',
          hhh: '<b>HHH</b>：Happy Hacker Hour，我们每月在咖啡馆的晚间聚会。',
          at: '<b>@地点</b>：某人现在所在的地方。“@nevada”就是在 {city} 的咖啡馆 Nevada。'
        }
      },
      years: '年份',
      year: {
        summary: '{events}，{oneOffs}',
        summaryWithSeries: '{events}，{oneOffs}，{series}',
        eventsOne: '{n} 场活动',
        eventsOther: '{n} 场活动',
        oneOffs: '{n} 场单次活动',
        series: '{n} 个系列'
      }
    },
    detail: {
      departed: '已于{day}出发',
      canceled: '{day}的已取消',
      departing: '{day}出发',
      seriesNumber: '本活动在档案中的第 {n} 场',
      time: '{year} 年，{start} 至 {end}，{city}时间',
      canceledNote: '这场活动已取消。',
      where: '地点',
      directions: '路线',
      repeats: '重复',
      hostedBy: '主持',
      attend: '加入社区即可参加',
      addToCalendar: '添加到日历',
      next: '看看下一班出发',
      recording: { label: '播放录像', note: '会加载 YouTube 播放器' }
    },
    collection: {
      comingUp: '即将到来',
      past: '往期'
    },
    hackathons: {
      metaDescription: 'Happy Hacking Space 在{city}举办的黑客松和 code jam。',
      title: '黑客松',
      lead: '一个周末，一个来自这座城市的问题，还有一屋子决定动手做出答案的人。文化遗产、交通、code jam。',
      guide: '我们的获胜指南',
      empty: '目前没有安排黑客松。想办一场？这就是规则 #2。',
      partners: {
        title: '与伙伴合办',
        lead: '在{city}设有分站的全球黑客松，与他人共同举办。',
        spaceApps2026: '两天，免费，基于 NASA 的开放数据。一名成员第二年担任本地负责人，HHS 是本地合办方，导师和评委来自社区。',
        spaceApps2025: 'HHS 成员加入组织团队，担任各队导师并出任评委。',
        daydream2025: 'Daydream 的本地分站，面向青少年的全球游戏创作马拉松。24 小时，五款游戏。'
      }
    },
    workshops: {
      metaDescription: 'Happy Hacking Space 的动手工作坊：AI、Git、3D 打印、电子等等。',
      title: '工作坊',
      lead: '面向孩子和女性的 AI、像海盗一样用 Git、3D 打印、像素画、电子实验室。每场工作坊都由先学会的成员来教。知道就要分享。',
      empty: '目前没有安排工作坊。有值得教的东西？来办一场。'
    },
    amas: {
      metaTitle: 'AMA',
      metaDescription: '与社区想要交流的人进行的“问我任何事”问答。',
      title: '问我任何事',
      lead: '我们请来一直想交流的人，整个社区一起来现场提问。',
      empty: '目前没有预约 AMA。下一位该请谁？在社区里告诉我们。'
    }
  },
  visit: {
    metaTitle: '来访',
    metaDescription: '第一次来{city}的 Happy Hacking Space：时间、地点、带什么。',
    title: '你的第一次来访',
    lead: '不用申请，不收费。挑一场活动，来就行，说一声这是你第一次来。会有人带你转转。',
    when: '时间',
    directionsTo: '前往 {place} 的路线',
    fallback: 'HHS Weekly，每周二 19:00。',
    where: '地点',
    directions: '查看路线',
    elsewhere: '有些活动在咖啡馆或线上举行。每个活动页面都写明了地点。',
    bring: {
      label: '带上',
      curiosity: '好奇心。',
      laptop: '有笔记本电脑就带上。没有也照样来。',
      question: '一个困扰你很久的问题。'
    },
    steps: {
      join: { title: '加入社区', body: '所有活动都会在 WhatsApp 社区里发布。' },
      pick: { title: '挑一场活动', body: '周二的 HHS Weekly 是最容易的开始。' },
      show: { title: '来现场', body: '说一声这是你第一次来。路上读读三条规则。' },
      act: { title: '做点什么', body: '修一个 bug，问一个问题，教你会的东西。这就是成员身份。' }
    },
    contact: {
      title: '先联系我们',
      body: '来之前有问题，想做一场讲座，或想带学校团体来：写信到 <a>{email}</a>。'
    }
  },
  blog: {
    index: {
      metaDescription: 'Happy Hacking Space 社区的文章。',
      title: '博客',
      lead: '成员们把做了什么、学到了什么写下来。知道就要分享。',
      newsletterTitle: '通讯',
      newsletterLead: '新文章、近期活动和新发布的东西，大约每月一次。',
      rss: '或者用 <a>RSS</a> 关注。',
      all: '全部',
      topics: '主题',
      topicNames: { security: "安全", ai: "AI 与数据", code: "代码", opensource: "开源", community: "社区", ideas: "想法" },
      search: "搜索文章",
      language: "语言",
      page: "第 {n} 页，共 {total} 页",
      empty: "没有匹配的文章。",
      clear: "清除筛选"
    },
    post: {
      author: "作者",
      topics: "主题",
      published: "发布于",
      minutes: "阅读约 {n} 分钟",
      tree: "目录",
      newer: "较新",
      older: "较早",
      writeTitle: "为博客写作",
      writeBody: "任何人都可以投稿：报告、实验题解、演讲或随笔。在 GitHub 上填写表单，维护者阅读后会在这里发布。",
      writeCta: "投稿"
    },
    philosophy: {
      metaTitle: '理念',
      metaDescription: '我们在 hack、创作和探索的时候状态最好。',
      title: 'Hack。创作。探索。',
      quote: 'Hack 意味着带着玩心去探索可能性的边界。展现出玩味智慧的活动，就有 hack 价值。',
      origin: '这句话的出处'
    }
  },
  media: {
    live: {
      metaTitle: '直播',
      metaDescription: 'Happy Hacking Space 的直播和录像。',
      title: '此刻',
      lead: '这个页面上的一切都会自动更新：门、时钟、下一场活动，还有每一次推送、审查和合并。',
      onAir: '直播中',
      stream: {
        title: 'Happy Hacking Space 直播',
        label: '加载直播',
        note: '会加载 Kick 播放器，它会设置自己的 cookie'
      },
      statusNote: '上方的状态每 30 秒与 Kick 核对一次。未直播时，倒计时会显示下一场活动何时开始。',
      onGithub: 'GitHub 动态',
      recordings: '录像',
      recordingsLead: '社区频道的最新上传，直接来自它的订阅源。',
      subscribe: '在 YouTube 上订阅',
      viewsOne: '{n} 次观看',
      viewsOther: '{n} 次观看',
      short: '短视频',
      from: '来自 {title}'
    },
    stickers: {
      title: '贴纸',
      metaDescription: 'Happy Hacking Space 的贴纸。',
      lead: '聚会上每台笔记本电脑都贴满了这些。来一次，拿几张。鼠标悬停即可揭开。',
      names: {
        pixelated: 'Pixelated',
        believeIt: 'Believe it',
        frenz: 'Frenz',
        fanta: 'Fanta，HHS 版',
        minecraft: 'Minecraft，HHS 版'
      }
    }
  },
  about: {
    meta: {
      title: '关于',
      description: 'Happy Hacking Space 是{city}的一家非营利黑客空间，以及它的由来。'
    },
    header: {
      title: '美索不达米亚黑客的家',
      lead: '在{city}和线上一起做东西的黑客、手作者和探索者。这里说说我们所说的 hack 是什么意思，以及它从何而来。'
    },
    hacking: {
      title: '我们所说的 hack',
      body: '带着玩心去探索可能性的边界。把东西拆开看看它怎么运作，做出没人要求过的东西，再把学到的分享出去。这个词 1955 年起源于一套铁路模型，在这里它依然是这个意思。',
      activities: {
        weekly: 'HHS Weekly，每周二 19:00，在空间里和线上。',
        fridays: 'Open Source Fridays，挑一个项目，把它发布出去。',
        workshops: '关于 Git、Docker、3D 打印、AI 和电子的工作坊。',
        clubs: '读书、游戏、运动、英语和算法竞赛俱乐部。',
        tools: '由成员开发和维护的开源安全工具。'
      }
    },
    lineage: {
      title: '传承',
      hint: '横向滚动。每一条都能打开它的故事。',
      milestones: {
        first: 'Happy Hacking Space 举办了第一场活动。',
        workshop: '第一场工作坊：一位成员教了自己会的东西。',
        ama: '第一场 AMA：我们想请教的人现场回答。',
        hackathon: '第一场黑客松：一个周末，一个来自这座城市的问题。',
        nth: '第 {n} 场活动。'
      },
      next: '下一个',
      continues: '这条线将由你延续。'
    },
    faq: {
      title: '常见问题',
      items: {
        what: {
          q: 'HHS 是什么？',
          a: '一个由美索不达米亚的黑客、手作者和探索者组成、一起动手做东西的非营利社区。{identity}'
        },
        join: {
          q: '怎么加入？',
          a: '加入 WhatsApp 社区，或者来参加一场线下活动。就这样。'
        },
        free: {
          q: '免费吗？',
          a: '是的。加入和大部分活动都是免费的。一些特别的工作坊可能需要你承担材料费。'
        },
        code: {
          q: '我需要会写代码吗？',
          a: '不需要。我们就是为新手准备的。带上好奇心，读读三条规则。'
        },
        run: {
          q: '我可以办活动或发起项目吗？',
          a: '可以。这就是规则 #2，行动主导制：想让事情做成，就去做。规则 #3 说：把你学到的教给别人。'
        }
      },
      more: '还有疑问？<visit>计划第一次来访</visit>，或<join>加入社区</join>。'
    },
    legal: {
      title: '法律身份',
      legalName: '法定名称',
      registry: '注册信息',
      address: '地址',
      email: '邮箱'
    }
  },
  projects: {
    meta: {
      title: '项目',
      description: 'Happy Hacking Space 社区开发的开源安全、OSINT 和 AI 工具。'
    },
    tools: {
      vt: { summary: '在终端里一键启动 DVWA、Juice Shop、WebGoat 等故意留有漏洞的实验环境。' },
      sindoq: {
        meaning: '盒子',
        summary: '一个 API，在 Docker、Podman、gVisor、Firecracker、Kubernetes 或云端运行不可信的 AI 生成代码。'
      },
      gakido: { summary: '一个快速的 Python HTTP 客户端，可在 HTTP/1.1、2 和 3 上模拟真实浏览器。' },
      dit: {
        meaning: '找到了',
        summary: '用机器学习告诉你一个 HTML 页面、表单及其每个字段的用途。'
      },
      funURL: { summary: 'URL 的瑞士军刀：解析、校验、修改、编码、解码和去重。' },
      pirebok: {
        meaning: '女巫',
        summary: '一个引导式对抗模糊测试工具，用进化搜索来演化 payload。'
      },
      metamaska: { summary: '对恶意 payload 进行分类：SQL 注入、XSS、路径遍历和命令注入。' },
      witness: { summary: '采集网页证据并用密码学手段保证其完整性，让你能证明自己看到过。' },
      osmctl: { summary: '在终端里使用 OpenStreetMap：读取、搜索、编辑，并把贡献回馈给地图。' },
      hush: { summary: '藏在 MacBook 刘海里、跟随你声音滚动的隐形提词器。本地运行。' },
      'awesome-hackathon': { summary: '帮你构建、设计并赢得黑客松的工具和资源。' }
    },
    index: {
      lead: '我们做的一切都是开源的。挑一个，读读 issue，提交一个拉取请求。这就是全部的入门流程。',
      patternHint: '每个图案都以工具的名字为种子生成。鼠标悬停即可运行。',
      issues: {
        title: '认领一个任务',
        lead: '{count} 个开放 issue 还没人认领。新手友好的排在前面。先留言说你在做，然后提交拉取请求。'
      },
      repos: {
        title: '所有仓库',
        lead: '{count} 个活跃仓库，按最近推送排序。每个在这里都有一个带 README 的页面。',
        pushed: '推送于 {time}'
      },
      archived: {
        title: '已归档',
        lead: '已完成或暂时搁置。依然可读，依然可 fork。'
      },
      merges: {
        title: '一年的合并',
        recent: '最近合并，来自 {count} 个人',
        byline: '{repo}，作者 @{author}'
      },
      agents: {
        title: '从你的智能体里使用它们',
        lead: '每个工具都以 skill 的形式提供给 Claude Code、Codex 和 Gemini CLI。',
        mcp: '或者把你的智能体连到本站：',
        skills: 'skill 如何工作',
        all: '所有仓库'
      }
    },
    repo: {
      archived: '已归档',
      pushed: '推送于 {time}',
      kurdishFor: '库尔德语意为“{meaning}”',
      oak: '在橡树上看它的树枝',
      contribute: '在 GitHub 上贡献',
      noReadme: '这个仓库还没有 README。写一个就是很好的第一个拉取请求。',
      install: '安装',
      merged: '最近合并',
      noMerges: '还没有合并的拉取请求。你的可能就是第一个。',
      all: '所有项目',
      commits: {
        title: '52 周内 {count} 次提交',
        label: '过去 52 周内 {count} 次提交',
        week: '{count} 次提交',
        start: '一年前',
        end: '本周'
      }
    }
  },
  people: {
    team: {
      meta: {
        title: '成员',
        description: '运营 Happy Hacking Space 的志愿者们，以及所有和他们一起交付的人。'
      },
      title: '由黑客创造，为黑客服务。',
      lead: '我们相信，每个人都能有力量去成为自己希望在身边看到的改变。{count} 位志愿者带领俱乐部、运营空间，让每周二的活动持续下去。',
      photo: 'Happy Hacking Space 团队合影',
      board: {
        title: '理事会与顾问',
        roles: { founder: '创始人兼首席黑客官', cofounder: '联合创始人兼忍者' },
        seat: '你的名字',
        seatRole: '理事会顾问',
        seatAsk: '有兴趣担任顾问？<a>给我们写信。</a>'
      },
      units: {
        hq: { title: '总部', lead: '负责{city}的空间：工具、俱乐部和每周的聚会。' },
        campus: { title: '校园分部', lead: '由学生在自己的大学里运营的俱乐部。' },
        school: { title: 'HHS NextGen', lead: '面向想早点起步的高中生。' }
      },
      teams: {
        openSource: { title: '开源', lead: '维护工具，审阅大家提交的内容。' },
        academy: { title: '学院与俱乐部', lead: '读书、写作、语言和游戏俱乐部，以及让它们持续聚会的人。' },
        career: { title: '职业发展', lead: '简历、面试和第一份工作。' },
        interns: { title: '实习生', lead: '通过实际运营 HHS 的一部分来学习。' },
        dicle: { title: 'HHS Dicle', lead: '迪杰莱大学。' },
        sirnak: { title: 'HHS Şırnak', lead: '舍尔纳克大学。' },
        highschool: { title: '负责人', lead: '' }
      },
      leadsSoon: '负责人即将公布。<a>了解俱乐部</a>',
      community: { title: '社区', lead: '头衔可有可无。下面每个人都交付过东西。' },
      more: '展开阅读',
      less: '收起',
      shippers: {
        title: '所有在这里交付过代码的人',
        lead: '任何在我们的开源项目里有过提交的人。头衔可有可无，提交不可或缺。点一张脸，在橡树上点亮他们的叶子。',
        tipOne: '@{login}：在 {repos} 个项目中提交了 {commits} 次',
        tipOther: '@{login}：在 {repos} 个项目中提交了 {commits} 次'
      },
      alumni: {
        title: '谢谢你们',
        lead: '他们建起了这里的一部分，然后交给了后来的人。'
      },
      outro: '这里没有人是被任命的。每个人都是看到有事需要做，就去做了。这就是规则 #2，而这份名单是开放的。'
    },
    support: {
      meta: {
        title: '支持我们',
        description: '如何支持 Happy Hacking Space：时间、技能、场地和硬件。'
      },
      title: '支持我们',
      lead: '我们目前不接受现金捐赠。让空间运转下去的是时间、技能、场地和硬件，这些我们都乐意接受。',
      ways: {
        teach: { title: '教点什么', body: '办一场工作坊或做一场讲座。我们会的一切，都是这里有人教的。' },
        code: { title: '交付代码', body: '每个工具都是开源的。挑一个 issue，提交一个拉取请求。' },
        host: { title: '接待我们', body: '一个房间、咖啡馆的一角或一个晚上的实验室，活动就是这样办起来的。' },
        hardware: { title: '借出硬件', body: '给没有电脑的人用的笔记本、开发板、打印机、零件。' },
        sponsor: { title: '赞助一场活动', body: '为黑客松或工作坊周末提供茶点、餐食和奖品。' },
        bring: { title: '带人来', body: '把周二的活动告诉一个好奇的人。我们大多数人就是这样来的。' }
      },
      roles: {
        title: '开放职位',
        body: '这里没有带薪职位，目前也没有可以申请的开放职位。这里的每个角色都是志愿的，而且大多数都是因为有人在被要求之前就把事做了。这就是行动主导制。',
        team: '认识这些动手的人'
      },
      institutions: {
        title: '面向机构',
        body: '{identity}合作与资助相关咨询请发送至 <a>{email}</a>。'
      }
    },
    contact: {
      meta: {
        title: '联系',
        description: '联系 Happy Hacking Space 的所有方式。'
      },
      title: '联系',
      lead: '给我们写信，或者在你常用的平台上找到我们。',
      email: {
        title: '邮件',
        body: '讲座、合作、学校参访、媒体。每一封都有人亲自阅读。'
      },
      post: {
        title: '邮寄',
        visit: '不如直接来访'
      },
      groups: {
        talk: '交流',
        watch: '观看和收听',
        follow: '关注',
        build: '动手'
      },
      channels: {
        whatsapp: 'WhatsApp 社区',
        podcast: 'Spotify 上的播客'
      }
    }
  },
  policy: {
    conduct: {
      meta: {
        title: '行为准则',
        description: '在 Happy Hacking Space 我们如何对待彼此，以及如何报告问题。'
      },
      title: '行为准则',
      lead: '简短版本就是规则 #1：善待彼此。完整版本在下面，还有如何报告问题。',
      report: {
        title: '报告问题',
        body: '写信到 <a>{email}</a>，或当面告诉任何一位团队成员。报告会保密处理。'
      },
      rules: '三条规则',
      unavailable: '完整内容暂时无法加载。'
    },
    security: {
      meta: {
        title: '安全',
        description: '如何报告 Happy Hacking Space 项目中的漏洞。'
      },
      title: '报告漏洞',
      lead: '我们做安全工具，所以我们认真对待每一份报告。感谢你先告诉我们。',
      unavailable: '安全策略暂时无法加载。'
    },
    brand: {
      meta: {
        title: '品牌',
        description: 'Happy Hacking Space 的标志、颜色、字体和贴纸。'
      },
      title: '品牌',
      lead: '给任何用 HHS 或为 HHS 做东西的人准备的标志、颜色和字体。随意使用；旗帜请保持黄色。',
      download: '下载全部（.zip）',
      logos: {
        title: '标志',
        flagColor: { label: '旗帜，彩色', download: '下载旗帜，彩色' },
        flagWhite: { label: '旗帜，白色', download: '下载旗帜，白色' },
        wordmarkWhite: { label: '文字标，白色', download: '下载文字标，白色' },
        wordmarkBlack: { label: '文字标，黑色', download: '下载文字标，黑色' }
      },
      alive: {
        title: '旗帜是活的',
        body: '在网页上，旗帜由生命游戏的细胞绘成，会发射滑翔机，也就是黑客徽标。屏幕和动画请用细胞版本；印刷请用矢量旗帜。',
        why: '为什么是滑翔机'
      },
      colors: {
        title: '颜色',
        notes: {
          flag: '唯一的强调色。活细胞、链接、旗帜本身。',
          night: '背景。',
          mortar: '正文，取自{city}玄武岩石块之间的石灰。',
          dust: '次要文字。',
          ash: '标签和元数据。'
        }
      },
      type: {
        title: '字体',
        roles: {
          doto: '展示字体。一款点阵字体，由和生命游戏相同的细胞构成。',
          departure: '标签、时间、终端。',
          geist: '所有你要阅读的文字。'
        }
      },
      stickers: {
        title: '贴纸',
        body: '<a>查看所有贴纸</a>，然后在聚会上拿到实物。'
      }
    }
  },
  clubs: {
    meta: {
      title: '俱乐部',
      description: 'Happy Hacking Space 在迪杰莱大学和舍尔纳克大学的俱乐部，以及如何在你自己的大学或高中创办一个。'
    },
    title: '俱乐部',
    lead: 'Happy Hacking Space 在两所大学设有俱乐部。学生们在自己的校园里聚会，自己办活动，遵守和{city}的空间一样的三条规则。',
    startCta: '创办俱乐部',
    // Labels in each club's file-like header.
    labels: {
      university: '大学',
      city: '城市',
      people: '成员',
      events: '活动'
    },
    list: {
      dicle: { university: '迪杰莱大学', city: '{city}' },
      sirnak: { university: '舍尔纳克大学', city: '舍尔纳克' }
    },
    soon: {
      title: '负责人即将公布',
      body: '在这里读书，想帮忙运营？<a>给我们写信</a>。'
    },
    noEvents: '还没有活动。第一场会列在这里。',
    highSchool: {
      title: '高中也可以',
      body: 'HHS NextGen 把同样的想法带进高中。高中可以像大学一样创办俱乐部。',
      ledBy: '由 {name} 带领。'
    },
    start: {
      title: '在你的学校创办俱乐部',
      lead: '不收费，也没有申请表。你需要几个想动手做东西的人、一个房间和一个固定的时间。',
      steps: {
        friends: {
          title: '找两三个朋友',
          body: '同班同学、实验搭档、别的系的人。俱乐部从几个想一起学习的人开始。'
        },
        write: {
          title: '给我们写信',
          body: '告诉我们你的学校、你是谁、你想做什么：<a>{email}</a>。我们会和你一起商量。想更快得到回复，可以在我们的 <wa>WhatsApp 社区</wa>里问。'
        },
        first: {
          title: '举行第一次聚会',
          body: '订一个房间，带上笔记本电脑，选一样东西来学或来做。规模小没关系。'
        },
        weekly: {
          title: '每周坚持下去',
          body: '每周同一天、同一时间。固定的聚会比盛大的聚会更重要：HHS Weekly 就是这样在每个周二进行的。'
        }
      }
    },
    rules: {
      title: '同样的三条规则',
      lead: '俱乐部是 Happy Hacking Space 的一部分，所以遵循和空间一样的规则。'
    },
    offer: {
      title: '我们能提供什么',
      items: {
        firstEvent: '帮你策划和举办第一场活动。',
        speakers: '来自社区的讲者，为你们做讲座。',
        playbook: '哪些做法对我们有效，哪些没有。',
        stickers: '<a>贴纸</a>。'
      },
      not: '我们不资助俱乐部，也不发放硬件。俱乐部靠它的成员运转。'
    },
    close: {
      title: '下一个是你的学校？',
      body: '写信到 <a>{email}</a>，告诉我们你的学校、你的城市，以及有谁参与。'
    }
  },
  care: {
    parents: {
      meta: {
        title: '给家长',
        description: 'Happy Hacking Space 是什么，年轻人在这里做什么，要花多少钱，以及如何联系运营它的人。'
      },
      title: '给家长',
      lead: '你的孩子想来黑客空间。这里说明那里会发生什么，现场有哪些人，孩子能收获什么，以及你怎样亲自来看看。',
      proof: {
        label: '至今',
        events: '{year} 年以来的活动',
        workshops: '场工作坊和讲座',
        people: '人为我们的开源项目出过力',
        cost: '里拉参与费'
      },
      evening: {
        label: 'hhs 的一个晚上',
        title: '每周聚会是什么样的',
        lead: '每{day}，同一时间，同一地点。一个晚上是这样度过的。',
        steps: {
          arrive: { title: '到场', body: '门开了。新来的人会受到欢迎，也会有人陪着一起坐。' },
          hello: { title: '打个招呼', body: '简短地轮流介绍：你是谁，在做什么。说“还没有”也完全可以。' },
          work: { title: '动手做', body: '大家结对，互相帮忙，做代码、电子或任何感兴趣的东西。' },
          share: { title: '展示成果', body: '愿意的人展示自己做的东西。小东西也算数。' },
          home: { title: '回家', body: '聚会在活动页面上写明的时间结束。' }
        }
      },
      gain: {
        label: '他们能带走什么',
        title: '看得见的能力',
        items: {
          portfolio: { title: '公开的作品集', body: '他们的作品以自己的名字发布在 GitHub 上。大学和雇主能看到他们做出了什么，而不只是学过什么。' },
          speak: { title: '敢于表达', body: '先向一屋子人讲解项目，再主持一场工作坊：害羞的新手就是这样在这里成为老师的。' },
          team: { title: '与人合作', body: '真正的项目意味着代码审查、截止日期，还有帮卡住的人走出来。' },
          network: { title: '可以学习的人', body: '工程师、研究人员和比他们高几届的学生，每周都在同一个房间，就在自己的城市。' }
        }
      },
      visit: {
        title: '第一次陪孩子一起来',
        body: '每次聚会都欢迎家长。坐下来，认识组织者，有什么都可以问。',
        next: '下一次聚会：{when}，{place}',
        none: '下一次聚会将公布在活动页面上。',
        cta: '查看怎么过来',
        write: '或者先给我们写信'
      },
      what: {
        // Small monospace label, lowercase by design
        label: '这是什么',
        title: '一个通过动手做来学习的地方',
        // {identity} is the registered-name sentence from the footer
        body: 'Happy Hacking Space 是{city}的一个社区，成员们喜欢拆开东西、做出新东西，并且互相教学。{identity}',
        hacking: '在这里，hacking 指的是好奇心：弄清楚一样东西是怎么运作的，并做出属于自己的东西。它和闯入别人的系统毫无关系。'
      },
      do: {
        label: '他们做什么',
        title: '年轻人在这里做什么',
        items: {
          weekly: '参加每周的聚会，认识新朋友，做自己好奇的事。',
          workshops: '在动手的工作坊里学习：Git、电子、3D 打印、编程等等。',
          projects: '和别人一起做项目，并以开源形式发布。',
          teach: '把学到的东西教给别人。讲解一样东西，是理解它的最好方法。',
          clubs: '加入读书、游戏、运动、英语或算法竞赛俱乐部。'
        }
      },
      facts: {
        cost: {
          label: '费用',
          value: '免费加入',
          body: '加入和大部分活动都是免费的。一些特别的工作坊可能需要承担材料费。我们不接受金钱捐赠。'
        },
        where: {
          label: '地点',
          value: '公开场所',
          body: '聚会在公共咖啡馆和我们位于{city}的空间举行。有些活动在线上。每个<events>活动页面</events>都写明了确切的地点和时间。'
        },
        who: {
          label: '对象',
          value: '任何好奇的人',
          body: '不需要任何经验。有面向青少年的高中分部，也有面向大学生的<clubs>大学俱乐部</clubs>。'
        }
      },
      people: {
        label: '谁在运营',
        title: '是志愿者，不是雇员',
        body: 'HHS 由社区里的志愿者运营。你可以在<team>成员页面</team>上看到他们是谁，也可以在任何一场活动中和他们交谈。'
      },
      safety: {
        label: '安全',
        title: '基本原则',
        rules: '每个人都遵守同样的规则：',
        conduct: '<conduct>行为准则</conduct>适用于每一场活动和我们的所有线上空间。',
        more: '我们如何保障活动和线上的安全，以及如何报告问题：<safety>安全保障</safety>。'
      },
      contact: {
        title: '和我们聊聊',
        body: '有任何问题请写信到 <a>{email}</a>，或者带孩子来参加一场活动，认识那里的人。'
      },
      faq: {
        title: '常见问题',
        items: {
          cost: {
            q: '需要花钱吗？',
            a: '加入和大部分活动都是免费的。一些特别的工作坊可能需要承担材料费。我们不接受金钱捐赠。'
          },
          experience: {
            q: '我的孩子需要会编程吗？',
            a: '不需要。欢迎初学者，大多数人开始时什么都不会。有好奇心就够了。'
          },
          age: {
            q: '孩子需要多大？',
            a: '把孩子的年龄写信告诉 {email}，我们会告诉你哪些活动适合。青少年有高中分部，大学生有自己的俱乐部。'
          },
          adults: {
            q: '活动现场由谁负责？',
            a: '每场活动都由团队中的志愿组织者负责。随时可以向他们任何一位提问，也可以先在成员页面上认识他们。'
          },
          come: {
            q: '我可以一起来吗？',
            a: '可以。活动是开放的，一起来是亲眼看看这个地方的好办法。'
          },
          where: {
            q: '活动在哪里、什么时候举行？',
            a: '每周的聚会是最容易的开始。每个活动页面都写明确切的地点和时间；有些活动在线上。'
          },
          photos: {
            q: '活动中会拍照吗？',
            a: '会，有些照片会出现在本网站上。任何人都可以写信到 {email}，要求不被拍进照片，或要求删除某张照片。'
          },
          other: {
            q: '我的问题不在这里。',
            a: '写信到 {email}。团队里会有人读到并回复。'
          }
        }
      }
    },
    safety: {
      meta: {
        title: '安全保障',
        description: 'Happy Hacking Space 如何保障活动和线上空间的安全，以及如何报告问题。'
      },
      title: '安全保障',
      lead: '每个人在 HHS 都应该感到安全，无论是线下还是线上。这里说明我们的期望，以及出了问题时该怎么做。',
      report: {
        label: '报告问题',
        body: '写信到 <a>{email}</a>，或在活动现场告诉组织者。你不需要证据，也不需要确定。'
      },
      principles: {
        label: '原则',
        title: '我们的期望',
        rules: '同样的规则处处适用：',
        conduct: '我们的<conduct>行为准则</conduct>写明了哪些行为不可接受。它适用于每一场活动和每一个线上空间。'
      },
      events: {
        label: '活动现场',
        title: '线下',
        items: {
          public: '聚会在公共场所举行：咖啡馆和我们位于{city}的空间。每个活动页面都写明确切的地点和时间。',
          open: '活动是开放的。欢迎家长、朋友和第一次来的人来看看。',
          organizers: '如果感觉有什么不对，马上告诉组织者。',
          leave: '你随时可以走开或离开。没有人必须待在自己不喜欢的情境里。'
        }
      },
      online: {
        label: '线上',
        title: '在我们的线上空间',
        body: '社区在 <whatsapp>WhatsApp</whatsapp> 和 <discord>Discord</discord> 上交流。行为准则在那里和在现场一样适用。',
        items: {
          personal: '谨慎对待个人信息：你的住址、电话号码或学校。只分享你愿意分享的。',
          dm: '如果有人私信你，让你感到不舒服，你可以不再回复，并告诉我们。',
          report: '报告线上的问题也是一样：写信给我们，可以的话附上截图。'
        }
      },
      photos: {
        label: '照片与隐私',
        title: '照片',
        body: '我们会在活动中拍照，有些照片会出现在本网站上。如果你不想出现在照片里，告诉拍照的人。如需删除某张照片，请写信到 <a>{email}</a>。详见<privacy>隐私政策</privacy>。'
      },
      after: {
        label: '报告之后',
        title: '接下来会怎样',
        items: {
          read: '我们会阅读每一份报告。',
          decide: '运营空间的人会依据行为准则决定如何处理，从一次谈话到请某人离开。',
          ask: '如果你想知道报告的处理结果，可以问我们。'
        }
      },
      software: '在我们的某个项目里发现了漏洞？那是另一回事：请看<security>安全政策</security>。',
      contacts: {
        label: '联系方式',
        email: '电子邮件',
        event: '在活动现场',
        eventBody: '任何一位组织者',
        online: '线上',
        onlineBody: '私信组织者，或给我们发邮件'
      }
    }
  },
  legal: {
    shared: {
      updated: '最后更新于 {date}',
      contents: '本页内容',
      note: {
        title: '通俗说明',
        body: '这是一份通俗易懂的版本。具有法律约束力的版本将随后发布。有疑问？请写信到 <mail>{email}</mail>。'
      }
    },
    privacy: {
      meta: {
        title: '隐私',
        description: 'Happy Hacking Space 网站如何处理你的数据，以及你依据数据保护法（KVKK）享有的权利。'
      },
      title: '隐私',
      lead: '浏览整个网站都不需要账户，我们也不追踪任何人。下面准确列出网站确实会处理的内容。',
      sections: {
        controller: {
          title: '我们是谁',
          p1: '{publicName} 是 {legalName} 的对外名称，这是一家依法注册的非营利协会（{registry}）。依据《个人数据保护法》（KVKK，第 6698 号法律），该协会是本网站的数据控制者。',
          p2: '地址：{address}。电子邮件：<mail>{email}</mail>。'
        },
        collect: {
          title: '我们收集什么，以及为什么',
          p1: '浏览本网站不需要你提供任何信息。以下是网站处理的全部内容：',
          list: {
            newsletter:
              '<b>通讯。</b>如果你订阅，我们会把你填写的姓名和电子邮件地址发送给 Loops（为我们发送通讯的服务），并标记为网站订阅。我们只用它们给你发送通讯。对于 Gmail 地址，我们会先去掉其中的点和“+”标签，以免同一个收件箱多次订阅。这以你的同意为依据，你可以随时撤回。',
            spam: '<b>防垃圾信息。</b>提交订阅表单时，我们的服务器会在内存中保留你的 IP 地址约十分钟，以限制同一地址在这段时间内最多订阅三次。它不会被写入磁盘，也不会被共享。表单还有一个隐藏字段，并记录表单打开了多久，用来识别机器人；这两者都不会被存储。',
            logs: '<b>请求日志。</b>你打开的每个页面都会经过我们的托管服务商，其服务器会记录技术细节，例如你的 IP 地址、请求的地址、时间和你的浏览器。这些信息用于运行和保护网站。你在网站上输入的搜索内容和其他请求一样发送到我们自己的服务器；我们不会存储它们。',
            language:
              '<b>语言。</b>你的浏览器会告诉每个网站你偏好哪些语言。你第一次访问时，我们据此用你的语言显示网站，并且不会存储这一信息。',
            email: '<b>来信。</b>如果你写信给我们，我们会收到你发送的内容，并用它来回复你。',
            people:
              '<b>网站上的人。</b>成员页面展示团队成员的姓名和照片，活动页面可能展示我们活动中的照片，动态信息流展示为我们项目做出贡献的人的公开 GitHub 用户名。如果你出现在某处并希望修改或删除，请写信给我们。'
          }
        },
        storage: {
          title: 'Cookie 与浏览器存储',
          p1: '本网站设置一个 cookie 和一个浏览器存储项。两者都只是为了让网站正常运作，都不会追踪你。',
          list: {
            lang: '<code>hhs-lang</code>（cookie）：仅在你通过语言选择器选择语言时设置，让网站记住你的选择。它保存一个语言代码，一年后过期。',
            ctf: '<code>hhs-ctf</code>（本地存储）：如果你玩隐藏的夺旗游戏，它会记住你找到了哪些旗子。它永远不会离开你的浏览器。'
          }
        },
        never: {
          title: '我们不做的事',
          list: {
            tracking: '没有分析工具、追踪像素或广告脚本。',
            ads: '没有广告，也不会把你的数据出售或出租给任何人。',
            profiling: '不做用户画像，也不对你做任何自动化决策。',
            fonts: '不使用外部字体或脚本服务：字体由本网站提供。'
          }
        },
        thirdParties: {
          title: '第三方',
          p1: '少数功能涉及其他服务。每当你的浏览器从其他服务加载内容时，该服务会看到你的 IP 地址和浏览器信息，并依据它自己的隐私政策处理。',
          list: {
            loops:
              '<b>Loops</b> 存储通讯订阅者并发送通讯。它位于境外，因此订阅会把你的姓名和电子邮件地址传输到境外。',
            hosting: '<b>我们的托管服务商</b>提供网站服务，并保存上文所述的请求日志。',
            youtube:
              '<b>YouTube。</b>直播页面和活动页面上的录像只有在你按下播放后，才会以 YouTube 的增强隐私模式（youtube-nocookie.com）加载播放器。在那之前，缩略图通过我们自己的服务器提供，你的浏览器不会联系 YouTube。',
            kick: '<b>Kick。</b>直播播放器只有在你按下播放后才会加载。',
            github:
              '<b>GitHub。</b>我们展示的所有来自 GitHub 的内容（包括头像）都由我们的服务器获取，所以你浏览本网站时，你的浏览器不会联系 GitHub。',
            links: '<b>链接</b>指向其他网站，例如 GitHub、WhatsApp 或社交网络，只有在你点击时才会让你连接到它们。'
          }
        },
        retention: {
          title: '我们保存多久',
          list: {
            newsletter: '<b>通讯：</b>直到你退订为止，可以通过任何一期通讯中的链接或写信给我们退订。之后我们会把你从名单中删除。',
            spam: '<b>用于防垃圾信息的 IP 地址：</b>约十分钟，仅保存在内存中。',
            logs: '<b>请求日志：</b>保存期限以我们的托管服务商的保存期限为准。',
            storage: '<b>Cookie 和本地存储：</b>保存在你自己的浏览器中，直到过期或被你清除。'
          }
        },
        rights: {
          title: '你的权利',
          p1: 'KVKK 第 11 条赋予你以下权利：',
          list: {
            learn: '了解我们是否处理与你有关的个人数据；',
            info: '如果处理，要求获得相关信息；',
            purpose: '了解处理的目的，以及数据是否按该目的使用；',
            recipients: '知悉数据被传输给哪些境内或境外的第三方；',
            correct: '在数据不完整或有误时要求更正；',
            erase: '在第 7 条规定的条件下要求删除或销毁数据；',
            notify: '要求将上述更正和删除通知接收过数据的第三方；',
            object: '对完全基于自动化分析而产生的、对你不利的结果提出异议；',
            compensation: '因数据被非法处理而遭受损害时，要求赔偿。'
          },
          p2: '如需行使上述任何权利，请写信到 <mail>{email}</mail>，或寄信到上述地址。请说明你是谁以及你的请求内容。KVKK 要求我们在 30 天内答复，原则上免费。',
          p3: '如果你对我们的答复不满意，可以向个人数据保护委员会（Kişisel Verileri Koruma Kurulu）投诉。'
        },
        children: {
          title: '儿童',
          p1: '我们的活动既向成年人开放，也向青少年开放。网站本身不会从任何人（无论年龄大小）那里收集任何信息，除非他们订阅通讯。如果你是家长或监护人，并认为你的孩子未经你同意订阅了通讯，请写信给我们，我们会删除该地址。'
        },
        changes: {
          title: '变更',
          p1: '当网站处理数据的方式发生变化时，我们会更新本页及顶部的日期。'
        }
      }
    },
    terms: {
      meta: {
        title: '条款',
        description: '使用 Happy Hacking Space 网站的条款：内容、许可证、活动、小店和责任。'
      },
      title: '条款',
      lead: '使用本网站的规则，简短，用平实的语言写成。',
      sections: {
        operator: {
          title: '谁在运营本网站',
          p1: '本网站由 {legalName} 运营，这是一家依法注册的非营利协会（{registry}），对外名称为 {publicName}。',
          p2: '地址：{address}。电子邮件：<mail>{email}</mail>。'
        },
        use: {
          title: '使用本网站',
          p1: '本网站免费使用，无需账户。欢迎阅读、分享链接，以及使用它的订阅源、日历和机器可读接口。',
          p2: '请不要攻击本网站、使其过载，或利用它从事违法行为。如果你发现安全问题，请按照我们的<security>安全政策</security>报告。'
        },
        content: {
          title: '内容与许可证',
          list: {
            projects: '<b>项目</b>都是开源的，各自采用其代码仓库中的许可证。',
            site: '<b>网站文字和照片</b>归 {publicName} 所有，另有说明的除外。',
            brand: '<b>我们的名称和标志：</b>见<brand>品牌页面</brand>，那里也说明了如何使用。'
          }
        },
        events: {
          title: '活动与行为准则',
          p1: '参加我们的活动，无论线上还是线下，都意味着遵守我们的<conduct>行为准则</conduct>。其中也说明了如何报告问题。'
        },
        shop: {
          title: '小店',
          p1: '小店正在筹备中。开放付款时，销售条款会先在那里公布，之后才能购买任何东西。'
        },
        warranty: {
          title: '不提供担保',
          p1: '我们尽力保证网站准确并正常运行，但按现状提供。活动时间、门的状态、实时数据和其他信息可能有误或过时。我们的软件按其自身许可证中的担保条款提供。'
        },
        liability: {
          title: '责任',
          p1: '在法律允许的范围内，{publicName} 不对因使用或依赖本网站而产生的损害承担责任。这不限制法律不允许限制的任何责任。'
        },
        law: {
          title: '适用法律',
          p1: '本条款受土耳其共和国法律管辖。'
        },
        changes: {
          title: '变更',
          p1: '我们可能会更新本条款。更新时，我们会修改本页及顶部的日期。'
        },
        contact: {
          title: '联系',
          p1: '对本条款有疑问？请写信到 <mail>{email}</mail>。'
        }
      }
    }
  },
  give: {
    meta: {
      title: '公益支持',
      description: '面向企业、基金会和机构：如何通过场地、硬件、活动和人员支持 Happy Hacking Space。'
    },
    title: '公益支持',
    lead: '面向希望{city}有更多人用计算机创造东西的企业、基金会和机构。',
    noMoney: {
      label: '首先',
      title: '我们不接受金钱捐赠。',
      body: '不接受转账，不接受刷卡，也不接受现金。我们希望得到的是实物支持：一个房间、一台笔记本电脑、一笔由你直接支付的餐饮账单、你的工程师的一个晚上。这让账目保持简单，也让每一份支持都清晰可见。'
    },
    ledger: {
      title: '我们收到了什么，又花了什么',
      lead: '每一份捐赠，以及协会花出的每一里拉，都来自我们自己记账用的同一份清单。我们一更新，这里就会更新。',
      stats: {
        given: '收到的物品与资金',
        spent: '协会支出',
        items: '件物品如今在空间里',
        people: '捐赠的个人和企业'
      },
      needed: {
        title: '仍然需要',
        lead: '空间目前缺少的东西。如果你能提供其中一样，请写信给我们，我们会告诉你送到哪里。',
        offer: '我能提供',
        subject: '我可以提供：{item}'
      },
      filters: { all: '全部', given: '收到', spent: '支出' },
      cols: { date: '日期', item: '物品', category: '用途', from: '来自', value: '价值' },
      us: '协会',
      noValue: '未估价',
      more: '显示全部 {count} 条',
      note: '价值为以土耳其里拉计的估算。支持者的名称按其本人意愿显示。',
      categories: {
        utilities: '水电与场地',
        furniture: '家具',
        electronics: '电子产品与电器',
        education: '书籍与学习',
        food: '食物与饮料',
        support: '一般支持',
        cleaning: '清洁与耗材',
        media: '媒体设备',
        programs: '比赛与项目',
        games: '游戏',
        other: '其他'
      }
    },
    impact: {
      title: '已经有的成果',
      lead: '数据来自活动档案和公开的 GitHub 组织，不是手写的。',
      since: '自 {date} 起',
      events: { label: '活动', body: '举办过的聚会、工作坊、黑客松和 AMA，每一场都在公开档案里。' },
      merges: { label: '合并的拉取请求', body: '由人（不含机器人）提交、被我们的开源代码接受的改动。' },
      repos: { label: '公开仓库', body: '社区做的一切都是公开的。' },
      projects: { label: '工具', body: '社区开发和维护的精选开源工具。' },
      contributors: { label: '贡献者', body: '在公开仓库中至少有一次提交的人。' },
      volunteers: { label: '志愿者', body: '如今运营这个空间的人。他们都没有报酬。' },
      clubs: { label: '大学俱乐部', body: '在迪杰莱大学和舍尔纳克大学，另有一个高中分部。' }
    },
    ask: {
      title: '我们需要什么',
      lead: '以下每一项都会直接变成这里的人能用上的东西。告诉我们你能提供什么，我们会告诉你它适合用在哪里。',
      items: {
        host: { title: '提供场地', body: '一个晚上或一个周末的房间、礼堂或实验室。有没有场地，决定了一场活动能不能办起来。' },
        hardware: { title: '硬件', body: '给没有电脑的人用的笔记本、开发板、打印机、零件。无论是借出还是赠送，它都会一直有人用。' },
        events: { title: '赞助一场活动', body: '黑客松或工作坊的餐食、茶点、奖品或场地费用，由你直接支付给供应商。' },
        people: { title: '讲者与导师', body: '一位工程师来做讲座、带工作坊，或在黑客松上评审项目。' },
        partner: { title: '合作与实物资助', body: '机构项目、云服务额度、软件许可证，或与大学或企业的长期合作安排。' }
      }
    },
    where: {
      title: '支持用在哪里',
      body: '用在向任何走进来的人开放的活动上，也用在会交到原本得不到它的人手里的硬件上。我们不给出一场活动的运营成本：差异太大，给不出一个诚实的数字。问我们，我们会告诉你某一场具体活动需要什么。'
    },
    thanks: {
      title: '我们如何致谢',
      body: '如果你愿意，你的名字会出现在你促成的那场活动的页面上。这是我们的承诺，我们说到做到。'
    },
    transparency: {
      title: '你在和谁打交道',
      // {identity} is the registered-name sentence from the footer
      body: '{identity}注册地址和详细信息见<a>法律信息页面</a>。',
      open: '我们的代码、活动档案和运营空间的人都是公开的。'
    },
    contact: {
      title: '从一封邮件开始',
      body: '写下你的想法。团队里会有一个真人回复你。',
      individuals: '以个人身份支持？<a>看看怎么做</a>。'
    },
    supportLink: '代表企业或机构？<a>请阅读我们的公益支持页面</a>。'
  },
  shop: {
    meta: {
      title: '小店',
      description: 'Happy Hacking Space 贴纸。付款尚未开放：可以在{city}的聚会上领取，或写信给我们。'
    },
    title: '小店',
    lead: '来自{city}的贴纸，贴在你的笔记本电脑上。现在就可以装满购物车；付款稍后开放。',
    status: {
      closed: '付款：尚未开放',
      open: '付款：已开放'
    },
    products: {
      pixelated: '像素，就是我们喜欢的样子。',
      believeIt: '献给演示前的那一夜。',
      frenz: '献给和你一起 hack 的人。',
      fanta: '熟悉的罐子，换上我们的颜色。',
      minecraft: '方方正正，就像最棒的建筑。',
      pack: '五张贴纸，一套装齐。'
    },
    meanwhile: {
      label: '付款开放之前',
      title: '现在就拿到',
      meetup: {
        title: '在聚会上',
        body: '每次聚会的桌上都有贴纸。过来拿几张吧。',
        link: '近期活动'
      },
      mail: {
        title: '通过邮件',
        body: '写信到 <mail>{email}</mail>，告诉我们你想要什么、你在哪里。我们会告诉你怎么拿到。'
      }
    },
    legal: {
      label: '结账开放之前',
      title: '先把手续办好',
      body: '在任何人付款之前，我们会在这里公布法律要求的远程销售合同、预先信息表和退货政策。在那之前不会收取任何费用。',
      seller: '卖方',
      registry: '注册信息',
      address: '地址',
      email: '电子邮件'
    }
  }
}

export default dict
