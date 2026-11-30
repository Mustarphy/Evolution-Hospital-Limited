import { Maximize2 } from 'lucide-react'

export default function TestimonialCard({ item, onOpen }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`View full thank-you message from ${item.name}`}
      className="group relative block w-full overflow-hidden rounded-card bg-white shadow-card ring-1 ring-ink-900/6 transition-all duration-500 ease-out-soft hover:-translate-y-1 hover:shadow-lift"
    >
      <img
        src={item.src}
        alt={item.alt}
        width={item.width}
        height={item.height}
        loading="lazy"
        decoding="async"
        className="h-auto w-full"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-end justify-end bg-linear-to-t from-ink-950/50 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        <span className="grid size-10 place-items-center rounded-full bg-white text-brand-800 shadow-card">
          <Maximize2 className="size-4" strokeWidth={2} />
        </span>
      </span>
    </button>
  )
}