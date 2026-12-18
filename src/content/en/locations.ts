import type { FormCopy, ImageCopy } from '../types'

/** Copy for /locations/. The state list itself comes from Payload (Locations). */
export const locationsPage = {
  meta: {
    title: 'Data Recovery Locations Near You | PITS Data Recovery',
    description:
      'Find a trusted data recovery lab near you. PITS Data Recovery provides professional data recovery services for businesses and individuals across all 50 states.',
  },
  name: 'Locations',

  hero: {
    title: 'Nationwide Data Recovery Services',
    text: 'PITS Data Recovery offers nationwide support for fast, reliable data recovery. We specialize in hard drives, RAID arrays, and more, using advanced techniques to ensure secure, professional solutions. Trust us for expert restoration, keeping your business running smoothly.',
    trust: [
      { icon: 'bar-chart', label: '99% Success Rate' },
      { icon: 'clock', label: 'Quick Estimate' },
      { icon: 'badge-check', label: 'No Data, No Fee' },
    ] as const,
    image: {
      src: '/images/locations/hero.webp',
      alt: 'Data recovery technician handling a hard drive in the lab',
      width: 900,
      height: 700,
    } satisfies ImageCopy,
    form: {
      title: 'Request Your Free Consultation',
      subtitle: 'All fields are required',
    } satisfies FormCopy,
  },

  states: {
    heading: 'Data Recovery Locations by State',
  },
}

/**
 * URL of a state page. State pages are not built in the demo, so this returns
 * '' and the grid renders plain cards. When they are built, return
 * `/locations/${slug}/`.
 */
export function stateHref(_slug: string): string {
  return ''
}
