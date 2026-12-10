import type { Metadata } from 'next'
import { getT } from '@/i18n/server'
import { LegalPage } from '@/components/legal-page'

const UPDATED = new Date('2026-12-10T12:00:00+03:00')

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return t.legal.privacy.meta
}

export default async function PrivacyPage() {
  const { t } = await getT()
  return (
    <LegalPage
      path="/privacy"
      doc={t.legal.privacy}
      updated={UPDATED}
      tags={{ code: chunk => <code className="font-pixel text-[0.9em] text-chalk">{chunk}</code> }}
    />
  )
}
