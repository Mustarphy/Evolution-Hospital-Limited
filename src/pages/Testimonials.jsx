import { useState } from 'react'
import TestimonialGrid from '../components/testimonials/TestimonialGrid'
import TestimonialLightbox from '../components/testimonials/TestimonialLightbox'
import CtaBanner from '../components/ui/CtaBanner'
import PageHeader from '../components/ui/PageHeader'
import Reveal from '../components/ui/Reveal'
import { usePageMeta } from '../hooks/usePageMeta'
import { testimonialItems } from '../data/testimonials'
import { routes } from '../data/site'

export default function Testimonials() {
  usePageMeta({
    title: 'Patient Testimonials',
    description:
      'Read thank-you messages from mothers and families who received maternity and delivery care at Evolution Hospital, Ikorodu, Lagos.',
  })

  const [activeIndex, setActiveIndex] = useState(null)

  return (
    <>
      <PageHeader
        eyebrow="Patient stories"
        title="Words from the families we have cared for"
        description="Thank-you messages shared with us by mothers and families after their stay at Evolution Hospital."
        breadcrumbs={[{ label: 'Home', to: routes.home }, { label: 'Testimonials' }]}
      />

      <section aria-labelledby="testimonials-title" className="pb-14 sm:pb-24 lg:pb-28">
        <div className="container-page">
          <Reveal className="mb-10 flex flex-col gap-2">
            <h2
              id="testimonials-title"
              className="font-display text-display-lg font-medium tracking-[-0.02em]"
            >
              Thank-you messages
            </h2>
            <p className="text-ink-600">
  {testimonialItems.filter((item) => item.type !== 'celebration').length} messages · tap any card to read it in full
</p>
          </Reveal>

          <TestimonialGrid items={testimonialItems} onOpen={setActiveIndex} />
        </div>
      </section>

      <CtaBanner
        title="Your care story could be next"
        description="Book an appointment or call the hospital to speak with our team."
      />

      {activeIndex !== null && (
        <TestimonialLightbox
          items={testimonialItems}
          index={activeIndex}
          onClose={() => setActiveIndex(null)}
          onNavigate={setActiveIndex}
        />
      )}
    </>
  )
}