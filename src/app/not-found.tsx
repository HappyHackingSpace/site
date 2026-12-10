import Link from 'next/link'
import { Decay } from '@/components/life/decay'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteNav } from '@/components/site/site-nav'
import { TerminalButton } from '@/components/terminal/terminal'

export default function NotFound() {
  return (
    <>
      <SiteNav />
      <main id="main" className="mx-auto max-w-7xl px-5 pt-12">
        <p className="font-pixel text-[12px] text-ash">
          guest@hhs:~$ <span className="text-mortar">cd</span> <span className="text-flag">this-page</span>
          <span className="block text-stop">cd: no such file or directory</span>
        </p>
        <div className="mt-6">
          <Decay text="404" />
        </div>
        <h1 className="mt-10 text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-none tracking-[-0.04em]">This page died out.</h1>
        <p className="mt-4 max-w-xl text-lg text-dust">
          In the Game of Life, most patterns end like this. Something that lived here was moved or never existed. Try the terminal, or go
          back to where things are alive.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="rounded-full bg-flag px-5 py-2.5 font-medium text-basalt hover:bg-white">Go home</Link>
          <TerminalButton command="help" className="rounded-full border border-white/20 px-5 py-2.5 font-medium hover:border-flag hover:text-flag">
            Open the terminal
          </TerminalButton>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
