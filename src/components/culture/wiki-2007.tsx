import { flag } from '@/lib/flags'
type Info = { year: string; city: string; count: number; weekly: string; site: string; github: string }
type Labels = { caption: string }

// Wiki markup of the time, in the colours of the 2007 MediaWiki skin.
const LINK = 'text-[#002bb8] underline-offset-2 hover:underline'

/** Our page as it would have sat on a 2007 hackerspace wiki. Everything in it is true; the source keeps one more line. */
export function Wiki2007({ info, labels }: { info: Info; labels: Labels }) {
  return (
    <figure>
      <div dir="ltr" lang="en" className="overflow-hidden rounded-md border border-[#aaa] bg-[#f9f9f9] font-[Verdana,'DejaVu_Sans',sans-serif] text-[12.5px] leading-[1.55] text-black">
        <div className="flex gap-1 border-b border-[#aaa] bg-[#fff] px-3 pt-2 text-[11px]">
          {['article', 'discussion', 'edit', 'history'].map((t, i) => (
            <span key={t} className={`border border-b-0 border-[#aaa] px-2 py-0.5 ${i === 0 ? 'bg-white font-bold' : 'bg-[#f2f2f2] text-[#002bb8]'}`}>
              {t}
            </span>
          ))}
        </div>
        <div className="bg-white p-5">
          <h3 className="border-b border-[#aaa] pb-1 font-[Georgia,'Times_New_Roman',serif] text-[24px] font-normal">Happy Hacking Space</h3>
          <p className="mt-1 text-[11px] text-[#555]">From HackerspaceWiki</p>
          {/* The infobox floats right on wide screens, as wiki infoboxes did. */}
          <table className="mt-4 w-full border border-[#aaa] bg-[#f9f9f9] text-[11.5px] sm:float-right sm:ms-4 sm:w-56">
            <caption className="bg-[#ccf] py-1 font-bold">Happy Hacking Space</caption>
            <tbody>
              {[
                ['Status', 'active'],
                ['Founded', info.year],
                ['City', info.city],
                ['Meetings', info.weekly],
                ['Events', String(info.count)],
                ['Membership', 'open, free'],
                ['Website', info.site]
              ].map(([k, v]) => (
                <tr key={k} className="border-t border-[#ddd]">
                  <th className="w-24 px-2 py-1 text-start align-top">{k}</th>
                  <td className="px-2 py-1">{k === 'Website' ? <span className={LINK}>{v}</span> : v}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4">
            <b>Happy Hacking Space</b> is a <span className={LINK}>hackerspace</span> in <span className={LINK}>{info.city}</span>, between the Tigris and the Euphrates. It runs on <span className={LINK}>do-ocracy</span>: if something needs doing, a member does it.
          </p>
          <h4 className="mt-4 border-b border-[#aaa] font-[Georgia,serif] text-[16px]">Activities</h4>
          <ul className="mt-2 list-disc ps-6">
            <li>Weekly meetups, open to anyone ({info.weekly})</li>
            <li>Workshops and talks, run by whoever learned it first</li>
            <li>AMAs and hackathons</li>
            <li>
              Free software: <span className={LINK}>{info.github}</span>
            </li>
          </ul>
          <h4 className="mt-4 border-b border-[#aaa] font-[Georgia,serif] text-[16px]">Rules</h4>
          <p className="mt-2">Be excellent to each other. Do-ocracy. Knowing is owing. Underneath them, rule 0: <i>pirêze hayat doxrî yaşanmaz</i>, a life of pirêze can’t be lived straight.</p>
          <div className="clear-both mt-5 border border-[#aaa] bg-[#f9f9f9] px-2 py-1 text-[11px]">
            Categories: <span className={LINK}>Hackerspaces</span> | <span className={LINK}>Mesopotamia</span> | <span className={LINK}>Active spaces</span>
          </div>
          {/* Left in the page source, as editors used to. Only view source finds it. */}
          <div hidden dangerouslySetInnerHTML={{ __html: `<!-- editor note, remove before saving: ${flag(6)} -->` }} />
        </div>
      </div>
      <figcaption className="mt-5 max-w-xl text-sm text-dust">{labels.caption}</figcaption>
    </figure>
  )
}
