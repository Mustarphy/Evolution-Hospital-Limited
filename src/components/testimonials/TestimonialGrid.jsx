import TestimonialCard from './TestimonialCard'

// CSS columns = masonry. Flyers keep their real ratio, so no text is cropped.
export default function TestimonialGrid({ items, onOpen }) {
  return (
    <ul className="columns-1 gap-6 sm:columns-2 lg:columns-3">
      {items.map((item, index) => (
        <li key={item.id} className="mb-6 break-inside-avoid">
          <TestimonialCard item={item} onOpen={() => onOpen(index)} />
        </li>
      ))}
    </ul>
  )
}