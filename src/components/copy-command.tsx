'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'

export function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    await navigator.clipboard.writeText(command)
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }
  return (
    <div className="flex items-center gap-3 rounded-lg border border-seam bg-basalt px-4 py-3 font-mono text-sm text-mortar">
      <span aria-hidden className="select-none text-flag">
        &gt;
      </span>
      <code className="flex-1 overflow-x-auto whitespace-nowrap">{command}</code>
      <button
        type="button"
        onClick={copy}
        className="text-dust transition-colors hover:text-mortar"
        aria-label={copied ? 'Copied' : 'Copy command'}
      >
        {copied ? <Check size={16} /> : <Copy size={16} />}
      </button>
      <span role="status" className="sr-only">
        {copied ? 'Copied to clipboard' : ''}
      </span>
    </div>
  )
}
