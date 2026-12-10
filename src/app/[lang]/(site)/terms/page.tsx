import type { Metadata } from 'next'
import Link from '@/i18n/link'
import { getT } from '@/i18n/server'
import { LegalPage } from '@/components/legal-page'
import { text } from '@/components/ui'

const UPDATED = new Date('2026-12-10T12:00:00+03:00')

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return t.legal.terms.meta
}

export default async function TermsPage() {
  const { t } = await getT()
  return (
    <LegalPage
      path="/terms"
      doc={t.legal.terms}
      updated={UPDATED}
      tags={{
        conduct: chunk => <Link href="/conduct" className={text.link}>{chunk}</Link>,
        brand: chunk => <Link href="/brand" className={text.link}>{chunk}</Link>,
        security: chunk => <Link href="/security" className={text.link}>{chunk}</Link>
      }}
    />
  )
}
