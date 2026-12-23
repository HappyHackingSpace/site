import type { PartialDict } from '../server'

const dict: PartialDict = {
  client: {
    nav: {
      events: 'Etkinlikler',
      hackathons: 'Hackathonlar',
      workshops: 'Atölyeler',
      amas: 'AMA’ler',
      live: 'Canlı',
      visit: 'Ziyaret',
      projects: 'Projeler',
      blog: 'Blog',
      philosophy: 'Felsefe',
      culture: 'Kültür',
      stickers: 'Çıkartmalar',
      team: 'İnsanlar',
      rules: 'Kurallar',
      conduct: 'Davranış kuralları',
      support: 'Destek',
      contact: 'İletişim',
      about: 'Hakkında',
      aboutLegal: 'Hakkında ve yasal',
      brand: 'Marka',
      security: 'Güvenlik',
      join: 'Katıl',
      home: 'Happy Hacking Space ana sayfa',
      openMenu: 'Menüyü aç',
      closeMenu: 'Menüyü kapat',
      openTerminal: '$ terminali aç',
      language: 'Dil',
      groups: { happen: 'etkinlik', make: 'üretim', belong: 'topluluk', org: 'kurum' },
      shop: 'Mağaza',
      clubs: 'Kulüpler',
      parents: 'Veliler için',
      safety: 'Güvenli ortam',
      philanthropy: 'Hayırseverlik',
      privacy: 'Gizlilik',
      terms: 'Kullanım koşulları'
    },
    terminal: {
      label: 'Terminal',
      close: 'kapatmak için esc',
      welcome: 'Happy Hacking Space, {city}. `help` yaz.',
      help: {
        snow: 'kış temasını aç ya da kapat',
        theme: 'temayı değiştir: main, winter, spring, summer, autumn ya da auto',
        next: 'bu hafta neler var',
        tools: 'yaptığımız araçlar; biri için `man <tool>`',
        rules: 'kurallar, ya da poster n ile birini aç',
        log: 'insanlar GitHub’da ne yapıyor, canlı',
        ls: 'tüm sayfalar; gitmek için `open <page>`',
        grep: 'etkinliklerde, yazılarda, projelerde ve insanlarda ara',
        issues: 'herkesin alabileceği açık işler',
        join: 'aramıza katıl',
        stats: 'sayılar, canlı',
        fortune: 'senden önce gelenlerden bir söz',
        glider: 'hacker amblemi',
        jazari: 'burada makineleri ilk kim programladı',
        ctf: 'bu sitede altı bayrak saklı',
        mcp: 'AI ajanını bu siteye bağla',
        finger: 'bir kişinin meşedeki yapraklarını yak',
        fox: 'kapıdaki tilkiyi bul'
      },
      log: { empty: 'Henüz hiçbir hareket yüklenmedi. Birazdan tekrar dene.' },
      rules: { missing: '{n} diye bir kural yok. Kurallar {first} ile {last} arası.' },
      man: {
        missing: '{name} için kılavuz sayfası yok. `tools` dene.',
        ask: 'Hangi kılavuz sayfasını istiyorsun? `man vt` dene.',
        name: 'AD',
        about: 'HAKKINDA',
        install: 'KURULUM',
        source: 'KAYNAK',
        meaning: ', Kürtçede "{meaning}" demek'
      },
      join: { opening: 'Açılıyor: {url}' },
      open: { missing: 'Böyle bir sayfa yok: {page}. Şunları dene: {pages}.', none: '(yok)' },
      date: {
        base60: '{h};{m};{s}, 60 tabanında, Babil’de yazıldığı gibi. Kilde gör:'
      },
      grep: {
        usage: 'Kullanım: grep <words>, örneğin `grep git workshop`.',
        none: '"{query}" ile eşleşen bir şey yok.',
        down: 'Arama şu an kullanılamıyor.'
      },
      issues: {
        total: 'Kimsenin üstlenmediği {total} açık issue. Önce en yeni, yeni başlayanlara uygun olanlar:',
        howTo: 'Üzerinde çalıştığını yorum olarak yaz, sonra pull request aç. Kural #2 bu.',
        down: 'GitHub şu an yanıt vermiyor.'
      },
      mcp: { intro: 'Ajanını bu siteye bağla:', then: 'Sonra ona bu hafta neler olduğunu sor.' },
      ctf: {
        intro: 'Bu sitede altı bayrak saklı. Biçim: HHS{...}. Bulunan: {found}/{total}.',
        hints: {
          '1': 'Geliştiriciler araçlarını açık tutar. Sen de tut.',
          '2': 'Robotlara nereye gitmemeleri gerektiği söylenir. Onlara ne söylendiğini oku.',
          '3': 'Mekâna açık olup olmadığını sor, sonra gövdenin ötesine bak.'
        },
        submit: '`submit HHS{...}` ile birini gönder. Altısını da buldun mu? Bir buluşmada göster.'
      },
      submit: {
        usage: 'Kullanım: submit HHS{...}',
        https: 'Bayraklar yalnızca HTTPS üzerinden kontrol edilebilir.',
        wrong: 'Bu bir bayrak değil. Hacklemeye devam.',
        all: 'Doğru. {total} bayrağın hepsi bu kadar. Bir buluşmada gel göster: bir çıkartmayı hak ettin.',
        some: 'Doğru. {total} bayraktan {found} tanesini buldun.'
      },
      finger: { usage: 'kullanım: finger <github login>', lighting: '{login} kullanıcısının meşedeki yaprakları yakılıyor.' },
      whoami: 'misafir. Bunu değiştirmek için `join` çalıştır.',
      stats: {
        events: '2022’den beri {n} etkinlik',
        merges: 'insanların merge ettiği {n} pull request',
        tools: '{n} açık kaynak araç',
        stars: 'depolarımızda toplam {n} yıldız, canlı'
      },
      fortunes: {
        torvalds: { quote: 'Laf ucuz. Bana kodu göster.', by: 'Linus Torvalds, 2000' },
        raymond: { quote: 'Erken yayınla. Sık yayınla.', by: 'Eric S. Raymond, Katedral ve Pazar' },
        linusLaw: { quote: 'Yeterince göz varsa, tüm hatalar sığdır.', by: 'Linus Yasası, Eric S. Raymond’ın koyduğu adla' },
        kay: { quote: 'Geleceği tahmin etmenin en iyi yolu onu icat etmektir.', by: 'Alan Kay' },
        dijkstra: { quote: 'Sadelik, güvenilirliğin ön koşuludur.', by: 'Edsger W. Dijkstra' },
        knuth: { quote: 'Erken optimizasyon tüm kötülüklerin anasıdır.', by: 'Donald Knuth' },
        babylon: { quote: 'İşlem budur.', by: 'Babil kil tabletlerinin algoritmalarını bitirdiği söz, MÖ ~1800' },
        mentor: { quote: 'Benim suçum merak.', by: 'The Mentor, Phrack #7, 1986' },
        blinkenlights: { quote: 'Zo relaxen und watschen der blinkenlichten.', by: 'bilgisayar odası tabelası, 1960’ların başı' },
        stallman: { quote: 'Mutlu hacklemeler dilerim.', by: 'Richard Stallman, kendi uydurduğu veda sözü için' }
      },
      glider: {
        about: 'Conway’in Hayat Oyunu’ndaki planör; 2003’te hacker amblemi olarak önerildi.',
        moves: 'Her dört nesilde bir hücre çapraz ilerler. Kendininkini yapmak için ana sayfadaki ızgaraya çiz.',
        link: '/culture#emblem: hikâyesi ve oynamak için bir tahta'
      },
      jazari: {
        line1: 'İsmail el-Cezerî, Amed’deki Artuklu sarayına hizmet etti. Olağanüstü Mekanik',
        line2: 'Araçların Bilgisi Üzerine Kitap’ı 1206’da Amed’de tamamladı.',
        line3: 'Kitap 50 makinenin nasıl yapılacağını anlatır. Biri, müzik çalan bir otomat,',
        line4: 'tamburdaki çivilerle ayarladığın ritmi çalardı: belki de ilk programlanabilir makine.',
        line5: 'Açık kaynak, 820 yıl önce, bu şehirde.'
      },
      door: {
        unknown: 'Şu an kapı kilidinden sinyal yok.',
        stale: 'Kilit en son "{state}" bildirdi. O zamandan beri yeni bir şey yok.',
        staleOn: 'Kilit en son {date} tarihinde "{state}" bildirdi. O zamandan beri yeni bir şey yok.',
        open: 'Kapı açık: mekânda biri var. Uğra.',
        closed: 'Kapı kilitli. Şu an içeride kimse yok.'
      },
      fox: 'Tilki eski şehrin kapısında, her sayfanın en altında yaşar.',
      sudo: 'Kural #2 “yap gitsin” der. Ama böyle değil.',
      notFound: '{cmd}: komut bulunamadı. `help` yaz.'
    },
    oak: {
      flatAria: 'HHS’in {weeks} haftasından büyüyen bir meşe: her proje için bir dal, merge edilen her pull request için bir yaprak.',
      now: 'şimdi',
      replay: 'haftaları yeniden oynat',
      arrowKeys: 'ok tuşları çalışır',
      weekAria: '{week} haftasındaki haliyle meşe',
      nowAria: 'Şimdi',
      noEvent: 'O hafta etkinlik yok.',
      merged: '{n} merge.',
      findLeaves: 'yapraklarını bul',
      placeholder: 'GitHub kullanıcı adın',
      count: {
        leaves: { one: '1 yaprak', other: '{n} yaprak' },
        people: { one: '1 kişi', other: '{n} kişi' },
        pullRequests: { one: '1 pull request', other: '{n} pull request' },
        projects: { one: '1 proje', other: '{n} proje' }
      },
      repoLeaves: '<repo/>: {since} tarihinden beri {people} tarafından {leaves}. Dalı yanıyor.',
      repoEmpty: '{repo} için henüz merge edilen bir şey yok.',
      mine: '<login/>, {since} tarihinden beri {repos} üzerinde {leaves} büyüttü. Hepsi yanıyor.',
      moreRepos: '{repos} ve {n} tane daha',
      mineEmpty: '{login} için henüz yaprak yok. Seninki, ilk pull request’in merge edildiği hafta filizlenir. <a>Bir iş seç</a>',
      sprouted: 'yeni filizlendi: {who} {what}: {repo}',
      hover: {
        weekOf: '{week} haftası',
        merge: '{who}, {repo} için bir pull request merge etti.',
        mergeFoot: 'bir yaprak, bir merge. projeyi açmak için tıkla',
        repo: '{since} tarihinden beri {people}, {pullRequests} merge etti.',
        repoFoot: 'her proje için bir dal. açmak için tıkla',
        year: 'Bu yıl {projects} ilk merge’ünü aldı. Her biri bu koldan çıkan bir dal.',
        yearFoot: 'her yıl için bir kol',
        series: '{since} tarihinden beri {count} buluşma. Kök her birinden sonra biraz büyür.',
        seriesFoot: 'her buluşma serisi için bir kök. etkinlikler için tıkla',
        acorn: 'bir palamut: {kind}. açmak için tıkla',
        acornKinds: { workshop: 'atölye', hackathon: 'hackathon', event: 'konuşma ya da tek seferlik etkinlik' },
        wood: 'Bu odun {week} haftasında büyüdü',
        woodEmpty: 'Gövde, etkinlik olsun olmasın her hafta kalınlaşır.',
        woodFoot: 'ilk etkinlikten bu yana {n} hafta'
      }
    },
    fox: {
      says: {
        open: 'Kapı açık. Şu an mekânda biri var.',
        locked: 'Kapı kilitli, ben de şekerleme yapıyorum. Bir sonraki buluşmaya gel.',
        unknown: 'Kilit bir süredir haber vermedi, içeride kimse var mı bilemiyorum.',
        next: 'Sıradaki: {title}, {when}.',
        merged: '{who} merge etti: {repo}.',
        mergedDetail: '{who} merge etti: {repo}, {detail}.',
        activity: '{who} {what}: {repo}.',
        activityDetail: '{who} {what}: {repo}, {detail}.',
        moon: 'Bu gece surların üstünde: {moon}, %{lit} aydınlık.'
      },
      scene: {
        aria: 'Gece {city}: bazalt surlar ve kapı, Dicle üzerindeki On Gözlü Köprü ve bu gecenin ayı, {moon}.',
        ariaOpen: 'Gece {city}: bazalt surlar ve kapı, Dicle üzerindeki On Gözlü Köprü ve bu gecenin ayı, {moon}. Mekânın kapısı açık olduğu için şehir kapısı aydınlık.',
        wake: 'Tilkiyi uyandır',
        ask: 'Tilkiye neler olduğunu sor',
        caption: 'Bu gece {city}, {moon}'
      },
      moon: {
        newMoon: 'yeni ay',
        waxingCrescent: 'büyüyen hilal',
        firstQuarter: 'ilk dördün',
        waxingGibbous: 'büyüyen şişkin ay',
        fullMoon: 'dolunay',
        waningGibbous: 'küçülen şişkin ay',
        lastQuarter: 'son dördün',
        waningCrescent: 'küçülen hilal'
      },
      rules: {
        zero: "Hasattan sonra tarla anızla kaplı. Bir tilki bir parçasını temizliyor ve açılan toprakta bir filiz çıkıyor.",
        excellent: 'Bir tilki, tek başına oturan yeni gelen birinin yanına gidip oturur.',
        doOcracy: 'Bir duvardan bir tuğla eksik. Bir tilki gelir ve kimseye sormadan onu yerine koyar.',
        owing: 'Bir tilki, Hayat Oyunu’ndan bir uzay gemisini tahtanın öbür ucundaki genç bir tilkiye yollar; gemi varınca gencin yüzü aydınlanır.'
      }
    },
    live: {
      line: '<who/>, <repo/>: <what/>',
      activity: {
        pushed: 'push etti',
        mergedPr: 'pull request merge etti',
        openedPr: 'pull request açtı',
        reviewedPr: 'pull request inceledi',
        openedIssue: 'issue açtı',
        closedIssue: 'issue kapattı',
        commented: 'yorum yaptı',
        starred: 'yıldızladı',
        forked: 'fork’ladı',
        released: 'sürüm çıkardı',
        created: 'oluşturdu'
      },
      ago: { s: '{n} sn önce', m: '{n} dk önce', h: '{n} sa önce', d: '{n} g önce' },
      span: { s: '{n} sn', m: '{n} dk', h: '{n} sa', d: '{n} g' },
      countdownDays: '{n}g',
      countdown: 'T-{time}',
      spanDays: '{d}g {h}sa {m}dk',
      spanHours: '{h}sa {m}dk {s}sn',
      door: {
        states: { open: 'açık', closed: 'kapalı' },
        openText: 'Şu an mekânda biri var.',
        closedText: 'Şu an mekânda kimse yok.',
        unknownText: 'Kapı sensörü veri göndermiyor.',
        staleText: 'Kapı sensörü bir süredir veri göndermedi.',
        noSignal: 'kapı: sinyal yok',
        lastSeen: 'kapı: en son {state} görüldü',
        lastSeenOn: 'kapı: en son {state} görüldü ({day})',
        state: 'kapı {state}',
        stateFor: 'kapı {state}, {span}'
      },
      cityTime: '{city} {time}',
      happeningNow: 'şu an oluyor',
      happeningNowTitle: 'şu an oluyor: {title}',
      nextIn: '{title}: <time/> sonra',
      feedNote: 'github’dan canlı, 30 sn’de bir yenilenir',
      board: {
        cityTime: '{city} saati',
        door: 'kapı',
        doorLastSeen: 'kapı, en son {state} ({day})',
        noSignal: 'sinyal yok',
        nextEvent: 'sıradaki etkinlik',
        stars: 'yıldızlar, tüm depolar'
      },
      stream: {
        streaming: 'şu an yayında',
        checking: 'yayın kontrol ediliyor…',
        offAir: 'yayın yok',
        onAir: 'yayında',
        onAirTitle: 'yayında: {title}',
        watching: '{n} izleyici',
        started: '{ago} başladı'
      }
    },
    home: {
      copy: { copy: 'Komutu kopyala', copied: 'Kopyalandı', copiedStatus: 'Panoya kopyalandı' },
      board: { day: 'gün', time: 'saat', event: 'etkinlik', where: 'yer', status: 'durum' },
      tool: { kurdishFor: 'Kürtçede “{meaning}” demek' },
      drum: {
        voices: { lowDrum: 'bas davul', highDrum: 'tiz davul', harp: 'arp', flute: 'flüt' },
        aria: 'Dört kolu kaldıran, dönen çivili bir tambur',
        pegs: 'Çiviler: dört ses, on altı adım',
        peg: '{voice}, adım {step}',
        play: 'Tamburu çevir',
        stop: 'Tamburu durdur',
        clear: 'Bütün çivileri çek',
        soundNote: 'ses yalnızca bastıktan sonra çalar'
      }
    },
    life: {
      sandbox: {
        patterns: {
          glider: 'planör',
          gun: 'planör tabancası',
          rPentomino: 'r-pentomino',
          acorn: 'palamut'
        },
        notes: {
          glider: 'Hacker amblemi. Sonsuza kadar yürüyen beş hücre.',
          gun: 'Gosper tabancası, 1970: sonsuza kadar büyüdüğü bulunan ilk desen. Her 30 nesilde bir planör fırlatır.',
          rPentomino: '1.103 nesil boyunca kaotik kalan beş hücre.',
          acorn: 'Durulması 5.206 nesil süren yedi hücre.'
        },
        status: 'nesil {gen} / {alive} canlı',
        board: 'Hayat Oyunu tahtası, {alive} canlı hücre. Hücreleri açıp kapatmak için tıkla.',
        run: 'Çalıştır',
        pause: 'Duraklat',
        step: 'Adım',
        clear: 'Temizle',
        draw: 'Çizmek için tahtaya tıkla ya da sürükle.'
      },
      decay: {
        generation: 'nesil {n}',
        alive: '{n} hücre canlı',
        reseed: 'yeniden tohumla'
      },
      clock: {
        label: '60 tabanında {h} saat, {m} dakika, {s} saniye',
        caption:
          'Şu anki {city} saati, saat, dakika ve saniye olarak, bir Babil kâtibinin sayıları yazdığı gibi. Sıfır boş bir aralıktır: onların yer tutucu işareti sonradan geldi.'
      }
    },
    events: {
      search: {
        label: 'Tüm etkinliklerde ara',
        noHits: 'Hiçbir etkinlikte “{q}” geçmiyor.'
      },
      archive: {
        cell: '{titles}, {year} yılının {week}. haftası',
        empty: 'Yanan bir hücrenin üstüne gel.',
        months: { jan: 'oca', feb: 'şub', mar: 'mar', apr: 'nis', may: 'may', jun: 'haz', jul: 'tem', aug: 'ağu', sep: 'eyl', oct: 'eki', nov: 'kas', dec: 'ara' }
      }
    },
    misc: {
      snow: {
        started: 'Kar yağsın.',
        stopped: 'Kar sitenin her yerinde kapandı. `snow` geri getirir.'
      },
      theme: 'Tema: {theme}. Değiştirmek için `theme main`, `theme winter`, `theme spring`, `theme summer`, `theme autumn` ya da `theme auto`.',
      newsletter: {
        name: 'Ad',
        namePlaceholder: 'Adın',
        email: 'E-posta',
        submit: 'Kaydol',
        sending: 'Kaydediliyor',
        done: 'Listedesin. Gelen kutunda görüşürüz.',
        failed: 'Kayıt olmadı. Sonra tekrar dene.',
        unavailable: 'Bülten henüz kurulmadı.',
        rateLimited: 'Çok fazla deneme. Birkaç dakika bekle.',
        badEmail: 'Bu e-posta adresi doğru görünmüyor.',
        noName: 'Lütfen adını yaz.',
        emailPlaceholder: "E-posta adresin",
        note: "İstediğin zaman ayrılabilirsin. Adresini nasıl kullandığımız: {privacy}.",
        privacy: "gizlilik politikası"
      },
      video: {
        play: 'Oynat: {title}'
      }
    },
    shop: {
      products: {
        pixelated: 'Pixelated',
        believeIt: 'Believe it',
        frenz: 'Frenz',
        fanta: 'Fanta, HHS sürümü',
        minecraft: 'Minecraft, HHS sürümü',
        pack: 'Çıkartma paketi'
      },
      priceSoon: 'fiyat yakında',
      add: 'Sepete ekle',
      addNamed: 'Sepete ekle: {name}',
      inCart: 'sepette: {n}',
      cart: {
        title: 'sepet',
        empty: 'Burada henüz bir şey yok. Bir çıkartma seç.',
        count: 'ürün: {n}',
        more: 'Bir {name} daha ekle',
        less: 'Bir {name} eksilt',
        remove: 'Kaldır: {name}',
        max: 'Her birinden en fazla {n} adet.',
        total: 'toplam',
        totalLater: 'Toplam tutar, ödemeler açılınca belli olacak.',
        clear: 'Sepeti boşalt',
        added: '{name} eklendi. Sepetteki ürün: {n}.',
        changed: '{name}: sepette {n}.',
        removed: '{name} kaldırıldı.',
        cleared: 'Sepet boş.'
      },
      checkout: {
        button: 'Ödemeye geç',
        sending: 'Ödemeye geçiliyor...',
        paymentsClosed: 'Ödemeler henüz açılmadı. Açılana kadar <meetup>çıkartmalarını bir buluşmadan al</meetup> ya da sepetindekileri yazıp <mail>{email}</mail> adresine gönder.',
        notPriced: 'Bunlardan bazılarının henüz fiyatı yok, bu yüzden çevrimiçi ödenemiyor. {email} adresine yaz, birlikte hallederiz.',
        badCart: 'Sepet okunamadı. Sepeti boşaltıp tekrar dene.',
        unknownItem: 'Sepetteki bir ürün artık mağazada yok. Onu kaldırıp tekrar dene.',
        badQuantity: 'Her üründen 1 ile {max} adet arasında sipariş verilebilir.',
        tooManyItems: 'Tek bir sipariş için bu kadar çok satır fazla.',
        soldOut: 'Sepetteki bir ürün tükendi. Onu kaldırıp tekrar dene.',
        failed: 'Ödeme başlamadı. Tekrar dene ya da {email} adresine yaz.'
      }
    }
  },
  common: {
    voices: "Kendi sözleriyle",
    skip: 'İçeriğe geç',
    siteDescription: '{city} şehrinde kâr amacı gütmeyen bir hackerspace. Açık kaynak güvenlik araçları, etkinlikler, hackathonlar ve atölyeler; öğrenmek isteyen herkese açık.',
    footer: {
      identity: '{publicName}, {legalName} adlı derneğin kamuya açık adıdır. Kâr amacı gütmeyen bu dernek resmi olarak kayıtlıdır ({registry}).',
      sitemap: 'Site haritası',
      emblem: 'Hacker amblemi',
      signoff: 'Happy hacking.'
    },
    notFound: {
      title: 'Bu sayfa öldü.',
      body: 'Hayat Oyunu’nda çoğu desen böyle biter. Burada yaşayan şey taşındı ya da hiç var olmadı. Terminali dene ya da her şeyin canlı olduğu yere dön.',
      home: 'Ana sayfaya dön',
      terminal: 'Terminali aç',
      error: 'cd: böyle bir dosya ya da dizin yok'
    }
  },
  home: {
    status: { today: 'bugün', tomorrow: 'yarın', inDays: '{n} gün sonra' },
    hero: {
      lede: 'Mezopotamya’dan ve çevresinden, birlikte hackleyen hacker’larız. Açık kaynak, açık kapılar, her hafta {city} şehrinde.',
      join: 'Aramıza katıl',
      oak: 'Bu meşe, kayıtlardan büyüyen {weeks} haftalık HHS. Merge edilen {merges} pull request’in her biri, kendi projesinin dalında <pattern/> şeklinde bir yaprak öbeği. Her yıl bir kol, her buluşma serisi bir kök; her atölye, hackathon ve konuşma da yerde bir palamut. Ne olduğunu görmek için herhangi bir şeyin üstüne gel. Yeni merge’ler sen izlerken filizlenir.'
    },
    departures: {
      title: 'Her hafta bir şey kalkıyor.',
      lede: '{city} kafelerinde buluşmalar, çevrimiçi konuşmalar, herkesin verebileceği atölyeler. Birini seç ve gel. Kimse ne bildiğine bakmaz.',
      all: '{year} yılından beri tüm {count} etkinlik'
    },
    jazari: {
      kicker: 'Amed, 1206',
      title: 'Bu şehirde biri 820 yıl önce bir makine programladı.',
      p1: 'İsmail el-Cezerî, Amed’deki Artuklu sarayına hizmet etti. 1206’da Amed’de <em>Olağanüstü Mekanik Araçların Bilgisi Üzerine Kitap</em> adlı eserini bitirdi: elli makine, her biri yapım talimatıyla.',
      p2: 'Bunlardan biri otomat müzisyenlerden oluşan bir topluluktu. Dönen bir tamburdaki çiviler onları çaldıran kolları kaldırıyordu, yani çivilerin yerini değiştirmek müziği değiştiriyordu. Belki de ilk programlanabilir makinelerden biri. Nasıl çalıştığını da herkes yapabilsin diye yazıya döktü.',
      try: 'Çivilerin yerini değiştir ve tamburu çevir.'
    },
    tools: {
      title: 'Öğrenirken elimizde olsun istediğimiz araçları açıkta yapıyoruz.',
      stars: 'Depolarımızda toplam <count/> yıldız, canlı sayılıyor.',
      more: '{count} projenin hepsi GitHub’da',
      patternHint: 'Her desen aracın adından tohumlanır. Çalıştırmak için üstüne gel.',
      agentTitle: 'Ajanın da kullanabilir.',
      agentBody: 'Her araç Claude Code, Codex ve Gemini CLI için bir skill olarak gelir. Makineler için ayrıca <llms/>, <ics/> ve <spaceapi/> var.',
      mcpHint: 'İkinci satır ajanını bu siteye bağlar: ona bu hafta neler olduğunu ya da mekânın açık olup olmadığını sor.',
      skills: 'Skill’ler nasıl çalışır'
    },
    rules: {
      title: 'Üç kural. Gerisi kim gelirse ona kalmış.'
    },
    photos: {
      wall: "Happy Hacking Space'e GitHub'da katkı veren herkes, HHS gülen yüzünün etrafında"
    },
    kinds: {
      title: 'Haftalık buluşmaların dışında.',
      hackathons: { label: 'hackathonlar', body: 'Bir hafta sonu ve bu şehirden bir problem.' },
      workshops: { label: 'atölyeler', body: 'Yapay zekâ, Git, 3D baskı, elektronik; üyeler anlatıyor.' },
      events: { label: 'etkinlik', body: 'Kulüpler, konuşmalar, buluşmalar ve açık kaynak günleri, hepsi kayıtlı.' },
      amas: { label: 'AMA’ler', body: 'Sormak istediğimiz insanlar canlı yanıtlıyor.' },
      posts: { label: 'yazılar', body: 'Üyelerin yaptıkları ve öğrendikleri, yazıya dökülmüş hali.' }
    },
    cta: {
      title: 'Bir kere gel.',
      body: 'Başvurunun tamamı bu. Sıradaki buluşmadan haberdar olmak için WhatsApp topluluğuna katıl, sonra gel merhaba de. Asıl mesele yeni başlayanlar.',
      join: 'Topluluğa katıl',
      github: 'GitHub’da başla'
    },
    activity: {
      label: 'Son {weeks} haftada insanların merge ettiği {total} pull request',
      day: '{date}: {count} merge',
      caption: 'İnsanların {weeks} haftada merge ettiği {total} pull request. Bir kare, bir gün.'
    },
    patterns: {
      merge: { name: 'planör', meaning: 'merge edilen bir pull request. Hacker amblemi: küçük ve hep hareket halinde.' },
      meetup: { name: 'yanıp sönen', meaning: 'haftalık bir buluşma. Periyodu iki: hep geri gelir, hep aynı yere.' },
      workshop: { name: 'uzay gemisi', meaning: 'bir atölye. Evrenin öbür ucuna bir şey taşır.' },
      hackathon: { name: 'R-pentomino', meaning: 'bir hackathon. 1.103 nesil boyunca kaotik kalan beş hücre.' },
      event: { name: 'pi-heptomino', meaning: 'bir konuşma, AMA ya da tek seferlik etkinlik. Başladığından daha büyük bir şeye dönüşür.' }
    }
  },
  culture: {
    metaTitle: 'Kültür',
    metaDescription: 'Hacker amblemi, hacker etiği ve Happy Hacking Space’in de parçası olduğu, Mezopotamya’daki uzun üreticiler geleneği.',
    title: 'Hacker kültürü',
    lead: 'Hackerspace’ler bizimle başlamadı, hacking de bilgisayarlarla başlamadı. Bu, içinde durduğumuz gelenek ve taşıdığımız semboller.',
    chapters: 'Bölümler',
    chapter: 'Bölüm {n}',
    gliderLabel: 'Hacker amblemi, bir planör',
    lineage: {
      procedure: 'Babil kâtipleri kil üzerine adım adım işlemler yazar ve bunları "İşlem budur." diye bitirir.',
      jazari: 'Amed’de el-Cezerî, elli makineyi ve nasıl yapılacaklarını anlatan bir kitabı tamamlar.',
      hack: '"Hacking" kelimesi MIT Tech Model Railroad Club’ın toplantı tutanaklarında geçer. Kurcalamak anlamına gelir.',
      life: 'Conway’in Hayat Oyunu yayımlanır. Beş hücresi bir planöre dönüşür.',
      ethic: 'Steven Levy hacker etiğini yazıya döker. Chaos Computer Club veriyle ilgili iki satır ekler.',
      emblem: 'Eric S. Raymond, planörü hacker amblemi olarak önerir.',
      spaces: 'Hackerspace tasarım desenleri 24. Chaos Communication Congress’te sunulur.'
    },
    emblem: {
      kicker: 'hacker amblemi',
      title: 'Sonsuza kadar yürüyen beş hücre.',
      p1: '1970’te Martin Gardner’ın <em>Scientific American</em> köşesi, John Conway’in Hayat Oyunu’nu tanıttı: her hücrenin komşularını sayarak yaşadığı ya da öldüğü bir ızgara. İki kural, oyuncu yok, bitmeyen davranış.',
      p2: 'Şekillerden biri olan planör, her dört nesilde bir hücre çapraz ilerler, sonsuza kadar. 2003’te Eric S. Raymond onu hacker amblemi olarak önerdi: Hayat Oyunu internet ve Unix ile aşağı yukarı aynı zamanda doğdu ve planör, hacker’ların bu üçünde güzel bulduğu şeyi taşır. Basit kurallar, şaşırtıcı sonuçlar.',
      p3: 'Kimsenin malı değil. Bu kültürü paylaşan herkes kullanabilir, Raymond’ın açıkça yazdığı tek bir koşulla: inşa edenleri temsil eder, zorla içeri girenleri değil. Onu ana sayfamızdaki başlığın sonunda bulursun.',
      p4: 'Tahtayı çalıştır. Sonra planör tabancasını yükle ve amblemin doğuşunu izle.'
    },
    jazari: {
      kicker: 'amid, 1206',
      title: 'Bu şehirdeki ilk programlanabilir makine.',
      p1: 'İsmail el-Cezerî, yaklaşık yirmi beş yıl Amed’deki Artuklu sarayına hizmet etti. <em>Olağanüstü Mekanik Araçların Bilgisi Üzerine Kitap</em> adlı eseri 1206’da Amed’de tamamlandı. Su saatlerinden otomatlara elli makineyi, her birini başkası da yapabilsin diye talimatlarıyla anlatır.',
      p2: 'Makinelerden biri, otomat müzisyenlerin bulunduğu bir kayıktı. Dönen bir tamburdaki çiviler onları çaldıran kolları kaldırıyordu, yani çivilerin yerini değiştirmek ritmi değiştiriyordu. Belki de ilk programlanabilir makinelerden biri. Nasıl çalıştığını yayımlaması, kendimizi en çok gördüğümüz kısım.'
    },
    procedure: {
      kicker: 'MÖ ~1800',
      title: '“İşlem budur.”',
      p1: 'Dicle ve Fırat’ın aşağısında Babil kâtipleri problemleri kil tabletler üzerinde, adım adım, 60 tabanında çözdü. Birçoğu aynı satırla biter: “İşlem budur.” 1972’de Donald Knuth onları algoritma olarak okudu: herkesin izleyebilmesi için yazılmış genel yöntemler.',
      p2: '60 tabanı hâlâ bileğinde: altmış saniye, altmış dakika. Mezopotamya epeydir işlem yazıyor.'
    },
    hack: {
      kicker: '1955',
      title: 'Hacking kurcalamak demekti. Hâlâ öyle.',
      p1: 'Kelime ilk kez 5 Nisan 1955’te MIT Tech Model Railroad Club’ın tutanaklarında geçer: “elektrik sistemi üzerinde çalışan ya da hackleyen” herkes önce gücü kapatmalıdır. Bir hack, zekice ve oyunbaz bir işti.',
      p2: 'Adımızdaki anlam bu. Happy hacking dediğimizde, bir şeyi nasıl çalıştığını görmek için söküp daha iyi halde geri toplamayı kastediyoruz. Richard Stallman, “happy hacking” sözünü bir veda olarak kendisinin uydurduğunu söyler: mutlu hacklemeler dilerim.'
    },
    ethic: {
      kicker: '1984',
      title: 'Hacker etiği.',
      p1: 'Steven Levy ilk hacker’ların neye inandığını yazıya döktü: dünyanın nasıl işlediğini sana öğreten her şeye erişim sınırsız olmalı, bilgi özgür olmalı, insanları yalnızca hacking’lerine göre yargıla, bilgisayarlar sanat yapabilir ve hayat değiştirebilir. Chaos Computer Club iki satır ekledi: başkalarının verisini kirletme; kamusal veriyi erişilebilir kıl, özel veriyi koru.',
      p2: '<a>Üç kuralımız</a> bunun üstüne kurulu; etiğin tamamı da orada listeleniyor.'
    },
    spaces: {
      kicker: '2007',
      title: 'Bir desen olarak hackerspace’ler.',
      p1: 'Berlin’deki 24. Chaos Communication Congress’te Jens Ohlig ve Lars Weiler hackerspace tasarım desenlerini sundu: bir mekânı sürdürülebilir, bağımsız, düzenli ve yaratıcı biçimde kaotik tutmanın yolları. Ardından dünyanın dört bir yanında mekânlar açıldı.',
      p2: '“Birbirinize harika davranın” ve do-ocracy de aynı gelenekten, Noisebridge gibi mekânlar üzerinden geliyor. HHS, {city} şehrindeki karşılığı; <a>düzenli haftalık buluşma</a> da bizim sürdürdüğümüz desen.'
    },
    hhs: {
      title: "Happy Hacking Space, iki nehir arasında.",
      p1: "İlk etkinliğimiz {year} yılında {city}’da oldu. {count} etkinlik sonra buluşmaları, atölyeleri, AMA’ları ve hackathon’ları hâlâ gelip yapanlar yürütüyor.",
      p2: "Çizginin bize düşen kısmı, etkinlik etkinlik, <a>hakkımızda sayfasında</a>. Sıradaki kayıt senin."
    },
    eras: {
      tape: { read: "Delikli şerit, yana kaydır", chart: "Delikler nasıl okunur", caption: "HHS 1955’te var olsaydı, buluşmayı bir teleprinter böyle duyururdu: her harf için beş delik. Okumak için şeridin üzerine gel. Şerit mesajdan sonra da devam ediyor; gerisi için tablo yeterli." },
      bbs: { dial: "Bağlan", hangup: "Kapat", mute: "Ses yok", caption: "1984’te HHS’ye telefonla bağlanırdın. Bağlan’a bas, sonra HELP yaz.", prompt: ">" },
      wiki: { caption: "2007’de bir hackerspace wiki’sinde sayfamız böyle görünürdü. İçindeki her şey doğru. Wiki’ler sayfada görünmeyen şeyleri de saklardı." },
      now: { door: "Kapı", open: "açık", closed: "kapalı", unknown: "sinyal yok", next: "Sıradaki etkinlik", none: "planlanmış bir şey yok", merges: "Bu hafta birleşen", flag: "Bugünün bayrağı sayfada değil. Kapıya sor, her hackerspace’in konuştuğu formatta.", caption: "Ve bugün, canlı. Çağa gerek yok." }
    }
  },
  rules: {
    zero: { title: "Pirêze hayat doxrî yaşanmaz", meaning: "Pirêze, hasattan sonra tarlada kalan anızdır. Amed’de yalan anlamına da gelir.", body: "Anız toprağı örttükçe yeni bir şey filizlenmez. Önce onu temizle: kod hakkında, birbirimiz hakkında ve bu şehir hakkında doğruyu söyle. Diğer üç kural bu toprağın üzerinde durur.", read: "Yazıyı oku" },
    items: {
      '1': {
        title: 'Birbirinize harika davranın',
        body: 'Her şey bunun üstüne kurulu. Kod üzerine tartış, insanlar üzerine asla. Bir zamanlar biri sana nasıl yardım ettiyse, yeni gelene de öyle yardım et.'
      },
      '2': {
        title: 'Do-ocracy',
        body: 'Bir şeyin yapılmasını istiyorsan, yap. Bozuk şeyi düzeltmek, projeyi başlatmak ya da etkinliği düzenlemek için kimsenin iznine gerek yok. Ama yaparken kural #1’i unutma.'
      },
      '3': {
        title: 'Bilmek borçtur',
        body: 'Bildiğin şey sende kalsın diye değil. Atölyeyi ver, README’yi yaz, bir zamanlar senin de sorduğun soruyu yanıtla.'
      }
    },
    index: {
      metaTitle: 'Kurallar',
      metaDescription: 'Happy Hacking Space’in üç kuralı ve dayandıkları hacker etiği.',
      title: 'Üç kural',
      lead: 'Kural kitabı bilerek kısa. Bunları hatırlarsan burada işlerin nasıl yürüdüğünü bilirsin.',
      ruleLabel: 'Kural {n}: ',
      poster: 'posteri aç ve yazdır',
      originTitle: 'Kurallar nereden geliyor',
      origin:
        '“Birbirinize harika davranın” ve do-ocracy, Noisebridge gibi hackerspace’lerin yıllardır işleyiş biçimi. Altlarında daha eski olan hacker etiği yatar: Steven Levy onu 1984’te yazıya döktü, Chaos Computer Club da veriyle ilgili iki satır ekledi. Güvenlik araçları yapan bir mekân için bu iki satır daha da önemli.',
      originLink: 'arkasındaki hikâye'
    },
    ethic: {
      access: 'Bilgisayarlara ve dünyanın nasıl işlediğini sana öğretebilecek her şeye erişim sınırsız ve tam olmalı.',
      information: 'Tüm bilgi özgür olmalı.',
      authority: 'Otoriteye güvenme. Ademimerkeziyetçiliği destekle.',
      judged: 'Hacker’lar diplomalarına, yaşlarına, ırklarına ya da konumlarına göre değil, hacking’lerine göre yargılanmalı.',
      art: 'Bilgisayarda sanat ve güzellik yaratabilirsin.',
      better: 'Bilgisayarlar hayatını daha iyiye doğru değiştirebilir.',
      litter: 'Başkalarının verisini kirletme.',
      publicData: 'Kamusal veriyi erişilebilir kıl, özel veriyi koru.'
    },
    poster: {
      metaTitle: 'Kural #{n}: {title}',
      kicker: 'Happy Hacking Space, kural',
      tagline: 'Hacker’lar, zanaatkârlar ve kâşifler için<br/>bir topluluk mekânı',
      print: 'Bu posteri yazdır'
    }
  },
  events: {
    index: {
      metaDescription: 'Happy Hacking Space’te, {city} şehrinde ve çevrimiçi buluşmalar, atölyeler ve konuşmalar.',
      title: 'Etkinlikler',
      lead: '{since} tarihinden beri {count} etkinlik. Herkese açık. Saatler {city} saatiyle, UTC+3.',
      subscribe: '+ takvimine abone ol',
      departing: 'Yakında kalkıyor',
      status: { today: 'bugün', tomorrow: 'yarın', inDays: '{n} gün sonra' },
      archiveTitle: 'Düzenlediğimiz tüm etkinlikler',
      archiveLead: 'Her yıl bir satır, her hafta bir hücre. Daha parlak hücrelerde birden fazla etkinlik var.',
      wall: {
        title: 'Afiş duvarı',
        lead: '{posters} afiş {events} etkinliği duyurdu. Görmek için birinin üzerine gel; sayı, o afişin kaç etkinliği duyurduğunu gösterir.'
      },
      glossary: {
        title: 'Kullandığımız kelimeler',
        lead: 'Sohbetlerimizde ve paylaşımlarımızda göreceğin kısaltmalar.',
        items: {
          hhs: '<b>HHS</b>: Happy Hacking Space, yani biz.',
          weekly: '<b>Weekly</b>: HHS Weekly, mekândaki haftalık buluşmamız.',
          hhh: '<b>HHH</b>: Happy Hacker Hour, bir kafede aylık akşam buluşmamız.',
          at: '<b>@yer</b>: birinin şu an nerede olduğu. “@nevada”, {city}’daki Nevada kafede demek.'
        }
      },
      years: 'Yıllar',
      year: {
        summary: '{events}, {oneOffs}',
        summaryWithSeries: '{events}, {oneOffs}, {series}',
        eventsOne: '{n} etkinlik',
        eventsOther: '{n} etkinlik',
        oneOffs: '{n} tek seferlik',
        series: '{n} seri'
      }
    },
    detail: {
      departed: 'kalktı: {day}',
      canceled: 'iptal: {day}',
      departing: 'kalkıyor: {day}',
      seriesNumber: 'Bu etkinliğin arşivdeki {n}. tekrarı',
      time: '{year}, {start} ile {end} arası, {city} saatiyle',
      canceledNote: 'Bu etkinlik iptal edildi.',
      where: 'yer',
      directions: 'yol tarifi',
      repeats: 'tekrar',
      hostedBy: 'ev sahibi',
      attend: 'Katılmak için topluluğa katıl',
      addToCalendar: 'Takvime ekle',
      next: 'Sırada ne kalkıyor, gör',
      recording: {
        label: 'Kaydı oynat',
        note: 'YouTube oynatıcısını yükler'
      }
    },
    collection: {
      comingUp: 'Yaklaşan',
      past: 'Geçmiş'
    },
    hackathons: {
      metaDescription: 'Happy Hacking Space’in {city} şehrinde düzenlediği hackathonlar ve code jam’ler.',
      title: 'Hackathonlar',
      lead: 'Bir hafta sonu, bu şehirden bir problem ve cevabı inşa etmeye karar veren insanlarla dolu bir oda. Kültürel miras, ulaşım, code jam’ler.',
      guide: 'kazanma rehberimiz',
      empty: 'Şu an planlanmış bir hackathon yok. Bir tane düzenlemek ister misin? Kural #2 bu.',
      partners: {
        title: 'Ortaklarla düzenlediklerimiz',
        lead: '{city} ayağı olan dünya çapındaki hackathonlar, başkalarıyla birlikte.',
        spaceApps2026: 'İki gün, ücretsiz, NASA’nın açık verisiyle. Bir üyemiz ikinci yılında Yerel Lider’di; HHS yerel organizasyon ortağıydı, mentorlar ve jüri topluluktan.',
        spaceApps2025: 'Organizasyon ekibinde, takımlara mentorlukta ve jüride HHS üyeleri.',
        daydream2025: 'Gençler için dünya çapındaki oyun jamı Daydream’in yerel ayağı. 24 saat, beş oyun.'
      }
    },
    workshops: {
      metaDescription: 'Happy Hacking Space’te uygulamalı atölyeler: yapay zekâ, Git, 3D baskı, elektronik ve daha fazlası.',
      title: 'Atölyeler',
      lead: 'Çocuklar ve kadınlar için yapay zekâ, korsan gibi Git, 3D baskı, piksel sanatı, elektronik laboratuvarları. Her atölyeyi, o konuyu önce kendisi öğrenmiş bir üye veriyor. Bilmek borçtur.',
      empty: 'Şu an planlanmış bir atölye yok. Öğretmeye değer bir şey mi biliyorsun? Bir tane düzenle.'
    },
    amas: {
      metaTitle: 'AMA’ler',
      metaDescription: 'Topluluğun konuşmak istediği insanlarla "bana her şeyi sor" oturumları.',
      title: 'Bana her şeyi sor',
      lead: 'Hep konuşmak istediğimiz birini çağırıyoruz, bütün topluluk da canlı soru sormaya geliyor.',
      empty: 'Şu an planlanmış bir AMA yok. Sırada kimi çağıralım? Toplulukta bize söyle.'
    }
  },
  visit: {
    metaTitle: 'Ziyaret',
    metaDescription: 'Happy Hacking Space’e ilk ziyaretin, {city}: ne zaman, nerede, yanına ne almalı.',
    title: 'İlk ziyaretin',
    lead: 'Başvuru yok, ücret yok. Bir etkinlik seç, gel, ilk kez geldiğini söyle. Biri sana etrafı gösterir.',
    when: 'ne zaman',
    directionsTo: 'Yol tarifi: {place}',
    fallback: 'HHS Weekly, her salı 19:00’da.',
    where: 'nerede',
    directions: 'Yol tarifi al',
    elsewhere: 'Bazı etkinlikler kafelerde ya da çevrimiçi oluyor. Her etkinliğin sayfasında nerede olduğu yazar.',
    bring: {
      label: 'getir',
      curiosity: 'Merak.',
      laptop: 'Varsa bir laptop. Yoksa da gel.',
      question: 'Takıldığın bir soru.'
    },
    steps: {
      join: { title: 'Topluluğa katıl', body: 'Her etkinlik WhatsApp topluluğunda duyurulur.' },
      pick: { title: 'Bir etkinlik seç', body: 'Başlamak için en kolayı salı günleri HHS Weekly.' },
      show: { title: 'Gel', body: 'İlk kez geldiğini söyle. Yolda üç kuralı oku.' },
      act: { title: 'Bir şey yap', body: 'Bir bug düzelt, bir soru sor, bildiğini öğret. Üyelik bu.' }
    },
    contact: {
      title: 'Önce bize yaz',
      body: 'Gelmeden önce soruların, vermek istediğin bir konuşma ya da getirmek istediğin bir okul grubu varsa <a>{email}</a> adresine yaz.'
    }
  },
  blog: {
    index: {
      metaDescription: 'Happy Hacking Space topluluğundan yazılar.',
      title: 'Blog',
      lead: 'Üyeler yaptıklarını ve öğrendiklerini yazıyor. Bilmek borçtur.',
      newsletterTitle: 'Bülten',
      newsletterLead: 'Yeni yazılar, yaklaşan etkinlikler ve yayına çıkanlar, yaklaşık ayda bir.',
      rss: 'Ya da <a>RSS</a> ile takip et.',
      all: 'Tümü',
      topics: 'Konular',
      topicNames: { security: "Güvenlik", ai: "Yapay zekâ ve veri", code: "Kod", opensource: "Açık kaynak", community: "Topluluk", ideas: "Fikirler" },
      search: "Yazılarda ara",
      language: "Dil",
      page: "Sayfa {n} / {total}",
      empty: "Eşleşen yazı yok.",
      clear: "Filtreleri temizle"
    },
    post: {
      author: "Yazar",
      topics: "Konular",
      published: "Yayın",
      minutes: "{n} dk okuma",
      tree: "İçindekiler",
      newer: "Daha yeni",
      older: "Daha eski",
      writeTitle: "Bloga yaz",
      writeBody: "Herkes yazı gönderebilir: bir yazı, lab çözümü, konuşma ya da deneme. GitHub’daki formu doldur; bir sorumlu okur ve yazı burada yayına girer.",
      writeCta: "Yazı gönder"
    },
    philosophy: {
      metaTitle: 'Felsefe',
      metaDescription: 'En iyi halimiz hacklerken, üretirken ve keşfederken.',
      title: 'Hackle. Üret. Keşfet.',
      quote: 'Hacking, mümkün olanın sınırlarını oyunbaz bir ruhla keşfetmek demektir. Oyunbaz bir zekâ gösteren işlerin hack değeri vardır.',
      origin: 'bu nereden geliyor'
    }
  },
  media: {
    live: {
      metaTitle: 'Canlı',
      metaDescription: 'Happy Hacking Space canlı yayını ve kayıtları.',
      title: 'Şu an',
      lead: 'Bu sayfadaki her şey kendiliğinden güncellenir: kapı, saat, sıradaki etkinlik ve gelen her push, review ve merge.',
      onAir: 'Yayında',
      stream: {
        title: 'Happy Hacking Space canlı yayını',
        label: 'Yayını yükle',
        note: 'Kick oynatıcısını yükler, o da kendi çerezlerini koyar'
      },
      statusNote: 'Yukarıdaki durum her 30 saniyede bir Kick üzerinden kontrol edilir. Yayın yokken geri sayım, sıradaki etkinliğin ne zaman başlayacağını gösterir.',
      onGithub: 'GitHub’da',
      recordings: 'Kayıtlar',
      recordingsLead: 'Topluluk kanalındaki en yeni yüklemeler, doğrudan kanalın akışından.',
      subscribe: 'YouTube’da abone ol',
      viewsOne: '{n} görüntülenme',
      viewsOther: '{n} görüntülenme',
      short: 'short',
      from: 'Kaynak: {title}'
    },
    stickers: {
      title: 'Çıkartmalar',
      metaDescription: 'Happy Hacking Space çıkartmaları.',
      lead: 'Buluşmalardaki her laptop bunlarla kaplı. Bir buluşmaya gel ve birkaç tane al. Soymak için üstüne gel.',
      names: {
        pixelated: 'Pixelated',
        believeIt: 'Believe it',
        frenz: 'Frenz',
        fanta: 'Fanta, HHS sürümü',
        minecraft: 'Minecraft, HHS sürümü'
      }
    }
  },
  about: {
    meta: {
      title: 'Hakkında',
      description: 'Happy Hacking Space, {city} şehrinde kâr amacı gütmeyen bir hackerspace. Nereden geldiğimizi de burada anlatıyoruz.'
    },
    header: {
      title: 'Mezopotamya’da hacker’lar için bir yuva',
      lead: '{city} şehrinde ve çevrimiçi olarak birlikte bir şeyler yapan hacker’lar, zanaatkârlar ve kâşifler. Hacking’den ne kastettiğimiz ve bunun nereden geldiği burada.'
    },
    hacking: {
      title: 'Hacking’den ne kastediyoruz',
      body: 'Mümkün olanın sınırlarını oyunbaz bir ruhla keşfetmek. Bir şeyin nasıl çalıştığını görmek için onu sökmek, kimsenin istemediği şeyi yapmak ve öğrendiğini paylaşmak. Kelime 1955’te bir model demiryolunda doğdu ve burada hâlâ bu anlama geliyor.',
      activities: {
        weekly: 'HHS Weekly, her salı 19:00’da, mekânda ve çevrimiçi.',
        fridays: 'Open Source Fridays: bir proje seçip yayına çıkarıyoruz.',
        workshops: 'Git, Docker, 3D baskı, yapay zekâ ve elektronik atölyeleri.',
        clubs: 'Kitap, oyun, spor, İngilizce ve rekabetçi programlama kulüpleri.',
        tools: 'Üyelerin yaptığı ve bakımını üstlendiği açık kaynak güvenlik araçları.'
      }
    },
    lineage: {
      title: 'Gelenek',
      hint: 'Yana kaydır. Her kayıt kendi hikâyesini açar.',
      milestones: {
        first: 'Happy Hacking Space ilk etkinliğini yapar.',
        workshop: 'İlk atölye: bir üye bildiğini öğretir.',
        ama: 'İlk AMA: sormak istediğimiz biri canlı yanıtlar.',
        hackathon: 'İlk hackathon: bir hafta sonu ve bu şehirden bir problem.',
        nth: '{n}. etkinlik.'
      },
      next: 'sırada',
      continues: 'Çizgi seninle devam ediyor.'
    },
    faq: {
      title: 'Sorular',
      items: {
        what: {
          q: 'HHS nedir?',
          a: 'Mezopotamya’da birlikte üreten hacker’lar, zanaatkârlar ve kâşiflerden oluşan, kâr amacı gütmeyen bir topluluk. {identity}'
        },
        join: {
          q: 'Nasıl katılabilirim?',
          a: 'WhatsApp topluluğuna katıl ya da yüz yüze etkinliklerden birine gel. Bu kadar.'
        },
        free: {
          q: 'Ücretsiz mi?',
          a: 'Evet. Katılmak ve çoğu etkinlik ücretsiz. Bazı özel atölyeler malzeme masrafını karşılamanı isteyebilir.'
        },
        code: {
          q: 'Kod yazmayı bilmem gerekiyor mu?',
          a: 'Hayır. Asıl mesele yeni başlayanlar. Merakını getir ve üç kuralı oku.'
        },
        run: {
          q: 'Etkinlik düzenleyebilir ya da proje başlatabilir miyim?',
          a: 'Evet. Kural #2, do-ocracy: bir şeyin yapılmasını istiyorsan, yap. Kural #3 de öğrendiğini öğret der.'
        }
      },
      more: 'Hâlâ merak mı ediyorsun? <visit>İlk ziyaretini planla</visit> ya da <join>topluluğa katıl</join>.'
    },
    legal: {
      title: 'yasal kimlik',
      legalName: 'Resmî ad',
      registry: 'Sicil',
      address: 'Adres',
      email: 'E-posta'
    }
  },
  projects: {
    meta: {
      title: 'Projeler',
      description: 'Happy Hacking Space topluluğunun yaptığı açık kaynak güvenlik, OSINT ve yapay zekâ araçları.'
    },
    tools: {
      vt: { summary: 'DVWA, Juice Shop ve WebGoat gibi kasıtlı olarak zafiyetli lab’ları terminalinden ayağa kaldır.' },
      sindoq: {
        meaning: 'kutu',
        summary: 'Güvenilmeyen, yapay zekâ üretimi kodu Docker, Podman, gVisor, Firecracker, Kubernetes ya da bulutta çalıştırmak için tek bir API.'
      },
      gakido: { summary: 'HTTP/1.1, 2 ve 3 üzerinden gerçek tarayıcıları taklit eden hızlı bir Python HTTP istemcisi.' },
      dit: {
        meaning: 'buldu',
        summary: 'Bir HTML sayfasının, formun ve formdaki her alanın ne işe yaradığını makine öğrenmesiyle söyler.'
      },
      funURL: { summary: 'URL’ler için İsviçre çakısı: ayrıştır, doğrula, değiştir, encode ve decode et, tekilleştir.' },
      pirebok: {
        meaning: 'cadı',
        summary: 'Payload’ları evrimsel aramayla geliştiren, yönlendirmeli bir adversarial fuzzer.'
      },
      metamaska: { summary: 'Zararlı payload’ları sınıflandırır: SQL injection, XSS, path traversal ve command injection.' },
      witness: { summary: 'Web kanıtını yakalar ve kriptografik bütünlükle mühürler, böylece gördüğünü kanıtlayabilirsin.' },
      osmctl: { summary: 'Terminalden OpenStreetMap: haritayı oku, ara, düzenle ve katkıda bulun.' },
      hush: { summary: 'MacBook çentiğinde sesini takip eden görünmez bir teleprompter. Yerelde çalışır.' },
      'awesome-hackathon': { summary: 'Hackathon’larda proje geliştirmene, tasarlamana ve kazanmana yardım edecek araçlar ve kaynaklar.' }
    },
    index: {
      lead: 'Yaptığımız her şey açık kaynak. Birini seç, issue’ları oku, pull request aç. Oryantasyonun tamamı bu.',
      patternHint: 'Her desen aracın adından tohumlanır. Çalıştırmak için üstüne gel.',
      issues: {
        title: 'Bir iş seç',
        lead: 'Henüz kimsenin üstlenmediği {count} açık issue. Yeni başlayanlara uygun olanlar önce gelir. Üzerinde çalıştığını yorum olarak yaz, sonra pull request aç.'
      },
      repos: {
        title: 'Tüm depolar',
        lead: '{count} aktif depo, en son push edilen önce. Her birinin burada README’siyle bir sayfası var.',
        pushed: 'push: {time}'
      },
      archived: {
        title: 'Arşivlenmiş',
        lead: 'Bitmiş ya da kenara konmuş. Hâlâ okunabilir, hâlâ fork’lanabilir.'
      },
      merges: {
        title: 'Bir yıllık merge’ler',
        recent: 'son merge’ler, {count} kişiden',
        byline: '{repo}, @{author}'
      },
      agents: {
        title: 'Ajanından kullan',
        lead: 'Her araç Claude Code, Codex ve Gemini CLI için bir skill olarak gelir.',
        mcp: 'Ya da ajanını bu siteye bağla:',
        skills: 'Skill’ler nasıl çalışır',
        all: 'Tüm depolar'
      }
    },
    repo: {
      archived: 'arşivlendi',
      pushed: 'push: {time}',
      kurdishFor: 'Kürtçede “{meaning}” demek',
      oak: 'meşedeki dalını gör',
      contribute: 'github’da katkıda bulun',
      noReadme: 'Bu deponun henüz README’si yok. Bir tane yazmak iyi bir ilk pull request olur.',
      install: 'kurulum',
      merged: 'son merge’ler',
      noMerges: 'Henüz merge edilmiş pull request yok. İlki seninki olabilir.',
      all: 'tüm projeler',
      commits: {
        title: '52 haftada {count} commit',
        label: 'Son 52 haftada {count} commit',
        week: '{count} commit',
        start: 'bir yıl önce',
        end: 'bu hafta'
      }
    }
  },
  people: {
    team: {
      meta: {
        title: 'İnsanlar',
        description: 'Happy Hacking Space’i yürüten gönüllüler ve onlarla birlikte üreten herkes.'
      },
      title: 'Hacker’lar tarafından, hacker’lar için.',
      lead: 'Herkesin çevresinde görmek istediği değişim olabileceği bir dünyaya inanıyoruz. {count} gönüllü kulüplere öncülük ediyor, mekânı yürütüyor ve salıları sürdürüyor.',
      photo: 'Happy Hacking Space ekibi bir arada',
      board: {
        title: 'Yönetim kurulu ve danışmanlar',
        roles: {
          founder: 'Kurucu ve Baş Hacking Sorumlusu',
          cofounder: 'Kurucu ortak ve Ninja'
        },
        seat: 'Adın burada olabilir',
        seatRole: 'Danışman',
        seatAsk: 'Danışmanlık yapmak ister misin? <a>Bize yaz.</a>'
      },
      units: {
        hq: {
          title: 'Merkez',
          lead: '{city} şehrindeki mekânı yürütür: araçlar, kulüpler ve haftalık buluşmalar.'
        },
        campus: {
          title: 'Kampüs Birimi',
          lead: 'Öğrencilerin kendi üniversitelerinde yürüttüğü kulüpler.'
        },
        school: {
          title: 'HHS NextGen',
          lead: 'Erken başlamak isteyen lise öğrencileri için.'
        }
      },
      teams: {
        openSource: {
          title: 'Açık kaynak',
          lead: 'Araçların bakımını yapar ve gönderilenleri inceler.'
        },
        academy: {
          title: 'Akademi ve kulüpler',
          lead: 'Kitap, yazı, dil ve oyun kulüpleri, bir de onların buluşmaya devam etmesini sağlayan insanlar.'
        },
        career: {
          title: 'Kariyer',
          lead: 'CV’ler, mülakatlar ve ilk işler.'
        },
        interns: {
          title: 'Stajyerler',
          lead: 'HHS’in gerçek parçalarını yürüterek öğreniyorlar.'
        },
        dicle: {
          title: 'HHS Dicle',
          lead: 'Dicle Üniversitesi.'
        },
        sirnak: {
          title: 'HHS Şırnak',
          lead: 'Şırnak Üniversitesi.'
        },
        highschool: {
          title: 'Sorumlular',
          lead: ''
        }
      },
      leadsSoon: 'Sorumlular yakında açıklanacak. <a>Kulüpler hakkında</a>',
      community: {
        title: 'Topluluk',
        lead: 'Unvan isteğe bağlı. Aşağıdaki herkes bir şey yayına çıkardı.'
      },
      more: 'Devamını oku',
      less: 'Daha az göster',
      shippers: {
        title: 'Burada kod yayına çıkaran herkes',
        lead: 'Açık kaynak projelerimizden birinde commit’i olan herkes. Unvan isteğe bağlı, commit değil. Meşedeki yapraklarını yakmak için bir yüz seç.',
        tipOne: '@{login}: {repos} projede {commits} commit',
        tipOther: '@{login}: {repos} projede {commits} commit'
      },
      alumni: {
        title: 'Teşekkürler',
        lead: 'Buradakilerin bir kısmını onlar yaptı, sonra devretti.'
      },
      outro: 'Burada kimse atanmadı. Her biri yapılması gereken bir şey gördü ve yaptı. Kural #2 bu ve liste herkese açık.'
    },
    support: {
      meta: {
        title: 'Destek',
        description: 'Happy Hacking Space’e nasıl destek olunur: zaman, beceri, mekân ve donanım.'
      },
      title: 'Destek',
      lead: 'Şu an para bağışı kabul etmiyoruz. Mekânı ayakta tutan şey zaman, beceri, oda ve donanım; bunların hepsini seve seve alırız.',
      ways: {
        teach: { title: 'Bir şey öğret', body: 'Bir atölye düzenle ya da konuşma yap. Bildiğimiz her şeyi burada biri bize öğretti.' },
        code: { title: 'Kod gönder', body: 'Her araç açık kaynak. Bir issue seç ve pull request aç.' },
        host: { title: 'Bize ev sahipliği yap', body: 'Bir akşamlığına bir oda, bir kafe köşesi ya da bir lab: etkinlikler böyle oluyor.' },
        hardware: { title: 'Donanım ödünç ver', body: 'Laptopu olmayanlar için laptop, kartlar, yazıcılar, parçalar.' },
        sponsor: { title: 'Bir etkinliğe sponsor ol', body: 'Bir hackathon ya da atölye hafta sonu için çay, yemek ve ödüller.' },
        bring: { title: 'İnsan getir', body: 'Meraklı birine salılardan bahset. Çoğumuz böyle geldik.' }
      },
      roles: {
        title: 'Açık roller',
        body: 'Ücretli pozisyon yok, şu an başvurulacak açık bir rol de yok. Buradaki her rol gönüllü ve çoğu, biri kimse istemeden işi yaptığı için ortaya çıktı. Do-ocracy bu.',
        team: 'Yapanlarla tanış'
      },
      institutions: {
        title: 'kurumlar için',
        body: '{identity} Ortaklık ve hibe talepleri için: <a>{email}</a>.'
      }
    },
    contact: {
      meta: {
        title: 'İletişim',
        description: 'Happy Hacking Space’e ulaşmanın tüm yolları.'
      },
      title: 'İletişim',
      lead: 'Bize yaz ya da zaten bulunduğun yerde bizi bul.',
      email: {
        title: 'e-posta',
        body: 'Konuşmalar, ortaklıklar, okul ziyaretleri, basın. Her birini bir insan okuyor.'
      },
      post: {
        title: 'posta',
        visit: 'onun yerine bir ziyaret planla'
      },
      groups: {
        talk: 'konuş',
        watch: 'izle ve dinle',
        follow: 'takip et',
        build: 'üret'
      },
      channels: {
        whatsapp: 'WhatsApp topluluğu',
        podcast: 'Spotify’da podcast'
      }
    }
  },
  policy: {
    conduct: {
      meta: {
        title: 'Davranış kuralları',
        description: 'Happy Hacking Space’te birbirimize nasıl davrandığımız ve bir sorunu nasıl bildirebileceğin.'
      },
      title: 'Davranış kuralları',
      lead: 'Kısası kural #1: birbirinize harika davranın. Uzunu aşağıda, bir sorunu nasıl bildireceğinle birlikte.',
      report: {
        title: 'bir sorun bildir',
        body: '<a>{email}</a> adresine yaz ya da herhangi bir ekip üyesine yüz yüze söyle. Bildirimler gizli tutulur.'
      },
      rules: 'üç kural',
      unavailable: 'Metnin tamamı şu an yüklenemedi.'
    },
    security: {
      meta: {
        title: 'Güvenlik',
        description: 'Happy Hacking Space projelerindeki bir zafiyet nasıl bildirilir.'
      },
      title: 'Zafiyet bildir',
      lead: 'Güvenlik araçları yapıyoruz, bu yüzden bildirimleri ciddiye alıyoruz. Önce bize söylediğin için teşekkürler.',
      unavailable: 'Politika şu an yüklenemedi.'
    },
    brand: {
      meta: {
        title: 'Marka',
        description: 'Happy Hacking Space logoları, renkleri, yazı tipleri ve çıkartmaları.'
      },
      title: 'Marka',
      lead: 'HHS ile ya da HHS hakkında bir şey yapan herkes için logolar, renkler ve yazı tipleri. Özgürce kullan; bayrağı sarı tut.',
      download: 'Hepsini indir (.zip)',
      logos: {
        title: 'Logolar',
        flagColor: { label: 'Bayrak, renkli', download: 'Bayrağı indir, renkli' },
        flagWhite: { label: 'Bayrak, beyaz', download: 'Bayrağı indir, beyaz' },
        wordmarkWhite: { label: 'Yazı logosu, beyaz', download: 'Yazı logosunu indir, beyaz' },
        wordmarkBlack: { label: 'Yazı logosu, siyah', download: 'Yazı logosunu indir, siyah' }
      },
      alive: {
        title: 'Bayrak canlı',
        body: 'Web’de bayrak Hayat Oyunu hücreleriyle çizilir ve hacker amblemi olan planörler fırlatır. Ekranlar ve hareket için hücreli sürümü, baskı için vektör bayrağı kullan.',
        why: 'neden planörler'
      },
      colors: {
        title: 'Renkler',
        notes: {
          flag: 'Tek vurgu rengi. Canlı hücreler, bağlantılar, bayrağın kendisi.',
          night: 'Arka plan.',
          mortar: 'Metin; adını {city} bazalt taşlarının arasındaki kireçten alır.',
          dust: 'İkincil metin.',
          ash: 'Etiketler ve meta veriler.'
        }
      },
      type: {
        title: 'Yazı tipi',
        roles: {
          doto: 'Başlık. Hayat Oyunu’yla aynı hücrelerden yapılmış, nokta vuruşlu bir yazı tipi.',
          departure: 'Etiketler, saatler, terminal.',
          geist: 'Okuduğun her şey.'
        }
      },
      stickers: {
        title: 'Çıkartmalar',
        body: '<a>Tüm çıkartmaları gör</a>, sonra gerçeklerini bir buluşmada al.'
      }
    }
  },
  clubs: {
    meta: {
      title: 'Kulüpler',
      description: 'Dicle Üniversitesi ve Şırnak Üniversitesi’ndeki Happy Hacking Space kulüpleri ve kendi üniversitende ya da lisende nasıl bir tane kurabileceğin.'
    },
    title: 'Kulüpler',
    lead: 'Happy Hacking Space’in iki üniversitede kulübü var. Öğrenciler kendi kampüslerinde buluşuyor, kendi etkinliklerini düzenliyor ve {city} şehrindeki mekânla aynı üç kurala uyuyor.',
    startCta: 'Kulüp kur',
    labels: {
      university: 'üniversite',
      city: 'şehir',
      people: 'kişi',
      events: 'etkinlik'
    },
    list: {
      dicle: {
        university: 'Dicle Üniversitesi',
        city: '{city}'
      },
      sirnak: {
        university: 'Şırnak Üniversitesi',
        city: 'Şırnak'
      }
    },
    soon: {
      title: 'Sorumlular yakında açıklanacak',
      body: 'Burada okuyor ve yürütmeye yardım etmek mi istiyorsun? <a>Bize yaz</a>.'
    },
    noEvents: 'Henüz etkinlik yok. İlki burada listelenecek.',
    highSchool: {
      title: 'Liseler de',
      body: 'HHS NextGen aynı fikri liselere taşıyor. Bir lise de tıpkı bir üniversite gibi kulüp kurabilir.',
      ledBy: 'Sorumlu: {name}.'
    },
    start: {
      title: 'Okulunda bir kulüp kur',
      lead: 'Ücret yok, başvuru formu yok. Bir şeyler yapmak isteyen birkaç kişi, bir oda ve düzenli bir saat yeterli.',
      steps: {
        friends: {
          title: 'İki üç arkadaş bul',
          body: 'Sınıf arkadaşların, laboratuvar eşin, başka bölümden biri. Bir kulüp, birlikte öğrenmek isteyen birkaç kişiyle başlar.'
        },
        write: {
          title: 'Bize yaz',
          body: 'Okulunu, kim olduğunu ve ne yapmak istediğini anlat: <a>{email}</a>. Seninle birlikte konuşup planlarız. Daha hızlı yanıt için <wa>WhatsApp topluluğumuzda</wa> sor.'
        },
        first: {
          title: 'İlk buluşmayı yap',
          body: 'Bir oda ayarla, laptopları getirin, öğrenmek ya da yapmak için tek bir şey seçin. Küçük olması sorun değil.'
        },
        weekly: {
          title: 'Her hafta sürdür',
          body: 'Aynı gün, aynı saat, her hafta. Düzenli bir buluşma büyük bir buluşmadan daha önemlidir: HHS Weekly de her salı böyle yapılıyor.'
        }
      }
    },
    rules: {
      title: 'Aynı üç kural',
      lead: 'Kulüp, Happy Hacking Space’in bir parçasıdır; bu yüzden mekânın uyduğu kurallarla yürür.'
    },
    offer: {
      title: 'Bizim katkımız',
      items: {
        firstEvent: 'İlk etkinliğinizi planlamak ve düzenlemek için yardım.',
        speakers: 'Konuşmalar için topluluktan konuşmacılar.',
        playbook: 'Bizde neyin işe yaradığı, neyin yaramadığı.',
        stickers: '<a>Çıkartmalar</a>.'
      },
      not: 'Kulüplere para desteği vermiyor, donanım dağıtmıyoruz. Bir kulüp üyeleriyle yürür.'
    },
    close: {
      title: 'Sıradaki senin okulun mu?',
      body: 'Okulunu, şehrini ve kimlerin olduğunu <a>{email}</a> adresine yaz.'
    }
  },
  care: {
    parents: {
      meta: {
        title: 'Veliler için',
        description: 'Happy Hacking Space nedir, gençler orada ne yapar, ücreti nedir ve yürütenlere nasıl ulaşılır.'
      },
      title: 'Veliler için',
      lead: 'Çocuğunuz bir hackerspace’e gelmek istiyor. Orada neler olduğu, kimlerin bulunduğu, eve neler götüreceği ve gelip kendi gözünüzle nasıl görebileceğiniz burada.',
      proof: {
        label: 'şimdiye kadar',
        events: '{year} yılından beri etkinlik',
        workshops: 'atölye ve konuşma',
        people: 'kişi açık kaynağımıza katkı verdi',
        cost: 'lira katılım ücreti'
      },
      evening: {
        label: 'hhs’te bir akşam',
        title: 'Haftalık buluşma nasıl geçiyor',
        lead: 'Her {day}, aynı saatte, aynı yerde. Akşam şöyle geçiyor.',
        steps: {
          arrive: { title: 'Gel', body: 'Kapılar açılır. Yeni gelenler karşılanır ve yanına oturacakları birini bulur.' },
          hello: { title: 'Merhaba de', body: 'Kısa bir tur: kimsin ve ne üzerinde çalışıyorsun. “Henüz bir şey yok” demek de olur.' },
          work: { title: 'Bir şeyler yap', body: 'İnsanlar eşleşir, birbirine yardım eder; kod, elektronik ya da merak ettikleri her neyse onun üzerinde çalışır.' },
          share: { title: 'Yaptığını göster', body: 'İsteyen yaptığını gösterir. Küçük şeyler de sayılır.' },
          home: { title: 'Eve dön', body: 'Buluşma, etkinlik sayfasında yazan saatte biter.' }
        }
      },
      gain: {
        label: 'eve ne götürüyorlar',
        title: 'Görünen beceriler',
        items: {
          portfolio: { title: 'Herkese açık bir portfolyo', body: 'Çalışmaları kendi adlarıyla GitHub’da yer alır. Üniversiteler ve işverenler yalnızca ne okuduklarını değil, ne yaptıklarını da görebilir.' },
          speak: { title: 'Konuşma özgüveni', body: 'Önce bir projeyi bir salona anlatmak, sonra bir atölye yürütmek: çekingen yeni başlayanlar burada böyle öğretmen olur.' },
          team: { title: 'Başkalarıyla çalışmak', body: 'Gerçek projeler; kod incelemeleri, teslim tarihleri ve takılan birine yardım etmek demek.' },
          network: { title: 'Öğrenebilecekleri insanlar', body: 'Mühendisler, araştırmacılar ve birkaç yıl önden giden öğrenciler, her hafta aynı odada, kendi şehirlerinde.' }
        }
      },
      visit: {
        title: 'İlk seferinde onunla gelin',
        body: 'Veliler her buluşmaya gelebilir. Oturun, düzenleyicilerle tanışın, aklınıza takılan her şeyi sorun.',
        next: 'Sıradaki buluşma: {when}, {place}',
        none: 'Sıradaki buluşma etkinlikler sayfasında yer alacak.',
        cta: 'Nasıl gelineceğini görün',
        write: 'Ya da önce bize yazın'
      },
      what: {
        label: 'nedir',
        title: 'Bir şeyler yaparak öğrenilen bir yer',
        body: 'Happy Hacking Space, {city} şehrinde bir şeyleri söküp anlamayı, yenilerini yapmayı ve birbirine öğretmeyi seven insanlardan oluşan bir topluluk. {identity}',
        hacking: 'Burada hacking merak demek: bir şeyin nasıl çalıştığını keşfetmek ve kendine ait bir şey yapmak. Başkalarının sistemlerine izinsiz girmekle hiçbir ilgisi yok.'
      },
      do: {
        label: 'ne yapıyorlar',
        title: 'Gençler burada ne yapıyor',
        items: {
          weekly: 'Haftalık buluşmaya gelip insanlarla tanışıyor ve merak ettikleri her neyse onun üzerinde çalışıyorlar.',
          workshops: 'Uygulamalı atölyelerde öğreniyorlar: Git, elektronik, 3D baskı, programlama ve daha fazlası.',
          projects: 'Başkalarıyla birlikte projeler yapıp bunları açık kaynak olarak yayımlıyorlar.',
          teach: 'Öğrendiklerini öğretiyorlar. Bir şeyi anlamanın en iyi yolu onu anlatmaktır.',
          clubs: 'Kitap, oyun, spor, İngilizce ya da rekabetçi programlama kulüplerine katılıyorlar.'
        }
      },
      facts: {
        cost: {
          label: 'ücret',
          value: 'Katılım ücretsiz',
          body: 'Katılmak ve çoğu etkinlik ücretsiz. Bazı özel atölyeler malzeme masrafını karşılamanızı isteyebilir. Para bağışı kabul etmiyoruz.'
        },
        where: {
          label: 'nerede',
          value: 'Herkese açık yerlerde',
          body: 'Buluşmalar herkese açık kafelerde ve {city} şehrindeki mekânımızda yapılıyor. Bazı etkinlikler çevrimiçi. Her <events>etkinlik sayfasında</events> tam yer ve saat yazar.'
        },
        who: {
          label: 'kimler',
          value: 'Merak eden herkes',
          body: 'Deneyim gerekmez. Gençler için bir Lise Birimi, öğrenciler için de <clubs>üniversite kulüpleri</clubs> var.'
        }
      },
      people: {
        label: 'kim yürütüyor',
        title: 'Çalışanlar değil, gönüllüler',
        body: 'HHS’i topluluktan gönüllüler yürütür. Kim olduklarını <team>ekip sayfasında</team> görebilir, herhangi biriyle bir etkinlikte konuşabilirsiniz.'
      },
      safety: {
        label: 'güvenlik',
        title: 'Temel ilkeler',
        rules: 'Herkes aynı kurallara uyar:',
        conduct: 'Her etkinlikte ve çevrimiçi alanlarımızda <conduct>davranış kuralları</conduct> geçerlidir.',
        more: 'Etkinliklerde ve çevrimiçinde güvenliği nasıl sağladığımız ve bir sorunu nasıl bildireceğiniz: <safety>Güvenli ortam</safety>.'
      },
      contact: {
        title: 'Bizimle konuşun',
        body: 'Her türlü sorunuz için <a>{email}</a> adresine yazın ya da çocuğunuzla bir etkinliğe gelip oradaki insanlarla tanışın.'
      },
      faq: {
        title: 'Sorular',
        items: {
          cost: {
            q: 'Bir ücreti var mı?',
            a: 'Katılmak ve çoğu etkinlik ücretsiz. Bazı özel atölyeler malzeme masrafını karşılamanızı isteyebilir. Para bağışı kabul etmiyoruz.'
          },
          experience: {
            q: 'Çocuğumun kod yazmayı bilmesi gerekiyor mu?',
            a: 'Hayır. Yeni başlayanlar her zaman hoş karşılanır ve çoğumuz hiçbir şey bilmeden başladık. Merak yeterli.'
          },
          age: {
            q: 'Çocuğumun kaç yaşında olması gerekiyor?',
            a: '{email} adresine çocuğunuzun yaşını yazın, hangi etkinliklerin ona uygun olduğunu söyleyelim. Gençler için Lise Birimi var, üniversite öğrencilerinin de kendi kulüpleri.'
          },
          adults: {
            q: 'Etkinlikte sorumlu kim?',
            a: 'Her etkinliği ekipten gönüllü düzenleyiciler yürütür. Herhangi birine istediğiniz an her şeyi sorabilir ya da önce ekip sayfasında onlarla tanışabilirsiniz.'
          },
          come: {
            q: 'Ben de gelebilir miyim?',
            a: 'Evet. Etkinlikler herkese açık ve birlikte gelmek, yeri kendi gözünüzle görmenin iyi bir yolu.'
          },
          where: {
            q: 'Etkinlikler nerede ve ne zaman yapılıyor?',
            a: 'En kolay başlangıç haftalık buluşma. Her etkinlik sayfasında tam yer ve saat yazar; bazı etkinlikler çevrimiçi.'
          },
          photos: {
            q: 'Etkinliklerde fotoğraf çekiliyor mu?',
            a: 'Evet, bazıları bu sitede yer alıyor. Herkes {email} adresine yazarak fotoğraflarda yer almamayı ya da bir fotoğrafın kaldırılmasını isteyebilir.'
          },
          other: {
            q: 'Sorum burada yok.',
            a: '{email} adresine yazın. Ekipten biri okuyup yanıtlayacak.'
          }
        }
      }
    },
    safety: {
      meta: {
        title: 'Güvenli ortam',
        description: 'Happy Hacking Space etkinliklerini ve çevrimiçi alanlarını nasıl güvenli tutuyor ve bir sorun nasıl bildirilir.'
      },
      title: 'Güvenli ortam',
      lead: 'HHS’te herkes kendini güvende hissetmeli, yüz yüze de çevrimiçinde de. Beklentilerimiz ve bir şeyler ters gittiğinde ne yapacağın burada.',
      report: {
        label: 'bir sorun bildir',
        body: '<a>{email}</a> adresine yaz ya da etkinlikte bir düzenleyiciyle konuş. Kanıt gerekmez, emin olman da gerekmez.'
      },
      principles: {
        label: 'ilkeler',
        title: 'Beklentilerimiz',
        rules: 'Her yerde aynı kurallar geçerli:',
        conduct: '<conduct>Davranış kurallarımız</conduct> neyin kabul edilemez olduğunu açıkça yazar. Her etkinlikte ve her çevrimiçi alanda geçerlidir.'
      },
      events: {
        label: 'etkinliklerde',
        title: 'Yüz yüze',
        items: {
          public: 'Buluşmalar herkese açık yerlerde yapılır: kafelerde ve {city} şehrindeki mekânımızda. Her etkinlik sayfasında tam yer ve saat yazar.',
          open: 'Etkinlikler herkese açık. Veliler, arkadaşlar ve ilk kez gelenler gelip görebilir.',
          organizers: 'Bir şey ters geliyorsa hemen bir düzenleyiciye söyle.',
          leave: 'Her zaman uzaklaşabilir ya da ayrılabilirsin. Kimse hoşlanmadığı bir durumda kalmak zorunda değil.'
        }
      },
      online: {
        label: 'çevrimiçi',
        title: 'Çevrimiçi alanlarımızda',
        body: 'Topluluk <whatsapp>WhatsApp</whatsapp> ve <discord>Discord</discord> üzerinde konuşuyor. Davranış kuralları orada da odadaki gibi geçerli.',
        items: {
          personal: 'Kişisel bilgilere dikkat et: adresin, telefon numaran ya da okulun. Yalnızca paylaşmak istediğini paylaş.',
          dm: 'Biri sana özelden seni rahatsız eden bir şekilde yazarsa yanıt vermeyi bırakabilir ve bize söyleyebilirsin.',
          report: 'Çevrimiçi bir şeyi bildirmek de aynı şekilde işler: bize yaz, mümkünse ekran görüntüsü ekle.'
        }
      },
      photos: {
        label: 'fotoğraflar ve gizlilik',
        title: 'Fotoğraflar',
        body: 'Etkinliklerde fotoğraf çekiyoruz ve bazıları bu sitede yer alıyor. Fotoğraflarda olmak istemiyorsan fotoğraf çeken kişiye söyle. Bir fotoğrafın kaldırılması için <a>{email}</a> adresine yaz. Ayrıntılar <privacy>gizlilik politikasında</privacy>.'
      },
      after: {
        label: 'bildirimden sonra',
        title: 'Sonra ne olur',
        items: {
          read: 'Her bildirimi okuruz.',
          decide: 'Mekânı yürütenler, davranış kurallarına göre ne yapılacağına karar verir: bir konuşmadan birinden ayrılmasını istemeye kadar.',
          ask: 'Bildiriminin nasıl sonuçlandığını öğrenmek istersen bize sor.'
        }
      },
      software: 'Projelerimizden birinde bir zafiyet mi buldun? O başka bir konu: <security>güvenlik politikasına</security> bak.',
      contacts: {
        label: 'iletişim',
        email: 'E-posta',
        event: 'Etkinlikte',
        eventBody: 'Herhangi bir düzenleyici',
        online: 'Çevrimiçi',
        onlineBody: 'Bir düzenleyiciye mesaj at ya da bize e-posta gönder'
      }
    }
  },
  legal: {
    shared: {
      updated: 'Son güncelleme: {date}',
      contents: 'bu sayfada',
      note: {
        title: 'sade dil',
        body: 'Bu, sade dille yazılmış bir sürümdür. Hukuken bağlayıcı bir sürüm daha sonra yayımlanacak. Soruların mı var? <mail>{email}</mail> adresine yaz.'
      }
    },
    privacy: {
      meta: {
        title: 'Gizlilik',
        description: 'Happy Hacking Space web sitesinin verilerinle ne yaptığı ve Kişisel Verilerin Korunması Kanunu (KVKK) kapsamındaki hakların.'
      },
      title: 'Gizlilik',
      lead: 'Bu sitenin tamamını hesap açmadan okuyabilirsin ve kimseyi takip etmiyoruz. Sitenin tam olarak neyi işlediği burada.',
      sections: {
        controller: {
          title: 'Biz kimiz',
          p1: '{publicName}, kayıtlı, kâr amacı gütmeyen bir dernek olan {legalName} adlı derneğin kamuya açık adıdır ({registry}). 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında bu web sitesi için veri sorumlusu dernektir.',
          p2: 'Adres: {address}. E-posta: <mail>{email}</mail>.'
        },
        collect: {
          title: 'Neyi, neden topluyoruz',
          p1: 'Siteyi okumak senden hiçbir şey istemez. Sitenin işlediği her şey şunlardır:',
          list: {
            newsletter: '<b>Bülten.</b> Kaydolursan girdiğin adı ve e-posta adresini, bültenimizi gönderen hizmet olan Loops’a, web sitesi üzerinden yapılmış bir kayıt olarak işaretleyip iletiriz. Bunları yalnızca sana bülteni göndermek için kullanırız. Gmail adreslerinde, tek bir gelen kutusunun birden çok kez kaydolamaması için önce noktaları ve "+" eklerini kaldırırız. Bu işleme açık rızana dayanır; rızanı istediğin zaman geri alabilirsin.',
            spam: '<b>Spam koruması.</b> Kayıt formu gönderildiğinde sunucumuz IP adresini yaklaşık on dakika boyunca bellekte tutar; böylece aynı adresten bu süre içinde üçten fazla kayıt yapılamaz. IP adresin hiçbir zaman diske yazılmaz ve kimseyle paylaşılmaz. Formda ayrıca botları yakalamak için gizli bir alan bulunur ve formun ne kadar süre açık kaldığı not edilir; ikisi de saklanmaz.',
            logs: '<b>İstek kayıtları.</b> Açtığın her sayfa barındırma sağlayıcımızdan geçer; sağlayıcının sunucuları IP adresin, istenen adres, zaman ve tarayıcın gibi teknik bilgileri kaydeder. Bu kayıtlar siteyi çalıştırmak ve korumak için kullanılır. Sitede yaptığın aramalar da diğer istekler gibi kendi sunucumuza gelir; bunları saklamayız.',
            language: '<b>Dil.</b> Tarayıcın, ziyaret ettiğin her web sitesine hangi dilleri tercih ettiğini bildirir. İlk ziyaretinde siteyi senin dilinde göstermek için bunu kullanırız ve saklamayız.',
            email: '<b>Mesajlar.</b> Bize yazarsan gönderdiğin içerik bize ulaşır ve onu sana yanıt vermek için kullanırız.',
            people: '<b>Sitedeki kişiler.</b> Ekip sayfasında ekip üyelerinin adları ve fotoğrafları yer alır, etkinlik sayfalarında etkinliklerimizden fotoğraflar olabilir, etkinlik akışında da projelerimize katkıda bulunan kişilerin herkese açık GitHub kullanıcı adları görünür. Bir yerde yer alıyorsan ve bunun değiştirilmesini ya da kaldırılmasını istiyorsan bize yaz.'
          }
        },
        storage: {
          title: 'Çerezler ve tarayıcı depolaması',
          p1: 'Site bir çerez ve bir tarayıcı depolama öğesi kullanır. İkisi de yalnızca sitenin çalışması için vardır ve hiçbiri seni takip etmez.',
          list: {
            lang: '<code>hhs-lang</code> (çerez): yalnızca dil seçiciden bir dil seçtiğinde, sitenin seçimini hatırlaması için konur. Bir dil kodu içerir ve bir yıl sonra sona erer.',
            ctf: '<code>hhs-ctf</code> (yerel depolama): gizli capture-the-flag oyununu oynarsan hangi bayrakları bulduğunu hatırlar. Tarayıcından hiç çıkmaz.'
          }
        },
        never: {
          title: 'Yapmadıklarımız',
          list: {
            tracking: 'Analitik, takip pikseli ya da reklam betiği yok.',
            ads: 'Reklam yok; verilerini kimseye satmıyor ya da kiralamıyoruz.',
            profiling: 'Profilleme yok, hakkında otomatik kararlar da yok.',
            fonts: 'Dışarıdan yazı tipi ya da betik hizmeti yok: yazı tipleri bu siteden sunulur.'
          }
        },
        thirdParties: {
          title: 'Üçüncü taraflar',
          p1: 'Birkaç özellik başka hizmetleri içerir. Tarayıcın başka bir hizmetten bir şey yüklediğinde, o hizmet IP adresini ve tarayıcı bilgilerini görür ve bunları kendi gizlilik politikasına göre işler.',
          list: {
            loops: '<b>Loops</b> bülten abonelerini saklar ve bülteni gönderir. Yurt dışında yerleşiktir; bu yüzden kaydolduğunda adın ve e-posta adresin yurt dışına aktarılır.',
            hosting: '<b>Barındırma sağlayıcımız</b> siteyi sunar ve yukarıda anlatılan istek kayıtlarını tutar.',
            youtube: '<b>YouTube.</b> Canlı sayfadaki ve etkinlik sayfalarındaki kayıtlar, oynatıcıyı YouTube’un gelişmiş gizlilik modunda (youtube-nocookie.com) ve yalnızca oynata bastıktan sonra yükler. O zamana kadar küçük resimler kendi sunucumuz üzerinden gelir ve tarayıcın YouTube ile bağlantı kurmaz.',
            kick: '<b>Kick.</b> Canlı yayın oynatıcısı yalnızca oynata bastıktan sonra yüklenir.',
            github: '<b>GitHub.</b> GitHub’dan gösterdiğimiz her şeyi, profil resimleri dahil, sunucumuz çeker; bu yüzden siteyi okurken tarayıcın GitHub ile bağlantı kurmaz.',
            links: 'GitHub, WhatsApp ya da sosyal ağlar gibi başka sitelere verilen <b>bağlantılar</b>, seni o sitelere yalnızca bağlantıya tıkladığında bağlar.'
          }
        },
        retention: {
          title: 'Ne kadar süre saklıyoruz',
          list: {
            newsletter: '<b>Bülten:</b> herhangi bir bültendeki bağlantıyla ya da bize yazarak abonelikten çıkana kadar. Ardından seni listeden çıkarırız.',
            spam: '<b>Spam koruması için IP adresi:</b> yaklaşık on dakika, yalnızca bellekte.',
            logs: '<b>İstek kayıtları:</b> barındırma sağlayıcımız onları tuttuğu sürece.',
            storage: '<b>Çerez ve yerel depolama:</b> kendi tarayıcında, süreleri dolana ya da sen silene kadar.'
          }
        },
        rights: {
          title: 'Hakların',
          p1: 'KVKK’nın 11. maddesi uyarınca şu haklara sahipsin:',
          list: {
            learn: 'kişisel verilerinin işlenip işlenmediğini öğrenme;',
            info: 'işlenmişse buna ilişkin bilgi talep etme;',
            purpose: 'işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme;',
            recipients: 'yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme;',
            correct: 'eksik veya yanlış işlenmişse düzeltilmesini isteme;',
            erase: '7. maddede öngörülen şartlar çerçevesinde silinmesini veya yok edilmesini isteme;',
            notify: 'bu düzeltme ve silme işlemlerinin, verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme;',
            object: 'münhasıran otomatik sistemlerle analiz edilmesi sonucunda aleyhine bir sonuç çıkmasına itiraz etme;',
            compensation: 'kanuna aykırı işlenmesi sebebiyle zarara uğrarsan zararın giderilmesini talep etme.'
          },
          p2: 'Bu haklardan herhangi birini kullanmak için <mail>{email}</mail> adresine yaz ya da yukarıdaki adrese mektup gönder. Kim olduğunu ve ne talep ettiğini belirt. KVKK, başvurunu en geç 30 gün içinde ve kural olarak ücretsiz yanıtlamamızı gerektirir.',
          p3: 'Yanıtımızdan memnun kalmazsan Kişisel Verileri Koruma Kurulu’na şikâyette bulunabilirsin.'
        },
        children: {
          title: 'Çocuklar',
          p1: 'Etkinliklerimiz yetişkinlerin yanı sıra gençlere de açık. Web sitesinin kendisi, bültene kaydolmadıkça genç ya da yetişkin kimseden hiçbir şey toplamaz. Bir ebeveyn ya da vasiysen ve çocuğunun senin onayın olmadan kaydolduğunu düşünüyorsan bize yaz, adresi kaldıralım.'
        },
        changes: {
          title: 'Değişiklikler',
          p1: 'Site verileri işleme biçimini değiştirdiğinde bu sayfayı ve en üstteki tarihi güncelleriz.'
        }
      }
    },
    terms: {
      meta: {
        title: 'Kullanım koşulları',
        description: 'Happy Hacking Space web sitesinin kullanım koşulları: içerik, lisanslar, etkinlikler, mağaza ve sorumluluk.'
      },
      title: 'Kullanım koşulları',
      lead: 'Bu web sitesini kullanmanın kuralları, kısa ve sade bir dille.',
      sections: {
        operator: {
          title: 'Siteyi kim işletiyor',
          p1: 'Bu web sitesi, kayıtlı, kâr amacı gütmeyen bir dernek olan {legalName} ({registry}) tarafından işletilir ve kamuoyunda {publicName} adıyla bilinir.',
          p2: 'Adres: {address}. E-posta: <mail>{email}</mail>.'
        },
        use: {
          title: 'Siteyi kullanmak',
          p1: 'Siteyi kullanmak ücretsizdir ve hesap gerektirmez. Siteyi okumak, bağlantılarını paylaşmak, akışlarını, takvimini ve makine tarafından okunabilir uç noktalarını kullanmak serbesttir.',
          p2: 'Lütfen siteye saldırma, onu aşırı yükleme ve onu yasaları çiğnemek için kullanma. Bir güvenlik sorunu bulursan <security>güvenlik politikamız</security> üzerinden bildir.'
        },
        content: {
          title: 'İçerik ve lisanslar',
          list: {
            projects: '<b>Projeler</b> açık kaynaktır; her biri kendi deposundaki lisansa tabidir.',
            site: '<b>Sitedeki metinler ve fotoğraflar</b>, aksi belirtilmedikçe {publicName}’e aittir.',
            brand: '<b>Adımız ve logolarımız:</b> hepsi ve nasıl kullanılacakları <brand>marka sayfasında</brand>.'
          }
        },
        events: {
          title: 'Etkinlikler ve davranış kuralları',
          p1: 'Çevrimiçi ya da yüz yüze etkinliklerimize katılmak, <conduct>davranış kurallarımıza</conduct> uymak anlamına gelir. Orada bir sorunun nasıl bildirileceği de anlatılır.'
        },
        shop: {
          title: 'Mağaza',
          p1: 'Bir mağaza hazırlanıyor. Ödemeler açıldığında, herhangi bir şey satın alınabilmeden önce satış koşulları orada yayımlanacak.'
        },
        warranty: {
          title: 'Garanti yok',
          p1: 'Siteyi doğru ve çalışır tutmak için elimizden geleni yapıyoruz, ama onu olduğu gibi sunuyoruz. Etkinlik saatleri, kapı durumu, canlı veriler ve diğer bilgiler yanlış ya da güncelliğini yitirmiş olabilir. Yazılımlarımız kendi lisanslarındaki garanti koşullarıyla gelir.'
        },
        liability: {
          title: 'Sorumluluk',
          p1: 'Kanunun izin verdiği ölçüde {publicName}, sitenin kullanılmasından ya da siteye güvenilmesinden doğan zararlardan sorumlu değildir. Bu, kanunun sınırlandırılmasına izin vermediği hiçbir sorumluluğu sınırlamaz.'
        },
        law: {
          title: 'Uygulanacak hukuk',
          p1: 'Bu koşullara Türkiye Cumhuriyeti kanunları uygulanır.'
        },
        changes: {
          title: 'Değişiklikler',
          p1: 'Bu koşulları güncelleyebiliriz. Güncellediğimizde bu sayfayı ve en üstteki tarihi değiştiririz.'
        },
        contact: {
          title: 'İletişim',
          p1: 'Bu koşullarla ilgili soruların mı var? <mail>{email}</mail> adresine yaz.'
        }
      }
    }
  },
  give: {
    meta: {
      title: 'Hayırseverlik',
      description: 'Şirketler, vakıflar ve kurumlar için: Happy Hacking Space’e odalar, donanım, etkinlikler ve insanlarla nasıl destek olunur.'
    },
    title: 'Hayırseverlik',
    lead: '{city} şehrinde bilgisayarlarla bir şeyler yapan insanların çoğalmasını isteyen şirketler, vakıflar ve kurumlar için.',
    noMoney: {
      label: 'her şeyden önce',
      title: 'Para bağışı kabul etmiyoruz.',
      body: 'Havaleyle değil, kartla değil, nakit de değil. Bunun yerine ayni destek istiyoruz: bir oda, bir laptop, doğrudan sizin ödediğiniz bir ikram faturası, mühendislerinizin bir akşamı. Böylece hesaplar sade kalır ve her destek görünür olur.'
    },
    ledger: {
      title: 'Bize verilenler ve harcadıklarımız',
      lead: 'Gelen her hediye ve derneğin harcadığı her lira, kendimiz için tuttuğumuz listenin aynısından. Biz ekledikçe güncellenir.',
      stats: {
        given: 'eşya ve para olarak verildi',
        spent: 'dernek tarafından harcandı',
        items: 'eşya şu an mekânda',
        people: 'kişi ve şirket destek oldu'
      },
      needed: {
        title: 'Hâlâ ihtiyacımız olanlar',
        lead: 'Mekânda şu an eksik olanlar. Birini verebilecekseniz bize yazın, nereye getireceğinizi söyleyelim.',
        offer: 'Bunu verebilirim',
        subject: 'Verebilirim: {item}'
      },
      filters: { all: 'Hepsi', given: 'Gelenler', spent: 'Harcananlar' },
      cols: { date: 'Tarih', item: 'Ne', category: 'Ne için', from: 'Kimden', value: 'Değer' },
      us: 'Dernek',
      noValue: 'değer biçilmedi',
      more: 'Tüm {count} kaydı göster',
      note: 'Değerler Türk lirası cinsinden tahminidir. Destekçilerin adları, istedikleri şekilde yazılmıştır.',
      categories: {
        utilities: 'Faturalar ve mekân',
        furniture: 'Mobilya',
        electronics: 'Elektronik ve cihazlar',
        education: 'Kitap ve öğrenme',
        food: 'Yiyecek ve içecek',
        support: 'Genel destek',
        cleaning: 'Temizlik ve sarf malzemesi',
        media: 'Medya ekipmanı',
        programs: 'Yarışmalar ve programlar',
        games: 'Oyunlar',
        other: 'Diğer'
      }
    },
    impact: {
      title: 'Şu an var olanlar',
      lead: 'Elle yazılmadı; etkinlik arşivinden ve herkese açık GitHub organizasyonundan sayıldı.',
      since: '{date} tarihinden beri',
      events: {
        label: 'etkinlik',
        body: 'Düzenlenen buluşmalar, atölyeler, hackathonlar ve AMA’ler; her biri herkese açık arşivde.'
      },
      merges: {
        label: 'merge edilen pull request',
        body: 'Açık kaynak kodumuza kabul edilen, botlar hariç insanların yaptığı değişiklikler.'
      },
      repos: {
        label: 'herkese açık depo',
        body: 'Topluluğun yaptığı her şey herkese açık.'
      },
      projects: {
        label: 'araç',
        body: 'Topluluğun yaptığı ve bakımını üstlendiği öne çıkan açık kaynak araçlar.'
      },
      contributors: {
        label: 'katkıda bulunan',
        body: 'Herkese açık bir depoda en az bir commit’i olan kişiler.'
      },
      volunteers: {
        label: 'gönüllü',
        body: 'Bugün mekânı yürüten insanlar. Hiçbiri ücret almıyor.'
      },
      clubs: {
        label: 'üniversite kulübü',
        body: 'Dicle ve Şırnak üniversitelerinde, artı bir lise birimi.'
      }
    },
    ask: {
      title: 'Ne istiyoruz',
      lead: 'Bunların her biri doğrudan buradaki insanların kullanabileceği bir şeye dönüşür. Neler sunabileceğinizi söyleyin, nereye uyduğunu biz söyleyelim.',
      items: {
        host: {
          title: 'Ev sahipliği',
          body: 'Bir akşam ya da bir hafta sonu için bir oda, bir salon ya da bir laboratuvar. Bir etkinliğin olup olmayacağını mekân belirler.'
        },
        hardware: {
          title: 'Donanım',
          body: 'Laptopu olmayanlar için laptoplar, geliştirme kartları, yazıcılar, parçalar. Ödünç de verilse hediye de edilse kullanılmaya devam eder.'
        },
        events: {
          title: 'Bir etkinliğe sponsor olun',
          body: 'Bir hackathon ya da atölye için yemek, çay, ödüller ya da mekân masrafları; doğrudan sizin tarafınızdan tedarikçiye ödenir.'
        },
        people: {
          title: 'Konuşmacılar ve mentorlar',
          body: 'Bir hackathonda konuşma yapacak, atölye düzenleyecek ya da projeleri değerlendirecek bir mühendis.'
        },
        partner: {
          title: 'Ortaklıklar ve ayni hibeler',
          body: 'Kurumsal programlar, bulut kredileri, lisanslar ya da bir üniversite veya şirketle süregelen bir iş birliği.'
        }
      }
    },
    where: {
      title: 'Nereye gidiyor',
      body: 'Kapıdan giren herkese açık etkinliklere ve aksi halde donanımsız kalacak insanların eline geçen donanıma. Bir etkinliğin maliyeti için rakam vermiyoruz: dürüst bir rakam veremeyecek kadar çok değişiyor. Sorun, belirli bir etkinliğin neye ihtiyacı olduğunu söyleyelim.'
    },
    thanks: {
      title: 'Nasıl teşekkür ediyoruz',
      body: 'İsterseniz adınız, mümkün kıldığınız etkinliğin sayfasında yer alır. Söz verdiğimiz bu, ve sözümüzü tutarız.'
    },
    transparency: {
      title: 'Kiminle muhatapsınız',
      body: '{identity} Kayıtlı adres ve diğer bilgiler <a>yasal bilgiler sayfasında</a>.',
      open: 'Kodumuz, etkinlik arşivimiz ve mekânı yürüten insanlar herkese açık.'
    },
    contact: {
      title: 'Bir e-postayla başlayın',
      body: 'Aklınızdakini yazın. Ekipten bir insan yanıt verir.',
      individuals: 'Bireysel olarak mı destek olmak istiyorsunuz? <a>Nasıl olacağı burada</a>.'
    },
    supportLink: 'Bir şirketi ya da kurumu mu temsil ediyorsunuz? <a>Hayırseverlik sayfamızı okuyun</a>.'
  },
  shop: {
    meta: {
      title: 'Mağaza',
      description: 'Happy Hacking Space çıkartmaları. Ödemeler henüz açılmadı: {city} şehrindeki bir buluşmadan al ya da bize yaz.'
    },
    title: 'Mağaza',
    lead: '{city} şehrinden, laptopun için çıkartmalar. Sepetini şimdi doldur; ödemeler daha sonra açılacak.',
    status: {
      closed: 'ödemeler: henüz açık değil',
      open: 'ödemeler: açık'
    },
    products: {
      pixelated: 'Pikseller, tam sevdiğimiz gibi.',
      believeIt: 'Demodan önceki gece için.',
      frenz: 'Birlikte hacklediğin insanlar için.',
      fanta: 'Tanıdık bir kutu, bizim renklerimizle.',
      minecraft: 'En iyi yapılar gibi bloklu.',
      pack: 'Beş çıkartmanın hepsi tek pakette.'
    },
    meanwhile: {
      label: 'ödemeler açılana kadar',
      title: 'Şimdi al',
      meetup: {
        title: 'Bir buluşmada',
        body: 'Her buluşmada masada çıkartmalar olur. Uğra ve birkaç tane al.',
        link: 'Sıradaki etkinlikler'
      },
      mail: {
        title: 'E-postayla',
        body: 'Ne istediğini ve nerede olduğunu <mail>{email}</mail> adresine yaz. Nasıl alabileceğini söyleriz.'
      }
    },
    legal: {
      label: 'ödeme açılmadan önce',
      title: 'Önce evraklar',
      body: 'Kimse ödeme yapmadan önce, mevzuatın gerektirdiği mesafeli satış sözleşmesini, ön bilgilendirme formunu ve iade politikasını burada yayımlayacağız. O zamana kadar hiçbir ücret alınmaz.',
      seller: 'Satıcı',
      registry: 'Sicil',
      address: 'Adres',
      email: 'E-posta'
    }
  }
}

export default dict
