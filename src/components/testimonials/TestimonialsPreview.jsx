import { ArrowRight } from 'lucide-react'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import { featuredTestimonials } from '../../data/testimonials'
import { routes } from '../../data/site'

export default function TestimonialsPreview() {
  return (
    <section aria-labelledby="testimonials-preview-title" className="bg-mist py-16 sm:py-24">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Patient stories</p>
          <h2
            id="testimonials-preview-title"
            className="mt-3 font-display text-display-lg font-medium tracking-[-0.02em]"
          >
            Trusted by families across Ikorodu
          </h2>
          <p className="mt-4 text-lead text-ink-600">
            Read the thank-you messages mothers and families have shared with our team.
          </p>
        </Reveal>

        <ul className="mt-12 grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredTestimonials.slice(0, 3).map((item) => (
            <li key={item.id}>
              <Reveal>
                <img
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full rounded-card shadow-card ring-1 ring-ink-900/6"
                />
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex justify-center">
          <Button to={routes.testimonials} icon={ArrowRight}>
            Read all testimonials
          </Button>
        </div>
      </div>
    </section>
  )
}