import { Sparkles } from 'lucide-react'

export default function SectionHeading({ label, children }) {
  return (
    <div className="mb-12">
      <div
        data-reveal
        className="flex w-fit items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-sm text-[#C7C6D3]"
      >
        <Sparkles size={14} className="text-pink-300" />
        <span className="font-semibold">{label}</span>
      </div>
      <h2
        data-reveal
        className="font-display mt-5 text-3xl font-semibold leading-tight tracking-tight text-[#F3E3E8] md:text-5xl"
      >
        {children}
      </h2>
    </div>
  )
}