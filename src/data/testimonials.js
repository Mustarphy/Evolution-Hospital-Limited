import img01 from '../assets/testimonials/01.jpeg'
import img02 from '../assets/testimonials/02.jpeg'
import img03 from '../assets/testimonials/03.jpeg'
import img04 from '../assets/testimonials/04.jpeg'
import img05 from '../assets/testimonials/05.jpeg'
import img06 from '../assets/testimonials/06.jpeg'
import img07 from '../assets/testimonials/07.jpeg'
import img08 from '../assets/testimonials/08.jpeg'
import img09 from '../assets/testimonials/09.jpeg'
import img10 from '../assets/testimonials/10.jpeg'

// width/height = approximate pixel size of each file. They reserve space so the page doesn't jump while loading.
// type: 'celebration' marks the pharmacy announcement, which is not a thank-you message.
const items = [
  { id: 't7', src: img07, name: 'Mrs. Akinyemi Victoria', width: 853, height: 1280, featured: true },
  { id: 't3', src: img03, name: 'Mrs Isabella Hiedari', width: 960, height: 1280, featured: true },
  { id: 't2', src: img02, name: 'Mr and Mrs Olutayo Babatunde', width: 853, height: 1280, featured: true },
  { id: 't8', src: img08, name: 'Mrs. Jibunor Blessing Chiwendu', width: 853, height: 1280 },
  { id: 't1', src: img01, name: 'Mrs Precious Adebanjo', width: 1254, height: 1254 },
  { id: 't10', src: img10, name: 'Nwaiwe Elem Vincent', width: 853, height: 1280 },
  { id: 't6', src: img06, name: 'Mr & Mrs Olademeji', width: 853, height: 1280 },
  { id: 't5', src: img05, name: 'Mr & Mrs Olademeji', width: 904, height: 1280 },
  { id: 't9', src: img09, name: 'a grateful mother', width: 853, height: 1280 },
  {
    id: 't4',
    src: img04,
    name: 'Mr & Mrs Olademeji',
    width: 1024,
    height: 1280,
    type: 'celebration',
  },
]

export const testimonialItems = items.map((item) => ({
  ...item,
  alt:
    item.type === 'celebration'
      ? `Evolution Pharmacy congratulates ${item.name} on the arrival of their baby boy`
      : `Thank-you message to Evolution Hospital from ${item.name}`,
}))

export const featuredTestimonials = testimonialItems.filter((item) => item.featured)