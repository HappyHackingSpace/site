'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useI18n } from '@/i18n/client'

export function CopyCommand({ command }: { command: string }) {
  const t = useI18n().t.home.copy
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    await navigator.clipboard.writeText(command)
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }
  return (
    <div dir="ltr" className="flex min-w-0 items-center gap-3 rounded-lg border border-seam bg-basalt px-4 py-3 font-mono text-sm text-mortar">
      <span aria-hidden className="select-none text-flag">
        &gt;
      </span>
      {/* Focusable so keyboard users can scroll a long command. */}
      <code tabIndex={0} className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap">{command}</code>
      <button
        type="button"
        onClick={copy}
        className="text-dust transition-colors hover:text-mortar"
        aria-label={copied ? t.copied : t.copy}
      >
        {copied ? <Check size={16} /> : <Copy size={16} />}
      </button>
      <span role="status" className="sr-only">
        {copied ? t.copiedStatus : ''}
      </span>
    </div>
  )
}
