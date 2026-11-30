import { useCallback, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

export default function TestimonialLightbox({ items, index, onClose, onNavigate }) {
  const item = items[index]
  const closeRef = useRef(null)

  const prev = useCallback(() => onNavigate((index - 1 + items.length) % items.length), [index, items.length, onNavigate])
  const next = useCallback(() => onNavigate((index + 1) % items.length), [index, items.length, onNavigate])

  useEffect(() => {
    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus?.()
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') prev()
      if (event.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose, prev, next])

  const navButton =
    'absolute top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 backdrop-blur-md transition-colors hover:bg-white/25'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Testimonial from ${item.name}`}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink-950/92 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition-colors hover:bg-white/25 sm:top-6 sm:right-6"
      >
        <X aria-hidden="true" className="size-5" />
      </button>

      {items.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={(event) => {
              event.stopPropagation()
              prev()
            }}
            className={`${navButton} left-3 sm:left-6`}
          >
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={(event) => {
              event.stopPropagation()
              next()
            }}
            className={`${navButton} right-3 sm:right-6`}
          >
            <ChevronRight aria-hidden="true" className="size-5" />
          </button>
        </>
      )}

      <img
        key={item.id}
        src={item.src}
        alt={item.alt}
        onClick={(event) => event.stopPropagation()}
        className="max-h-[82vh] w-auto max-w-full animate-fade rounded-card object-contain shadow-float"
      />

      <p className="mt-4 text-sm text-white/70" onClick={(event) => event.stopPropagation()}>
        {item.name} <span aria-hidden="true">·</span>{' '}
        <span className="tabular-nums">
          {index + 1} / {items.length}
        </span>
      </p>
    </div>
  )
}