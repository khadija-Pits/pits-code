import type {
  BlogCardCopy,
  FaqCopy,
  FormCopy,
  ImageCopy,
  LinkCopy,
  ServiceCardCopy,
} from '../types'
import { dashboardPromo, startHere, whyChooseUs } from '../shared'

const BUILT = {
  hardDrive: '/services/hard-drive-recovery/',
  locations: '/locations/',
  requestHelp: '/request-help/',
}

const serviceImage = (slug: string, alt: string): ImageCopy => ({
  src: `/images/services/${slug}.webp`,
  alt,
  width: 600,
  height: 400,
})

export const home = {
  meta: {
    title: 'PITS Data Recovery | Hard Drive, SSD & RAID Experts',
    description:
      'PITS Data Recovery performs certified hard drive, RAID, SSD, NAS, tape, and server recovery across the United States.',
  },

  hero: {
    title: 'Professional Data Recovery Services',
    badge: { lead: 'Lost data?', rest: 'We can help recover it.' },
    text: 'Our professionals offer secure recovery for hard drives, SSDs, RAID arrays, USB drives, and other storage devices. Whether it’s hardware failure or accidental deletion, we provide fast and reliable solutions.',
    callLabel: 'Call Us:',
    trust: [
      { icon: 'bar-chart', label: '99% Success Rate' },
      { icon: 'clock', label: 'Quick Estimate' },
      { icon: 'badge-check', label: 'No Data, No Fee' },
    ] as const,
    image: {
      src: '/images/shared/hero-cleanroom.webp',
      alt: 'Data recovery engineer in a cleanroom suit working on a hard drive',
      width: 900,
      height: 700,
    } satisfies ImageCopy,
    form: {
      title: 'Request Your Free Consultation',
      subtitle: 'All fields are required',
    } satisfies FormCopy,
  },

  services: {
    heading: 'Our Services',
    text: 'Engineers at PITS Data Recovery recover files from all types of data storage devices, including hard drives, servers, flash drives, and many more. With years of experience, our company is proud to support a 99% success rate and is ready to help you with a critical data loss situation.',
    cards: [
      {
        title: 'Hard Drive Recovery',
        text: 'Recovery from HDDs with mechanical failures, logical errors, or physical damage, for all makes and models.',
        href: BUILT.hardDrive,
        image: serviceImage(
          'hard-drive-recovery',
          'Data recovery technician working on an opened hard drive',
        ),
      },
      {
        title: 'SSD Data Recovery',
        text: 'Recovery from failed or corrupted SSDs, including controller and NAND flash failures, for every make and model.',
        href: '',
        image: serviceImage('ssd-data-recovery', 'Portable SSD beside two M.2 solid-state drives'),
      },
      {
        title: 'RAID Data Recovery',
        text: 'Rebuilding of failed RAID arrays after multiple drive failures, parity loss, or degraded modes, across SAN, NAS, and virtual environments.',
        href: '',
        image: serviceImage(
          'raid-data-recovery',
          'Technician removing a hard drive from a RAID storage server',
        ),
      },
      {
        title: 'Apple Data Recovery',
        text: 'Recovery from dead or liquid-damaged Macs, including logic board failures on M-Series, T2, and Intel models.',
        href: '',
        image: serviceImage('apple-data-recovery', 'Apple MacBook Pro laptops, open and closed'),
      },
      {
        title: 'USB Flash Drive Data Recovery',
        text: 'Recovery from broken or corrupted USB drives, including damaged connectors and monolithic chips, for any brand.',
        href: '',
        image: serviceImage(
          'usb-flash-drive-recovery',
          'USB flash drive circuit board during data recovery',
        ),
      },
      {
        title: 'External Hard Drive Recovery',
        text: 'Recovery from clicking, beeping, or undetected external drives, including broken USB ports and internal failures.',
        href: '',
        image: serviceImage(
          'external-hard-drive-recovery',
          'External hard drive with its enclosure opened',
        ),
      },
      {
        title: 'Laptop Data Recovery',
        text: 'Recovery from crashed or unbootable laptops, including failing internal drives and encrypted systems, for all major brands.',
        href: '',
        image: serviceImage('laptop-data-recovery', 'Opened hard drive beside a laptop'),
      },
      {
        title: 'NAS Data Recovery',
        text: 'Recovery from offline or degraded NAS devices from Synology, QNAP, WD, and other brands, including RAID and file system rebuilds.',
        href: '',
        image: serviceImage(
          'nas-data-recovery',
          'Two-bay NAS device with drive bays and status lights',
        ),
      },
    ] satisfies ServiceCardCopy[],
    more: {
      title: 'Comprehensive Recovery Solutions',
      text: 'We support data recovery across all major devices and storage systems, covering both standard and complex recovery scenarios.',
      link: { label: 'View All Services', href: '' } satisfies LinkCopy,
    },
  },

  whyUs: whyChooseUs,
  startHere,
  process: {
    heading: 'Our Data Recovery Process',
    contact: { label: 'Contact Us', href: BUILT.requestHelp } satisfies LinkCopy,
  },

  dashboard: dashboardPromo,
  blog: {
    heading: 'Our Blogs',
    text: 'Explore expert insights, guides, and tips on keeping your data safe.',
    all: { label: 'View All Blogs', href: '' } satisfies LinkCopy,
    readMore: 'Read More',
    posts: [
      {
        title:
          'Unionsine Hard Drive Data Recovery Case Study: How We Restored 1TB Of Critical Video Footage',
        readTime: '3 min read',
        href: '',
        image: {
          src: '/images/blog/post-1.webp',
          alt: 'Portable external hard drive with a ribbed black enclosure',
          width: 600,
          height: 400,
        },
      },
      {
        title: 'The Truth About Data Recovery Cost: Flat Rate Vs. Professional Labs',
        readTime: '6 min read',
        href: '',
        image: {
          src: '/images/blog/post-2.webp',
          alt: 'Technician opening a hard drive with a precision screwdriver',
          width: 600,
          height: 400,
        },
      },
      {
        title:
          'Understanding Cyclic Redundancy Check (CRC) Errors: What They Are And How To Recover Your Data',
        readTime: '5 min read',
        href: '',
        image: {
          src: '/images/blog/post-3.webp',
          alt: 'Technician inspecting a hard drive with precision tweezers',
          width: 600,
          height: 400,
        },
      },
    ] satisfies BlogCardCopy[],
  },

  faq: {
    heading: 'Frequently Asked Questions',
    items: [
      {
        question: 'What types of devices do you recover data from?',
        answer:
          'We specialize in recovering data from a wide range of devices, including hard drives, SSDs, RAID arrays, NAS systems, SD cards, USB flash drives. Our experienced technicians can handle complex cases involving different storage media.',
      },
      {
        question: 'How does the data recovery process work?',
        answer:
          'The process starts with an evaluation of your device to diagnose the issue. We then create a clone of the storage media to prevent further damage. Using advanced tools, our experts attempt to retrieve the lost data, ensuring the highest possible recovery success rate.',
      },
      {
        question: 'Is it safe to use your data recovery services?',
        answer:
          'Yes, we prioritize data security and confidentiality. Our facilities use secure data handling protocols, and our technicians adhere to strict privacy policies. Your recovered data is never shared with unauthorized parties, ensuring it remains protected throughout the process.',
      },
      {
        question: 'How much does data recovery cost, and how long does it take?',
        answer:
          'The cost of data recovery depends on factors like the type of device, the extent of the damage, and the complexity of the issue. We provide a detailed quote after the initial evaluation. Recovery times can vary from a few hours to several days, depending on the situation.',
      },
      {
        question: 'Do you offer a “No Data, No Charge” policy?',
        answer:
          'Yes, we operate on a “No Data, No Charge” policy, meaning you only pay if we successfully recover your data. This ensures a risk-free service, providing you with peace of mind.',
      },
    ] satisfies FaqCopy[],
  },
}
