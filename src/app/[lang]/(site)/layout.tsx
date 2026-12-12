import { SiteFooter } from '@/components/site/site-footer'
import { SiteNav } from '@/components/site/site-nav'
import { getT } from '@/i18n/server'

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const { t } = await getT()
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:bg-flag focus:px-3 focus:py-2 focus:text-black">
        {t.common.skip}
      </a>
      <SiteNav />
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  )
}
