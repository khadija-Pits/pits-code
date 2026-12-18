import type { FeatureCopy, FormCopy } from '../types'

/** Copy for /request-help/, taken from the live page. */
export const requestHelp = {
  meta: {
    title: 'Request Help | PITS Data Recovery',
    description:
      'PITS Data Recovery offers high-quality recovery solutions and a positive experience for clients. Start your case today by filling out this form.',
  },
  name: 'Request Help',

  hero: {
    pill: '99% Success Rate',
    title: 'We’re Here to Help',
    text: 'Whether it’s lost, deleted, or corrupted data, we’ve got you covered. Reach out today for expert assistance—call us now or fill out the form to get started!',
    callLabel: 'Talk to a Specialist Now',
    form: { title: 'Submit Your Data Recovery Request', subtitle: 'All fields are required' } satisfies FormCopy,
  },

  whyUs: {
    heading: 'Why Choose Us',
    items: [
      { icon: 'thumbs-up', title: 'Proven Success', text: '99% recovery rate' },
      { icon: 'shield', title: 'Secure Process', text: 'Trusted and safe' },
      { icon: 'calendar-check', title: 'Risk-Free Policy', text: 'No Data, no fee' },
      { icon: 'clock', title: 'Fast Assistance', text: 'Quick response and estimates' },
    ] satisfies FeatureCopy[],
  },

  reviews: {
    heading: 'What Our Clients Say',
    intro:
      'We specialize in recovering the seemingly unrecoverable. From lost family memories to critical business data, our clients trust us to bring their valuable files back to life. Here’s what they have to say about their experience with PITS Data Recovery.',
  },
}
