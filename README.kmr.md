<p align="center"><img width="120" alt="Happy Hacking Space" src="public/flag.svg"></p>
<h1 align="center"><a href="https://happyhacking.space">Happy Hacking Space</a></h1>

[English](README.md) · Kurmancî

Çavkaniya [happyhacking.space](https://happyhacking.space): çalakî, hackathon, kargeh, proje, blog, qayde, mirov û marqeya Happy Hacking Spaceê, hackerspaceek li Amedê ku civaka wê bi rê ve dibe. Yek sepana Next.jsê, bi 17 zimanan.

## Pêşdebirin

```sh
npm install
npm run dev
```

Her tişt bêyî mîhengê dixebite. Ev guhêrbarên jîngehê beşên zindî çalak dikin:

| Guhêrbar | Çi çalak dike |
| --- | --- |
| `GITHUB_TOKEN` | Proje, beşdar û çalakî, bêyî ku bigihîje sînorê rêjeyê ya anonîm. Tokeneke fine-grained ji bo depoyên giştî bes e. |
| `LOOPS_API_KEY` | Tomarbûna bo nûçenameyê. |
| `AIRTABLE_LEDGER_PAT` | Defterê bexşan li ser rûpela Xêrxwaziyê (tenê-xwendin). |
| `SEAM_API_KEY`, `LOCK_DEVICE_ID` | Rewşa derî rasterast ji kilîdê. Bêyî wan malper pelê rewşa derî yê saetî dixwîne. |
| `NEXT_PUBLIC_THEME` | `main`, `winter`, `spring`, `summer` an jî `autumn` wê temayê di her mehê de nîşanî herkesî dide. Ger nehatibe danîn, li gorî demsalê diçe (zivistan ji Berfanbarê heta Sibatê, bihar ji Adarê heta Gulanê, havîn ji Hezîranê heta Tebaxê, payîz ji Îlonê heta Mijdarê). Her rûpel jî `?theme=main`, `?theme=winter`, `?theme=spring`, `?theme=summer` an jî `?theme=autumn` digire da ku ji bo wê serdanê temayekê nîşan bide, û fermana `theme` ya termînalê wê ji bo xwendevanekî diguherîne. |
| `BANNED_GITHUB_USERS`, `BANNED_NAMES` | Kesên ku ji her tiştê ku malper nîşan dide têne derxistin. Bi bêhnokê ji hev cuda, tenê di jîngehê de têne hilanîn. |

Berî şandina guhertinekê: `npm run lint`, `npm run typecheck`, `npm test` û `npm run build`. CI jî heman tiştî dixebitîne.

## Zêdekirina naverokê

- **Çalakî:** [issueyeke çalakiyê](../../issues/new?template=event.yml) veke. Maintainerek `approved` lê zêde dike, ku pull requesteke bi çalakiyê ve vedike. Ji bo guhertin an betalkirina yekê, [forma nûkirinê](../../issues/new?template=event-manage.yml) bi kar bîne.
- **Nivîsa blogê:** [issueyeke nivîsa blogê](../../issues/new?template=blog-post.yml) veke. Piştî pejirandinê, pull requesteke bi nivîsê ve ji bo nirxandinê vedibe.
- **Endamê tîmê:** têketinekê li `content/team.json` û wêneyekê li `public/team/` zêde bike.
- **Proje:** her depoyeke giştî jixwe rûpeleke wê heye. Ji bo derxistina wê ya pêş, wê li `src/lib/projects.ts` zêde bike.
- **Werger:** Îngilîzî di `src/i18n/dict/en/` de ye, hemû zimanên din di `src/i18n/dict/<lang>.ts` de. Test kontrol dikin ku her ziman hemû rêzikan dihewîne.

Ji bo peymanan li [AGENTS.md](AGENTS.md) binêre, ku hem ji bo mirovan hem ji bo ajanên kodkirinê hatiye nivîsandin.

## Ewlehî

Qelsiyan wekî ku li [happyhacking.space/security](https://happyhacking.space/security) hatiye ravekirin ragihîne.

## Lîsans

Kod di bin [Lîsansa MIT](LICENSE.md) de ye. Logo, rovî, wêne û hêmanên din ên marqeyê nayên vegirtin: li [happyhacking.space/brand](https://happyhacking.space/brand) binêre.
