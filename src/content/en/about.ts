import type { FaqCopy, ImageCopy } from '../types'

const video = (youtubeId: string, title: string, poster: string, width: number, height: number) => ({
  youtubeId,
  title,
  poster: { src: poster, alt: `${title} (video)`, width, height } satisfies ImageCopy,
})

/** Copy for /about/, taken from the live page. */
export const about = {
  meta: {
    title: 'About PITS Data Recovery | Secure, Certified Experts',
    description:
      'PITS Data Recovery: trusted and reliable data recovery company offering secure, expert solutions to recover your lost data.',
  },
  name: 'About',

  hero: {
    title: 'PITS Data Recovery',
    text: 'With years of expertise and cutting-edge technology, PITS Data Recovery specializes in retrieving lost, corrupted, or inaccessible data from all storage devices. Whether it’s a personal file or critical business data, we are committed to delivering fast, secure, and reliable recovery solutions.',
    trust: [
      { icon: 'bar-chart', label: '99% Success Rate' },
      { icon: 'clock', label: 'Quick Estimate' },
      { icon: 'badge-check', label: 'No Data, No Fee' },
    ] as const,
    image: {
      src: '/images/about/hero.webp',
      alt: 'PITS engineers in cleanroom suits in the data recovery lab',
      width: 900,
      height: 700,
    } satisfies ImageCopy,
  },

  whoWeAre: {
    heading: 'Who We Are',
    // "Learn About Our Services" links to /services/ on the live site; not built, so plain text.
    text: 'PITS Data Recovery is an industry-leading provider of professional data recovery solutions. Since our founding, we have been committed to one mission: recovering your critical data when others cannot. Our team of certified data recovery specialists combines extensive technical expertise with state-of-the-art facilities to deliver exceptional recovery results for clients worldwide. **Learn About Our Services.**',
    video: video('9rUo838Yxzs', 'PITS Global Data Recovery Services', '/images/about/who-we-are-poster.webp', 1280, 720),
  },

  approach: {
    heading: 'Our Approach to Secure Data Recovery',
    paragraphs: [
      'What makes PITS Data Recovery different is our methodical, security-focused approach. Unlike many competitors, we employ proprietary techniques developed through years of research and practical experience. Every recovery case undergoes a comprehensive diagnostic process in our advanced laboratory environment, where our certified data recovery specialists work to identify the most effective, non-destructive recovery methods for your specific situation.',
      'Our secure data recovery protocols ensure complete confidentiality throughout the recovery process. We understand that your data often contains sensitive information, which is why we implement rigorous security measures and provide detailed documentation of chain of custody for all devices in our care.',
    ],
    image: {
      src: '/images/about/approach.webp',
      alt: 'Engineer examining a hard drive under a microscope',
      width: 700,
      height: 500,
    } satisfies ImageCopy,
  },

  expertise: {
    heading: 'Industry-Leading Expertise',
    intro: 'PITS Data Recovery has established itself as a trusted data recovery company through:',
    blocks: [
      {
        title: 'Technical Excellence',
        text: 'Our recovery engineers undergo continuous training to stay ahead of evolving storage technologies. This commitment to technical expertise enables us to successfully recover data from virtually any storage device, regardless of the damage severity or complexity.',
      },
    ],
    listTitle: 'Advanced Recovery Facilities:',
    list: [
      'Clean room environments for safely handling exposed media',
      'Specialized equipment for component-level repairs',
      'Proprietary tools developed exclusively for challenging recovery scenarios',
    ],
    videoHeading: 'See Our Advanced Recovery in Action',
    video: video(
      '7Ko-Z4rj0xU',
      'Seagate Hard Drive Motor Swap | Advanced Recovery Only Experts Can Handle',
      '/images/about/expertise-poster.webp',
      960,
      540,
    ),
  },

  legit: {
    heading: 'Is PITS Data Recovery Legit?',
    // "Certifications Page" is a link on the live site; not built, so plain text.
    text: 'Yes, we are legit. We are a certified data recovery provider committed to secure, high-standard practices. Our internationally recognized certifications and trusted industry partnerships confirm our focus on data security and compliance. It’s clear why both businesses and individuals trust us with their most valuable data. For more details, please visit our **Certifications Page**.',
    listTitle: 'Our Trust Guarantees:',
    list: [
      'Receive detailed, no-obligation price quotes before any work begins.',
      'Enjoy regular updates throughout the recovery process.',
      'Get detailed data reports after a successful recovery.',
      'We strictly adhere to established standards and best practices.',
    ],
    image: {
      src: '/images/about/legit.webp',
      alt: 'Hard drive evaluation process in the PITS lab',
      width: 800,
      height: 534,
    } satisfies ImageCopy,
  },

  stories: {
    heading: 'Client Success Stories',
    text: 'Video testimonials from our clients sharing firsthand accounts of how our certified data recovery specialists rescued critical data. Watch these real stories to see how we’ve helped businesses and individuals overcome data loss. To explore more stories and read about our customers’ experiences, please visit our Customer Reviews page.',
  },

  nearYou: {
    heading: 'Expert Data Recovery Near You',
    text: 'Discover fast, secure data recovery solutions close to home. PITS Data Recovery operates over 50 strategically located centers across the U.S., ensuring professional help is always within reach.',
    map: {
      title: 'Map of PITS Data Recovery Lab Locations Across the United States',
      src: 'https://storage.googleapis.com/maps-solutions-1p26qfb5y8/locator-plus/hnjf/locator-plus.html',
      poster: {
        src: '/images/about/locations-map.webp',
        alt: 'Map of PITS Data Recovery lab locations across the United States',
        width: 1140,
        height: 425,
      } satisfies ImageCopy,
    },
    link: { label: 'Browse locations by state', href: '/locations/' },
  },

  faq: {
    heading: 'Answers to Your Key Concerns',
    items: [
      {
        question: 'What makes PITS Data Recovery different from other recovery services?',
        answer:
          'PITS Data Recovery stands apart through our certified data recovery specialists, proprietary recovery techniques, advanced clean room facilities, and commitment to secure data handling throughout the recovery process. Our comprehensive approach ensures higher success rates, even for complex recovery scenarios.',
      },
      {
        question: 'How secure is the data recovery process at PITS?',
        answer:
          'Security is paramount at PITS Data Recovery. We implement strict physical and digital security protocols, provide detailed documentation of chain of custody, and ensure all recovered data is handled according to industry-leading confidentiality standards. Our secure data recovery processes comply with major data protection regulations.',
      },
      {
        question: 'What types of devices can PITS recover data from?',
        answer:
          'Our certified data recovery specialists can recover data from virtually any storage device, including hard drives, SSDs, RAID arrays, servers, laptops, flash drives, memory cards, smartphones, and specialized enterprise storage systems, regardless of brand, model, or the nature of the damage.',
      },
      {
        question: 'Is PITS Data Recovery Legit?',
        answer:
          'Yes, we are legit. At PITS Data Recovery, our credentials speak for themselves. We hold an average rating of 4.9, have recovered over 100,000 drives, and maintain an industry-leading success rate. Our secure practices are backed by internationally recognized certifications, and our customer reviews show that businesses and individuals trust us with their most critical data. For more details, visit Certifications page and PITS Data Recovery Reviews page.',
      },
    ] satisfies FaqCopy[],
  },
}
