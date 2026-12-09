'use client'

export function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="rounded-full bg-flag px-5 py-2.5 font-medium text-[#0a0a0b] hover:bg-white">
      Print this poster
    </button>
  )
}
