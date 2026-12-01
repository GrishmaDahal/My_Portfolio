export default function SectionHeading({ index, label, children }) {
  return (
    <div className="reveal mb-12 flex flex-col gap-4">
      <span className="w-fit border-2 border-ink bg-lime px-2 py-1 font-mono text-xs font-bold uppercase tracking-widest text-ink">
        {index} / {label}
      </span>
      <h2 className="max-w-3xl text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-6xl">
        {children}
      </h2>
    </div>
  )
}