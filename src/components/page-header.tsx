export function PageHeader({ title, lead }: { title: string; lead?: React.ReactNode }) {
  return (
    <header className="relative border-b border-seam">
      <div aria-hidden className="masonry absolute inset-0 -z-10 opacity-70" />
      <div className="mx-auto max-w-6xl px-5 pb-14 pt-20 sm:pt-28">
        <h1 className="max-w-3xl text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1] tracking-[-0.04em]">
          {title}
        </h1>
        {lead && <p className="mt-6 max-w-xl text-lg text-mortar/75">{lead}</p>}
      </div>
    </header>
  )
}
