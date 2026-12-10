import type { PartialDict } from '../server'

const dict: PartialDict = {
  client: {
    nav: {
      events: 'イベント',
      hackathons: 'ハッカソン',
      workshops: 'ワークショップ',
      amas: 'AMA',
      live: 'ライブ',
      visit: '来訪',
      projects: 'プロジェクト',
      blog: 'ブログ',
      philosophy: '理念',
      culture: 'カルチャー',
      stickers: 'ステッカー',
      team: 'メンバー',
      rules: 'ルール',
      conduct: '行動規範',
      support: '支援',
      contact: 'お問い合わせ',
      about: '概要',
      aboutLegal: '概要と法的情報',
      brand: 'ブランド',
      security: 'セキュリティ',
      join: '参加する',
      home: 'Happy Hacking Space ホーム',
      openMenu: 'メニューを開く',
      closeMenu: 'メニューを閉じる',
      openTerminal: '$ ターミナルを開く',
      language: '言語',
      groups: { happen: '催し', make: 'つくる', belong: 'つながる', org: '団体' }
    },
    terminal: {
      label: 'ターミナル',
      close: 'esc で閉じる',
      welcome: 'Happy Hacking Space、{city}。`help` と入力。',
      help: {
        next: '今週の予定',
        tools: '私たちが作るツール。個別は `man <tool>`',
        rules: '3つのルール。open poster n でポスター',
        log: 'GitHub でのみんなの動き、リアルタイム',
        ls: '全ページ。`open <page>` で移動',
        grep: 'イベント、記事、プロジェクト、人を検索',
        issues: '誰でも取り組めるオープンなタスク',
        join: '参加する',
        stats: '数字、リアルタイム',
        fortune: '先人の一言',
        glider: 'ハッカーエンブレム',
        jazari: 'ここで最初に機械をプログラムした人',
        ctf: 'このサイトには 3 つのフラグが隠れている',
        mcp: 'AI エージェントをこのサイトにつなぐ',
        finger: 'オークで一人の葉を光らせる',
        fox: '門のキツネを探す'
      },
      log: { empty: 'アクティビティをまだ読み込めていない。少ししてから再試行。' },
      man: {
        missing: '{name} のマニュアルはない。`tools` を試して。',
        ask: 'どのマニュアルページ？ `man vt` を試して。',
        name: '名前',
        about: '概要',
        install: 'インストール',
        source: 'ソース',
        meaning: '、クルド語で「{meaning}」'
      },
      join: { opening: '{url} を開いています' },
      open: { missing: 'そのページはない：{page}。{pages} を試して。', none: '（なし）' },
      date: {
        base60: '{h};{m};{s}、60進法、バビロンの書き方。粘土板で見る：'
      },
      grep: {
        usage: '使い方：grep <words>。例：`grep git workshop`。',
        none: '「{query}」に一致するものはない。',
        down: '検索は今使えない。'
      },
      issues: {
        total: '誰も手をつけていないオープンな issue が {total} 件。初心者向けの新しいものから：',
        howTo: '取り組むとコメントしてから、プルリクエストを出す。それがルール #2。',
        down: 'GitHub が今応答していない。'
      },
      mcp: { intro: 'エージェントをこのサイトにつなぐ：', then: 'それから今週の予定を聞いてみて。' },
      ctf: {
        intro: 'このサイトには 3 つのフラグが隠れている。形式：HHS{...}。{found}/{total} 発見。',
        hints: {
          '1': '開発者はいつもツールを開いている。あなたもそうしよう。',
          '2': 'ロボットは行ってはいけない場所を教えられている。何を教えられているか読もう。',
          '3': 'スペースが開いているか聞いて、本文の外を見よう。'
        },
        submit: '`submit HHS{...}` で提出。3 つ全部見つけた？ ミートアップで見せて。'
      },
      submit: {
        usage: '使い方：submit HHS{...}',
        https: 'フラグは HTTPS でしか確認できない。',
        wrong: 'フラグではない。ハックを続けて。',
        all: '正解。{total} 個すべて見つけた。ミートアップで見せに来て。ステッカーをどうぞ。',
        some: '正解。{found}/{total} 発見。'
      },
      finger: { usage: '使い方：finger <github ログイン名>', lighting: 'オークで {login} の葉を光らせています。' },
      whoami: 'ゲスト。`join` で変えよう。',
      stats: {
        events: '2022 年から {n} 回のイベント',
        merges: 'みんながマージした {n} 件のプルリクエスト',
        tools: '{n} 個のオープンソースツール',
        stars: 'リポジトリ全体で {n} スター、リアルタイム'
      },
      fortunes: {
        torvalds: { quote: '口で言うのは簡単だ。コードを見せてくれ。', by: 'Linus Torvalds、2000 年' },
        raymond: { quote: '早めにリリースし、頻繁にリリースせよ。', by: 'Eric S. Raymond『伽藍とバザール』' },
        linusLaw: { quote: '目玉の数さえ十分あれば、どんなバグも深刻ではない。', by: 'Eric S. Raymond が名付けたリーナスの法則' },
        kay: { quote: '未来を予測する最善の方法は、それを発明することだ。', by: 'Alan Kay' },
        dijkstra: { quote: '単純さは信頼性の前提条件である。', by: 'Edsger W. Dijkstra' },
        knuth: { quote: '早すぎる最適化は諸悪の根源である。', by: 'Donald Knuth' },
        babylon: { quote: 'これが手順である。', by: 'バビロニアの粘土板がアルゴリズムを締めくくる言葉、紀元前 1800 年頃' },
        mentor: { quote: '私の罪は好奇心だ。', by: 'The Mentor、Phrack 第 7 号、1986 年' },
        blinkenlights: { quote: 'Zo relaxen und watschen der blinkenlichten.', by: 'コンピュータ室の貼り紙、1960 年代初め' },
        stallman: { quote: 'よいハッキングを。', by: 'Richard Stallman、自ら考えた別れの挨拶について' }
      },
      glider: {
        about: 'コンウェイのライフゲームのグライダー。2003 年にハッカーエンブレムとして提案された。',
        moves: '4 世代ごとに斜めに 1 マス進む。ホームページのグリッドに自分のものを描いてみよう。',
        link: '/culture#emblem：その物語と、遊べるボード'
      },
      jazari: {
        line1: 'Ismail al-Jazari はディヤル・バクルのアルトゥク朝の宮廷に仕えた。',
        line2: '『巧妙な機械装置の知識の書』は 1206 年に Amid で完成した。',
        line3: '50 台の機械の作り方を解説している。その一つ、音楽オートマタは、',
        line4: 'ドラムのペグで決めたリズムを何でも演奏した。最初期のプログラム可能な機械の一つだ。',
        line5: '820 年前のオープンソース、この街で。'
      },
      door: {
        unknown: '今はドアロックからの信号がない。',
        stale: 'ロックの最後の報告は {state}。それ以降の更新はない。',
        staleOn: 'ロックの最後の報告は {date} の {state}。それ以降の更新はない。',
        open: 'ドアは開いている。スペースに誰かいる。どうぞ。',
        closed: 'ドアは施錠中。今は誰もいない。'
      },
      fox: 'キツネは旧市街の門に住んでいる。どのページの一番下にもいる。',
      sudo: 'ルール #2 は「とにかくやれ」。でも、そういう意味じゃない。',
      notFound: '{cmd}: コマンドが見つからない。`help` と入力。'
    },
    oak: {
      flatAria: 'HHS の {weeks} 週間から育ったオーク。プロジェクトごとに枝が 1 本、マージされたプルリクエストごとに葉が 1 枚。',
      now: '現在',
      replay: '週ごとに再生',
      arrowKeys: '矢印キーも使えます',
      weekAria: '{week} の週のオーク',
      nowAria: '現在',
      noEvent: 'その週はイベントなし。',
      merged: '{n} 件マージ。',
      findLeaves: '自分の葉を探す',
      placeholder: 'GitHub ユーザー名',
      count: {
        leaves: { one: '葉 1 枚', other: '葉 {n} 枚' },
        people: { one: '1 人', other: '{n} 人' },
        pullRequests: { one: 'プルリクエスト 1 件', other: 'プルリクエスト {n} 件' },
        projects: { one: '1 プロジェクト', other: '{n} プロジェクト' }
      },
      repoLeaves: '<repo/>：{since} から {people}が{leaves}を茂らせました。その枝が光っています。',
      repoEmpty: '{repo} にはまだマージがありません。',
      mine: '<login/> は {since} から {repos} で{leaves}を茂らせました。光っているのがそれです。',
      moreRepos: '{repos} ほか {n} 件',
      mineEmpty: '{login} の葉はまだありません。最初のプルリクエストがマージされた週に芽が出ます。<a>何か手をつけてみる</a>',
      sprouted: '芽が出たばかり：{who} {what} {repo}',
      hover: {
        weekOf: '{week} の週',
        merge: '{who} が {repo} にプルリクエストをマージしました。',
        mergeFoot: '葉 1 枚がマージ 1 回。クリックでプロジェクトを開く',
        repo: '{since} から {people}が{pullRequests}をマージ。',
        repoFoot: 'プロジェクトごとに枝 1 本。クリックで開く',
        year: '今年初めてマージされたのは {projects}。それぞれがこの大枝から伸びる枝です。',
        yearFoot: '1 年ごとに大枝 1 本',
        series: '{since} から {count} 回のミートアップ。開くたびに根が少し伸びます。',
        seriesFoot: 'ミートアップのシリーズごとに根 1 本。クリックでイベントへ',
        acorn: 'どんぐり：{kind}。クリックで開く',
        acornKinds: { workshop: 'ワークショップ', hackathon: 'ハッカソン', event: 'トークや単発イベント' },
        wood: 'この部分は {week} の週に育ちました',
        woodEmpty: 'イベントがあってもなくても、幹は毎週太くなります。',
        woodFoot: '最初のイベントから {n} 週'
      }
    },
    fox: {
      says: {
        open: 'ドアが開いてるよ。今スペースに誰かいる。',
        locked: 'ドアは閉まってるから昼寝中。次のミートアップにおいで。',
        unknown: '最近ロックから報告がないから、誰かいるかわからない。',
        next: '次は：{title}、{when}。',
        merged: '{who} が {repo} にマージした。',
        mergedDetail: '{who} が {repo} にマージした：{detail}。',
        activity: '{who} {what} {repo}。',
        activityDetail: '{who} {what} {repo}：{detail}。',
        moon: '今夜の城壁の上：{moon}、輝面 {lit}%。'
      },
      scene: {
        aria: '夜の{city}。玄武岩の城壁と門、ティグリス川に架かる十の目の橋、そして今夜の月、{moon}。',
        ariaOpen: '夜の{city}。玄武岩の城壁と門、ティグリス川に架かる十の目の橋、そして今夜の月、{moon}。スペースのドアが開いているので、門が灯っています。',
        wake: 'キツネを起こす',
        ask: '何が起きているかキツネに聞く',
        caption: '今夜の{city}、{moon}'
      },
      moon: {
        newMoon: '新月',
        waxingCrescent: '三日月',
        firstQuarter: '上弦の月',
        waxingGibbous: '十三夜月',
        fullMoon: '満月',
        waningGibbous: '寝待月',
        lastQuarter: '下弦の月',
        waningCrescent: '有明月'
      },
      rules: {
        excellent: 'キツネが、一人で座っている新しい人のところへ歩いていき、隣に座ります。',
        doOcracy: '壁のレンガが一つ欠けています。キツネが歩み寄り、誰にも聞かずにはめ直します。',
        owing: 'キツネがライフゲームの宇宙船を盤の向こうの若いキツネに送ります。届くと若いキツネがぱっと明るくなります。'
      }
    },
    live: {
      line: '<who/>: <repo/> <what/>',
      activity: {
        pushed: 'がプッシュ:',
        mergedPr: 'がプルリクエストをマージ:',
        openedPr: 'がプルリクエストを作成:',
        reviewedPr: 'がプルリクエストをレビュー:',
        openedIssue: 'が issue を作成:',
        closedIssue: 'が issue をクローズ:',
        commented: 'がコメント:',
        starred: 'がスター:',
        forked: 'がフォーク:',
        released: 'がリリース:',
        created: 'が作成:'
      },
      ago: { s: '{n}秒前', m: '{n}分前', h: '{n}時間前', d: '{n}日前' },
      span: { s: '{n}秒', m: '{n}分', h: '{n}時間', d: '{n}日' },
      countdownDays: '{n}日',
      countdown: 'T-{time}',
      spanDays: '{d}日 {h}時間 {m}分',
      spanHours: '{h}時間 {m}分 {s}秒',
      door: {
        states: { open: '開', closed: '閉' },
        openText: '今スペースに誰かいます。',
        closedText: '今スペースには誰もいません。',
        unknownText: 'ドアセンサーから報告がありません。',
        staleText: 'ドアセンサーから最近報告がありません。',
        noSignal: 'ドア：信号なし',
        lastSeen: 'ドア：最終状態 {state}',
        lastSeenOn: 'ドア：{day} の最終状態 {state}',
        state: 'ドア {state}',
        stateFor: 'ドア {state}、{span}'
      },
      cityTime: '{city} {time}',
      happeningNow: '開催中',
      happeningNowTitle: '開催中：{title}',
      nextIn: '{title} まで <time/>',
      feedNote: 'GitHub からライブ、30 秒ごとに更新',
      board: {
        cityTime: '{city}時間',
        door: 'ドア',
        doorLastSeen: 'ドア、{day} の最終状態 {state}',
        noSignal: '信号なし',
        nextEvent: '次のイベント',
        stars: 'スター、全リポジトリ'
      },
      stream: {
        streaming: '配信中',
        checking: '配信を確認中…',
        offAir: 'オフエア',
        onAir: 'オンエア',
        onAirTitle: 'オンエア：{title}',
        watching: '{n} 人が視聴中',
        started: '{ago}に開始'
      }
    },
    home: {
      copy: { copy: 'コマンドをコピー', copied: 'コピーしました', copiedStatus: 'クリップボードにコピーしました' },
      board: { day: '日', time: '時刻', event: 'イベント', where: '場所', status: '状況' },
      tool: { kurdishFor: 'クルド語で「{meaning}」' },
      drum: {
        voices: { lowDrum: '低いドラム', highDrum: '高いドラム', harp: 'ハープ', flute: 'フルート' },
        aria: '4 本のレバーを持ち上げる回転式ペグドラム',
        pegs: 'ペグ：4 声部 × 16 ステップ',
        peg: '{voice}、ステップ {step}',
        play: 'ドラムを回す',
        stop: 'ドラムを止める',
        clear: 'ペグをすべて抜く',
        soundNote: '押したときだけ音が鳴ります'
      }
    },
    life: {
      sandbox: {
        patterns: {
          glider: 'グライダー',
          gun: 'グライダー銃',
          rPentomino: 'R ペントミノ',
          acorn: 'どんぐり'
        },
        notes: {
          glider: 'ハッカーエンブレム。永遠に歩き続ける 5 つのセル。',
          gun: 'ゴスパーのグライダー銃、1970 年。無限に成長することが初めて見つかったパターンです。30 世代ごとにグライダーを 1 機発射します。',
          rPentomino: '1,103 世代にわたって混沌が続く 5 つのセル。',
          acorn: '落ち着くまでに 5,206 世代かかる 7 つのセル。'
        },
        status: '第 {gen} 世代 / 生存 {alive}',
        board: 'ライフゲームの盤、生きているセル {alive} 個。セルをクリックで切り替え。',
        run: '実行',
        pause: '一時停止',
        step: '1 ステップ',
        clear: 'クリア',
        draw: '盤をクリックかドラッグして描けます。'
      },
      decay: {
        generation: '第 {n} 世代',
        alive: '生きているセル {n} 個',
        reseed: 'もう一度種をまく'
      },
      clock: {
        label: '60進法で {h} 時 {m} 分 {s} 秒',
        caption:
          '今の{city}の時刻を、時・分・秒で、バビロニアの書記が数を書いたとおりに表しています。ゼロは空白です。彼らのゼロの記号が生まれたのは後のことでした。'
      }
    },
    events: {
      search: {
        label: 'すべてのイベントを検索',
        noHits: '「{q}」に触れたイベントはありません。'
      },
      archive: {
        cell: '{titles}、{year} 年 第 {week} 週',
        empty: '光っているマスを指してください。',
        months: { jan: '1月', feb: '2月', mar: '3月', apr: '4月', may: '5月', jun: '6月', jul: '7月', aug: '8月', sep: '9月', oct: '10月', nov: '11月', dec: '12月' }
      }
    },
    misc: {
      newsletter: {
        name: '名前',
        namePlaceholder: 'お名前',
        email: 'メール',
        submit: '登録する',
        sending: '登録中',
        done: '登録しました。受信箱でお会いしましょう。',
        failed: '登録に失敗しました。後でもう一度お試しください。',
        unavailable: 'ニュースレターはまだ準備中です。',
        rateLimited: '試行回数が多すぎます。数分お待ちください。',
        badEmail: 'メールアドレスが正しくないようです。',
        noName: 'お名前を入力してください。'
      },
      video: {
        play: '{title} を再生'
      }
    }
  },
  common: {
    skip: '本文へスキップ',
    siteDescription: '{city}の非営利ハッカースペース。オープンソースのセキュリティツール、イベント、ハッカソン、ワークショップ。学びたい人なら誰でも歓迎します。',
    footer: {
      identity: '{publicName} は、トルコで登録された非営利団体 {legalName}（{registry}）の通称です。',
      sitemap: 'サイトマップ',
      emblem: 'ハッカーエンブレム',
      signoff: 'Happy hacking.'
    },
    notFound: {
      title: 'このページは死に絶えました。',
      body: 'ライフゲームでは、ほとんどのパターンがこうして終わります。ここにあったものは移動したか、最初から存在しませんでした。ターミナルを試すか、生きているものがある場所へ戻りましょう。',
      home: 'ホームへ',
      terminal: 'ターミナルを開く',
      error: 'cd: no such file or directory'
    }
  },
  home: {
    status: { today: '今日', tomorrow: '明日', inDays: '{n} 日後' },
    hero: {
      lede: '私たちはメソポタミアとその周辺から集まり、一緒にハックするハッカーです。オープンソース、開かれた扉、毎週{city}で。',
      join: '参加する',
      oak: 'このオークは HHS の {weeks} 週間を記録から育てたものです。マージされた {merges} 件のプルリクエストの一つひとつが、<pattern/>の形をした葉の塊として、そのプロジェクトの枝に付いています。1 年ごとに大枝が 1 本、ミートアップのシリーズごとに根が 1 本、そしてワークショップ、ハッカソン、トークの一つひとつが地面に落ちたどんぐりです。何にでもカーソルを合わせると、それが何かわかります。新しいマージは見ている間にも芽を出します。'
    },
    departures: {
      title: '毎週、何かが出発します。',
      lede: '{city}のカフェでのミートアップ、オンラインのトーク、誰でも教えられるワークショップ。一つ選んで来てください。何を知っているかは誰も確かめません。',
      all: '{year} 年以降の全 {count} 件のイベント'
    },
    jazari: {
      kicker: 'Amid、1206 年',
      title: '820 年前、この街で誰かが機械をプログラムしました。',
      p1: 'Ismail al-Jazari はディヤル・バクルのアルトゥク朝の宮廷に仕えました。1206 年、Amid で<em>『巧妙な機械装置の知識の書』</em>を完成させます。50 台の機械と、そのそれぞれの作り方です。',
      p2: 'その一つが自動人形の楽団でした。回転するドラムのペグがレバーを持ち上げて演奏させるので、ペグを動かせば音楽が変わります。最初期のプログラム可能な機械の一つと言えるもので、彼は誰でも作れるようにその仕組みを書き残しました。',
      try: 'ペグを動かして、ドラムを回してみてください。'
    },
    tools: {
      title: '自分たちが学ぶときに欲しかったツールを、オープンに作っています。',
      stars: 'リポジトリ全体で <count/> スター、リアルタイムで集計。',
      patternHint: '各パターンはツール名をシードにしています。カーソルを合わせると動きます。',
      agentTitle: 'エージェントにも使えます。',
      agentBody: 'どのツールも Claude Code、Codex、Gemini CLI 向けのスキルとして提供しています。機械向けには <llms/>、<ics/>、<spaceapi/> もあります。',
      mcpHint: '2 行目でエージェントをこのサイトにつなげます。今週の予定や、スペースが開いているかを聞いてみてください。',
      skills: 'スキルの仕組み'
    },
    rules: {
      title: 'ルールは 3 つ。それ以外は来た人次第です。'
    },
    photos: {
      hint: '写真にカーソルを合わせると、当時の姿が見られます。',
      group: 'イベント後のコミュニティの集合写真',
      laptop: 'ステッカーだらけのノートパソコンで作業する二人のハッカー',
      talk: 'トーク中にスライドを指す登壇者',
      table: '長いテーブルでノートパソコンを囲むハッカーたち',
      trophy: 'トロフィーを持って笑う参加者',
      stage: 'ステージでプロジェクトを発表する学生たち'
    },
    kinds: {
      title: '毎週のミートアップのほかに。',
      hackathons: { label: 'ハッカソン', body: '週末一つと、この街の課題一つ。' },
      workshops: { label: 'ワークショップ', body: 'AI、Git、3D プリント、電子工作。メンバーが教えます。' },
      amas: { label: 'AMA', body: '聞いてみたかった人が、ライブで答えます。' },
      posts: { label: '記事', body: 'メンバーが作ったものと学んだことを書いています。' }
    },
    cta: {
      title: '一度来てみてください。',
      body: '応募手続きはそれだけです。WhatsApp コミュニティに参加して次のミートアップを知り、あいさつに来てください。初心者こそ大歓迎です。',
      join: 'コミュニティに参加',
      github: 'GitHub から始める'
    },
    activity: {
      label: '過去 {weeks} 週間にみんなでマージしたプルリクエスト {total} 件',
      day: '{date}：{count} 件マージ',
      caption: '{weeks} 週間でみんながマージしたプルリクエスト {total} 件。1 マスが 1 日です。'
    },
    patterns: {
      merge: { name: 'グライダー', meaning: 'マージされたプルリクエスト。ハッカーエンブレム：小さくて、動き続けます。' },
      meetup: { name: 'ブリンカー', meaning: '毎週のミートアップ。周期 2：いつも同じ場所に戻ってきます。' },
      workshop: { name: '宇宙船', meaning: 'ワークショップ。何かを宇宙の反対側まで運びます。' },
      hackathon: { name: 'R ペントミノ', meaning: 'ハッカソン。1,103 世代にわたって混沌が続く 5 つのセル。' },
      event: { name: 'パイヘプトミノ', meaning: 'トーク、AMA、単発イベント。始まりよりも大きなものに育ちます。' }
    }
  },
  culture: {
    metaTitle: 'カルチャー',
    metaDescription: 'ハッカーエンブレム、ハッカー倫理、そして Happy Hacking Space が連なるメソポタミアのものづくりの長い系譜。',
    title: 'ハッカー文化',
    lead: 'ハッカースペースは私たちから始まったわけではなく、ハックもコンピュータから始まったわけではありません。これは私たちが立つ系譜であり、私たちが掲げるシンボルです。',
    chapters: '章',
    chapter: '第 {n} 章',
    gliderLabel: 'ハッカーエンブレム、グライダー',
    lineage: {
      procedure: 'バビロニアの書記が粘土板に段階的な手順を書き、「これが手順である。」で締めくくる。',
      jazari: 'Amid で al-Jazari が 50 台の機械とその作り方を記した本を完成させる。',
      hack: '「hacking」という言葉が MIT のテック・モデル鉄道クラブの議事録に現れる。意味はいじくり回すこと。',
      life: 'コンウェイのライフゲームが発表される。その 5 つのセルがグライダーになる。',
      ethic: 'Steven Levy がハッカー倫理を書き記す。カオス・コンピュータ・クラブがデータについての 2 か条を加える。',
      emblem: 'Eric S. Raymond がグライダーをハッカーエンブレムとして提案する。',
      spaces: '第 24 回カオス・コミュニケーション・コングレスでハッカースペースのデザインパターンが発表される。'
    },
    emblem: {
      kicker: 'ハッカーエンブレム',
      title: '永遠に歩き続ける 5 つのセル。',
      p1: '1970 年、<em>サイエンティフィック・アメリカン</em>の Martin Gardner のコラムが John Conway のライフゲームを紹介しました。各セルが隣のセルを数えて生死を決めるグリッドです。ルールは 2 つ、プレイヤーはいない、振る舞いは無限です。',
      p2: 'その中の一つの形、グライダーは、4 世代ごとに斜めに 1 マス、永遠に進み続けます。2003 年、Eric S. Raymond はこれをハッカーエンブレムとして提案しました。ライフゲームはインターネットや Unix とほぼ同じ時期に生まれ、グライダーはハッカーがその 3 つに感じる美しさそのものだからです。単純なルール、驚くべき結果。',
      p3: '誰のものでもありません。この文化を共有する人なら誰でも使えます。条件は一つだけで、Raymond がはっきり書いています。これは作る人の印であって、侵入する人の印ではない、と。私たちのフッターやホームページの背景でも動いています。',
      p4: '盤を動かしてみてください。それからグライダー銃を読み込んで、エンブレムが生まれる様子を見てください。'
    },
    jazari: {
      kicker: 'amid、1206 年',
      title: 'この街で最初のプログラム可能な機械。',
      p1: 'Ismail al-Jazari はディヤル・バクルのアルトゥク朝の宮廷におよそ 25 年仕えました。<em>『巧妙な機械装置の知識の書』</em>は 1206 年に Amid で完成しました。水時計からオートマタまで 50 台の機械を、ほかの人も作れるよう作り方とともに記しています。',
      p2: 'その一つが、自動人形の楽師を乗せた船でした。回転するドラムのペグがレバーを持ち上げて演奏させるので、ペグを動かせばリズムが変わります。最初期のプログラム可能な機械の一つと言えるでしょう。仕組みを公開したこと、それが私たちが一番共感するところです。'
    },
    procedure: {
      kicker: '紀元前 1800 年頃',
      title: '「これが手順である。」',
      p1: 'ティグリス川とユーフラテス川の下流で、バビロニアの書記たちは粘土板の上で、60進法で一歩ずつ問題を解きました。その多くが同じ一文で終わります。「これが手順である。」1972 年、Donald Knuth はそれをアルゴリズム、つまり誰でもたどれるように書かれた一般的な方法として読み解きました。',
      p2: '60進法は今もあなたの手首にあります。60 秒、60 分。メソポタミアは、もうずいぶん長く手順を書き続けています。'
    },
    hack: {
      kicker: '1955 年',
      title: 'ハックとは、いじくり回すこと。今もそうです。',
      p1: 'この言葉が初めて現れたのは、1955 年 4 月 5 日の MIT テック・モデル鉄道クラブの議事録です。「電気系統で作業する、あるいはハックする」人は、まず電源を切ること。ハックとは、巧妙で遊び心のある仕事のことでした。',
      p2: 'それが私たちの名前に込めた意味です。happy hacking と言うとき、それは何かを分解して仕組みを知り、前より良くして組み直すことを指します。Richard Stallman は「happy hacking」を別れの挨拶として自分が考えたと言っています。よいハッキングを。'
    },
    ethic: {
      kicker: '1984 年',
      title: 'ハッカー倫理。',
      p1: 'Steven Levy は最初のハッカーたちが信じていたことを書き記しました。世界の仕組みを教えてくれるものへのアクセスは無制限であるべきこと、情報は自由であるべきこと、人はハックだけで評価すべきこと、そしてコンピュータは芸術を生み、人生を変えられること。カオス・コンピュータ・クラブは 2 か条を加えました。他人のデータを荒らさないこと、公共のデータは公開し、私的なデータは守ること。',
      p2: '私たちの<a>3 つのルール</a>はこの上にあり、倫理の全文もそこに載せています。'
    },
    spaces: {
      kicker: '2007 年',
      title: 'パターンとしてのハッカースペース。',
      p1: 'ベルリンで開かれた第 24 回カオス・コミュニケーション・コングレスで、Jens Ohlig と Lars Weiler がハッカースペースのデザインパターンを発表しました。スペースを持続可能で、独立し、定期的で、創造的にカオスに保つ方法です。その後、世界中でスペースが生まれました。',
      p2: '「互いに最高であれ」とドゥーオクラシーも、Noisebridge などのスペースを通じて同じ伝統から来ています。HHS は{city}にあるそのひとつで、<a>毎週の定例ミートアップ</a>が私たちの守るパターンです。'
    }
  },
  rules: {
    items: {
      '1': {
        title: '互いに最高であれ',
        body: 'ほかのすべてはこの上に成り立っています。コードについては意見が分かれても、人を攻撃しないこと。かつて誰かがあなたを助けてくれたように、新しい人を助けてください。'
      },
      '2': {
        title: 'ドゥーオクラシー',
        body: '何かを実現したいなら、自分でやる。壊れたものを直すのも、プロジェクトを始めるのも、イベントを開くのも、誰の許可もいりません。ただし、そのときもルール #1 を忘れずに。'
      },
      '3': {
        title: '知ることは返すこと',
        body: '知っていることは、自分だけのものではありません。ワークショップで教え、README を書き、かつての自分が抱えていた質問に答えてください。'
      }
    },
    index: {
      metaTitle: 'ルール',
      metaDescription: 'Happy Hacking Space の 3 つのルールと、その元になったハッカー倫理。',
      title: '3 つのルール',
      lead: 'ルールブックはわざと短くしています。これさえ覚えておけば、ここでのやり方がわかります。',
      ruleLabel: 'ルール {n}：',
      poster: 'ポスターを開いて印刷する',
      originTitle: 'ルールの由来',
      origin:
        '「互いに最高であれ」とドゥーオクラシーは、Noisebridge のようなハッカースペースが長年続けてきたやり方です。その根底には、より古いハッカー倫理があります。1984 年に Steven Levy が書き記し、カオス・コンピュータ・クラブがデータについての 2 か条を加えました。セキュリティツールを作るスペースにとって、この 2 か条はなおさら大切です。',
      originLink: 'その背景'
    },
    ethic: {
      access: 'コンピュータ、そして世界の仕組みを教えてくれるかもしれないあらゆるものへのアクセスは、無制限かつ完全であるべきだ。',
      information: 'すべての情報は自由であるべきだ。',
      authority: '権威を疑え。分散化を推し進めよ。',
      judged: 'ハッカーは学歴、年齢、人種、地位ではなく、ハックによって評価されるべきだ。',
      art: 'コンピュータで芸術や美を生み出すことができる。',
      better: 'コンピュータは人生をより良く変えられる。',
      litter: '他人のデータを荒らすな。',
      publicData: '公共のデータは公開し、私的なデータは守れ。'
    },
    poster: {
      metaTitle: 'ルール #{n}：{title}',
      kicker: 'Happy Hacking Space、ルール',
      tagline: 'ハッカー、つくり手、探求者のための<br/>コミュニティスペース',
      print: 'このポスターを印刷する'
    }
  },
  events: {
    index: {
      metaDescription: 'Happy Hacking Space が{city}とオンラインで開くミートアップ、ワークショップ、トーク。',
      title: 'イベント',
      lead: '{since} 年から {count} 件のイベント。すべて無料、すべてオープン。時刻は{city}時間（UTC+3）です。',
      subscribe: '+ カレンダーで購読',
      departing: 'まもなく出発',
      status: { today: '今日', tomorrow: '明日', inDays: '{n} 日後' },
      archiveTitle: 'これまでに開いたすべてのイベント',
      archiveLead: '1 年が 1 行、1 週が 1 マス。明るいマスは複数のイベントがあった週です。',
      years: '年',
      year: {
        summary: '{events}、{oneOffs}',
        summaryWithSeries: '{events}、{oneOffs}、{series}',
        eventsOne: 'イベント {n} 件',
        eventsOther: 'イベント {n} 件',
        oneOffs: '単発 {n} 件',
        series: '継続中のシリーズ {n} 件'
      }
    },
    detail: {
      departed: '{day}に出発済み',
      canceled: '{day}は中止',
      departing: '{day}に出発',
      seriesNumber: 'アーカイブ内でこのイベントの第 {n} 回',
      time: '{year} 年、{start}〜{end}（{city}時間）',
      canceledNote: 'このイベントは中止されました。',
      where: '場所',
      directions: '道順',
      repeats: '繰り返し',
      hostedBy: '主催',
      attend: '参加するにはコミュニティへ',
      addToCalendar: 'カレンダーに追加',
      next: '次の出発を見る'
    },
    collection: {
      comingUp: '今後の予定',
      past: '過去'
    },
    hackathons: {
      metaDescription: 'Happy Hacking Space が{city}で開くハッカソンとコードジャム。',
      title: 'ハッカソン',
      lead: '週末一つ、この街の課題一つ、そして答えを作ると決めた人たちでいっぱいの部屋。文化遺産、交通、コードジャム。',
      guide: '勝つためのガイド',
      empty: '今予定されているハッカソンはありません。開いてみたいですか？ それがルール #2 です。'
    },
    workshops: {
      metaDescription: 'Happy Hacking Space の実践ワークショップ：AI、Git、3D プリント、電子工作など。',
      title: 'ワークショップ',
      lead: '子ども向けや女性向けの AI、海賊のように学ぶ Git、3D プリント、ピクセルアート、電子工作ラボ。どのワークショップも、先に学んだメンバーが教えます。知ることは返すこと。',
      empty: '今予定されているワークショップはありません。教えたいことがありますか？ 開いてみてください。'
    },
    amas: {
      metaTitle: 'AMA',
      metaDescription: 'コミュニティが話を聞きたかった人との「何でも聞いて」セッション。',
      title: '何でも聞いて',
      lead: 'ずっと話してみたかった人を招き、コミュニティみんなでライブで質問します。',
      empty: '今予定されている AMA はありません。次は誰を呼びましょう？ コミュニティで教えてください。'
    }
  },
  visit: {
    metaTitle: '来訪',
    metaDescription: '{city}の Happy Hacking Space への初めての来訪：いつ、どこで、何を持っていくか。',
    title: '初めての来訪',
    lead: '応募も参加費もありません。イベントを選んで来て、初めてだと言ってください。誰かが案内します。',
    when: 'いつ',
    directionsTo: '{place} への道順',
    fallback: 'HHS Weekly、毎週火曜 19:00。',
    where: '場所',
    directions: '道順を見る',
    elsewhere: 'カフェやオンラインで開くイベントもあります。場所は各イベントページに書いてあります。',
    bring: {
      label: '持ち物',
      curiosity: '好奇心。',
      laptop: 'ノートパソコンがあれば。なくても来てください。',
      question: 'ずっと行き詰まっている疑問。'
    },
    steps: {
      join: { title: 'コミュニティに参加', body: 'すべてのイベントは WhatsApp コミュニティで告知されます。' },
      pick: { title: 'イベントを選ぶ', body: '火曜の HHS Weekly がいちばん始めやすいです。' },
      show: { title: '来てみる', body: '初めてだと言ってください。道すがら 3 つのルールを読んでおいてください。' },
      act: { title: '何かやってみる', body: 'バグを直す、質問する、知っていることを教える。それがメンバーであるということです。' }
    },
    contact: {
      title: '先に連絡する',
      body: '来る前の質問、話したいトーク、学校のグループの引率など：<a>{email}</a> までご連絡ください。'
    }
  },
  blog: {
    index: {
      metaDescription: 'Happy Hacking Space コミュニティの記事。',
      title: 'ブログ',
      lead: 'メンバーが作ったものと学んだことを書いています。知ることは返すこと。',
      newsletterTitle: 'ニュースレター',
      newsletterLead: '新しい記事、今後のイベント、リリースしたもの。月に 1 回ほどお届けします。',
      rss: '<a>RSS</a> でも追えます。'
    },
    philosophy: {
      metaTitle: '理念',
      metaDescription: '私たちはハックし、つくり、探求しているときに一番輝きます。',
      title: 'ハックする。つくる。探求する。',
      quote: 'ハックとは、遊び心をもって可能性の境界を探ることです。遊び心のある知性を示す活動には、ハックバリューがあります。',
      origin: 'この言葉の出典'
    }
  },
  media: {
    live: {
      metaTitle: 'ライブ',
      metaDescription: 'Happy Hacking Space のライブ配信と録画。',
      title: '今この瞬間',
      lead: 'このページのすべては自動で更新されます。ドア、時計、次のイベント、そしてプッシュ、レビュー、マージが届くたびに。',
      onAir: 'オンエア',
      stream: {
        title: 'Happy Hacking Space ライブ配信',
        label: '配信を読み込む',
        note: 'Kick のプレイヤーを読み込みます。プレイヤーは独自の Cookie を設定します'
      },
      statusNote: '上のステータスは 30 秒ごとに Kick で確認しています。オフエアのときは、次のイベントまでのカウントダウンを表示します。',
      onGithub: 'GitHub の動き',
      recordings: '録画',
      recordingsLead: 'コミュニティのチャンネルの最新アップロードを、フィードから直接。',
      subscribe: 'YouTube でチャンネル登録',
      viewsOne: '{n} 回視聴',
      viewsOther: '{n} 回視聴',
      short: 'ショート',
      from: '{title} より'
    },
    stickers: {
      title: 'ステッカー',
      metaDescription: 'Happy Hacking Space のステッカー。',
      lead: 'ミートアップのノートパソコンはどれもこれだらけです。来て、何枚か持っていってください。カーソルを合わせるとはがれます。',
      names: {
        pixelated: 'Pixelated',
        believeIt: 'Believe it',
        frenz: 'Frenz',
        fanta: 'Fanta、HHS エディション',
        minecraft: 'Minecraft、HHS エディション'
      }
    }
  },
  about: {
    meta: {
      title: '概要',
      description: 'Happy Hacking Space はトルコ・{city}の非営利ハッカースペースです。その成り立ちについて。'
    },
    header: {
      title: 'メソポタミアのハッカーの居場所',
      lead: '{city}とオンラインで一緒にものを作るハッカー、つくり手、探求者たち。私たちが言うハックとは何か、そしてそれがどこから来たのかをお話しします。'
    },
    hacking: {
      title: '私たちが言うハック',
      body: '遊び心をもって可能性の境界を探ること。ものを分解して仕組みを知り、誰にも頼まれていないものを作り、学んだことを分かち合うこと。この言葉は 1955 年に鉄道模型から始まり、ここでは今もその意味です。',
      activities: {
        weekly: 'HHS Weekly、毎週火曜 19:00、スペースとオンラインで。',
        fridays: 'Open Source Fridays、プロジェクトを一つ選んでリリースまで。',
        workshops: 'Git、Docker、3D プリント、AI、電子工作のワークショップ。',
        clubs: '読書、ゲーム、スポーツ、英語、競技プログラミングのクラブ。',
        tools: 'メンバーが作り、保守するオープンソースのセキュリティツール。'
      }
    },
    lineage: {
      title: '系譜',
      hint: '横にスクロールしてください。各項目からその物語が開きます。',
      milestones: {
        first: 'Happy Hacking Space が最初のイベントを開く。',
        workshop: '最初のワークショップ：メンバーが知っていることを教える。',
        ama: '最初の AMA：聞いてみたかった人がライブで答える。',
        hackathon: '最初のハッカソン：週末一つと、この街の課題一つ。',
        nth: '{n} 回目のイベント。'
      },
      next: '次',
      continues: 'この系譜は、あなたへと続きます。'
    },
    faq: {
      title: 'よくある質問',
      items: {
        what: {
          q: 'HHS とは？',
          a: 'メソポタミアで一緒にものを作るハッカー、つくり手、探求者の非営利コミュニティです。{identity}'
        },
        join: {
          q: 'どうすれば参加できますか？',
          a: 'WhatsApp コミュニティに参加するか、対面のイベントに一度来てください。それだけです。'
        },
        free: {
          q: '無料ですか？',
          a: 'はい。参加もほとんどのイベントも無料です。特別なワークショップでは材料費をお願いすることがあります。'
        },
        code: {
          q: 'プログラミングができないとだめですか？',
          a: 'いいえ。初心者こそ大歓迎です。好奇心を持って、3 つのルールを読んでおいてください。'
        },
        run: {
          q: 'イベントを開いたり、プロジェクトを始めたりできますか？',
          a: 'はい。それがルール #2、ドゥーオクラシーです。実現したいなら、自分でやる。ルール #3 は、学んだことを教えよう、です。'
        }
      },
      more: 'まだ気になりますか？ <visit>初めての来訪を計画する</visit>か、<join>コミュニティに参加</join>してください。'
    },
    legal: {
      title: '法的情報',
      legalName: '正式名称',
      registry: '登録',
      address: '所在地',
      email: 'メール'
    }
  },
  projects: {
    meta: {
      title: 'プロジェクト',
      description: 'Happy Hacking Space コミュニティが作るオープンソースのセキュリティ、OSINT、AI ツール。'
    },
    tools: {
      vt: { summary: 'DVWA、Juice Shop、WebGoat などの意図的に脆弱なラボを、ターミナルから立ち上げます。' },
      sindoq: {
        meaning: '箱',
        summary: '信頼できない AI 生成コードを Docker、Podman、gVisor、Firecracker、Kubernetes、クラウドで実行するための単一の API。'
      },
      gakido: { summary: 'HTTP/1.1、2、3 で本物のブラウザになりすます、高速な Python HTTP クライアント。' },
      dit: {
        meaning: '見つけた',
        summary: '機械学習で、HTML ページやフォーム、その各フィールドが何のためのものかを判別します。'
      },
      funURL: { summary: 'URL のための十徳ナイフ：パース、検証、変更、エンコード、デコード、重複除去。' },
      pirebok: {
        meaning: '魔女',
        summary: '進化的探索でペイロードを進化させる、ガイド付きの敵対的ファザー。'
      },
      metamaska: { summary: '悪意のあるペイロードを分類します：SQL インジェクション、XSS、パストラバーサル、コマンドインジェクション。' },
      witness: { summary: 'Web 上の証拠を取得し、暗号学的な完全性で封印します。見たことを証明できます。' },
      osmctl: { summary: 'ターミナルから OpenStreetMap を：閲覧、検索、編集、そして地図への貢献。' },
      hush: { summary: 'MacBook のノッチに隠れ、声に合わせて進む見えないプロンプター。ローカルで動作します。' },
      'awesome-hackathon': { summary: 'ハッカソンで作り、設計し、勝つためのツールとリソース。' }
    },
    index: {
      lead: '私たちが作るものはすべてオープンソースです。一つ選んで、issue を読んで、プルリクエストを出す。オンボーディングはそれだけです。',
      patternHint: '各パターンはツール名をシードにしています。カーソルを合わせると動きます。',
      issues: {
        title: '何か手をつけてみる',
        lead: 'まだ誰も手をつけていないオープンな issue が {count} 件。初心者向けのものが先頭です。取り組むとコメントしてから、プルリクエストを出してください。'
      },
      repos: {
        title: 'すべてのリポジトリ',
        lead: 'アクティブなもの {count} 件、最新のプッシュ順。それぞれ README 付きのページがあります。',
        pushed: '{time}にプッシュ'
      },
      archived: {
        title: 'アーカイブ済み',
        lead: '完成したか、いったん置いたもの。今も読めて、今もフォークできます。'
      },
      merges: {
        title: '1 年分のマージ',
        recent: '最近のマージ、{count} 人による',
        byline: '{repo}、@{author}'
      },
      agents: {
        title: 'エージェントから使う',
        lead: 'どのツールも Claude Code、Codex、Gemini CLI 向けのスキルとして提供しています。',
        mcp: 'または、エージェントをこのサイトにつなぐ：',
        skills: 'スキルの仕組み',
        all: 'すべてのリポジトリ'
      }
    },
    repo: {
      archived: 'アーカイブ済み',
      pushed: '{time}にプッシュ',
      kurdishFor: 'クルド語で「{meaning}」',
      oak: 'オークでこの枝を見る',
      contribute: 'GitHub で貢献する',
      noReadme: 'このリポジトリにはまだ README がありません。書いてみるのは最初のプルリクエストにぴったりです。',
      install: 'インストール',
      merged: '最近のマージ',
      noMerges: 'マージされたプルリクエストはまだありません。あなたのものが最初になるかもしれません。',
      all: 'すべてのプロジェクト',
      commits: {
        title: '52 週間で {count} コミット',
        label: '過去 52 週間で {count} コミット',
        week: '{count} コミット',
        start: '1 年前',
        end: '今週'
      }
    }
  },
  people: {
    team: {
      meta: {
        title: 'メンバー',
        description: 'Happy Hacking Space を運営するボランティアと、一緒にリリースしてきたすべての人。'
      },
      title: 'メンバー',
      lead: '{count} 人のボランティアがクラブを率い、スペースを運営し、火曜日を続けています。顔にカーソルを合わせて、きちんと会ってみてください。',
      departments: {
        HQ: '本部',
        HHSHD: '高校部門',
        HHSCD: 'HHS Dicle'
      },
      shippers: {
        title: 'ここでコードをリリースしたすべての人',
        lead: '私たちのオープンソースプロジェクトに一度でもコミットした人なら誰でも。肩書きはなくてもいい、コミットは欠かせない。顔を選ぶと、オークでその人の葉が光ります。',
        tipOne: '@{login}：{repos} プロジェクトで {commits} コミット',
        tipOther: '@{login}：{repos} プロジェクトで {commits} コミット'
      },
      alumni: {
        title: 'ありがとう',
        lead: 'ここにあるものの一部を作り、そして次へ引き継いでくれた人たち。'
      },
      outro: 'ここでは誰も任命されていません。一人ひとりが、やるべきことを見つけてやっただけです。それがルール #2 で、このリストは開かれています。'
    },
    support: {
      meta: {
        title: '支援',
        description: 'Happy Hacking Space を支援する方法：時間、スキル、場所、ハードウェア。'
      },
      title: '支援',
      lead: '現在、金銭による寄付は受け付けていません。スペースを動かし続けているのは時間、スキル、部屋、ハードウェアで、それらはすべて喜んでお受けします。',
      ways: {
        teach: { title: '何かを教える', body: 'ワークショップやトークを開いてください。私たちが知っていることはすべて、ここの誰かが教えてくれたものです。' },
        code: { title: 'コードをリリースする', body: 'どのツールもオープンソースです。issue を選んで、プルリクエストを出してください。' },
        host: { title: '場所を貸す', body: '部屋、カフェの一角、ひと晩のラボ。イベントはそうして生まれます。' },
        hardware: { title: 'ハードウェアを貸す', body: '持っていない人のためのノートパソコン、ボード、プリンター、部品。' },
        sponsor: { title: 'イベントを協賛する', body: 'ハッカソンやワークショップの週末のお茶、食事、賞品。' },
        bring: { title: '人を連れてくる', body: '好奇心のある人に火曜日のことを一人伝えてください。私たちの多くはそうやって来ました。' }
      },
      roles: {
        title: '募集中の役割',
        body: '有給のポジションはなく、今応募できる役割もありません。ここでの役割はすべてボランティアで、そのほとんどは誰かに頼まれる前に誰かが動いたことから始まりました。それがドゥーオクラシーです。',
        team: '動いた人たちに会う'
      },
      institutions: {
        title: '団体・機関の方へ',
        body: '{identity}提携や助成についてのお問い合わせは <a>{email}</a> までお願いします。'
      }
    },
    contact: {
      meta: {
        title: 'お問い合わせ',
        description: 'Happy Hacking Space への連絡方法のすべて。'
      },
      title: 'お問い合わせ',
      lead: 'メールを送るか、あなたがいつも使っている場所で私たちを見つけてください。',
      email: {
        title: 'メール',
        body: 'トーク、提携、学校訪問、取材。どのメールも人が読んでいます。'
      },
      post: {
        title: '郵送',
        visit: '代わりに来訪を計画する'
      },
      groups: {
        talk: '話す',
        watch: '見る・聴く',
        follow: 'フォロー',
        build: 'つくる'
      },
      channels: {
        whatsapp: 'WhatsApp コミュニティ',
        podcast: 'Spotify のポッドキャスト'
      }
    }
  },
  policy: {
    conduct: {
      meta: {
        title: '行動規範',
        description: 'Happy Hacking Space で互いにどう接するか、そして問題をどう報告するか。'
      },
      title: '行動規範',
      lead: '短く言えばルール #1、互いに最高であれ。詳しい内容と問題の報告方法は以下にあります。',
      report: {
        title: '問題を報告する',
        body: '<a>{email}</a> にメールするか、チームメンバーの誰かに直接伝えてください。報告は秘密として扱います。'
      },
      rules: '3 つのルール',
      unavailable: '全文を今読み込めませんでした。'
    },
    security: {
      meta: {
        title: 'セキュリティ',
        description: 'Happy Hacking Space のプロジェクトの脆弱性を報告する方法。'
      },
      title: '脆弱性を報告する',
      lead: '私たちはセキュリティツールを作っているので、報告を真剣に受け止めます。最初に知らせてくれてありがとうございます。',
      unavailable: 'ポリシーを今読み込めませんでした。'
    },
    brand: {
      meta: {
        title: 'ブランド',
        description: 'Happy Hacking Space のロゴ、色、書体、ステッカー。'
      },
      title: 'ブランド',
      lead: 'HHS と一緒に、あるいは HHS について何かを作る人のためのロゴ、色、書体です。自由に使ってください。旗は黄色のままで。',
      download: 'すべてダウンロード（.zip）',
      logos: {
        title: 'ロゴ',
        flagColor: { label: '旗、カラー', download: '旗、カラーをダウンロード' },
        flagWhite: { label: '旗、白', download: '旗、白をダウンロード' },
        wordmarkWhite: { label: 'ワードマーク、白', download: 'ワードマーク、白をダウンロード' },
        wordmarkBlack: { label: 'ワードマーク、黒', download: 'ワードマーク、黒をダウンロード' }
      },
      alive: {
        title: '旗は生きている',
        body: 'Web では、旗はライフゲームのセルで描かれ、ハッカーエンブレムであるグライダーを放ちます。画面や動きにはセル版を、印刷にはベクターの旗を使ってください。',
        why: 'なぜグライダーなのか'
      },
      colors: {
        title: '色',
        notes: {
          flag: '唯一のアクセント。生きたセル、リンク、旗そのもの。',
          night: '背景。',
          mortar: '本文。{city}の玄武岩の石の間の石灰にちなんで。',
          dust: '補助テキスト。',
          ash: 'ラベルとメタデータ。'
        }
      },
      type: {
        title: '書体',
        roles: {
          doto: '見出し。ライフゲームと同じセルで組まれたドットマトリクス書体。',
          departure: 'ラベル、時刻、ターミナル。',
          geist: '読むためのすべての文章。'
        }
      },
      stickers: {
        title: 'ステッカー',
        body: '<a>すべてのステッカーを見て</a>、本物はミートアップで手に入れてください。'
      }
    }
  }
}

export default dict
