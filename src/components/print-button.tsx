'use client'

export function PrintButton({ label }: { label: string }) {
  return (
    <button type="button" onClick={() => window.print()} className="rounded-full bg-flag px-5 py-2.5 font-medium text-basalt hover:bg-white">
      {label}
    </button>
  )
}
