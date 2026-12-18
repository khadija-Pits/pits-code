import type { ImageCopy, ServiceCopy } from '../../types'

const dir = '/images/services/hard-drive-recovery'

const logo = (file: string, alt: string): ImageCopy => ({
  src: `/images/brands/${file}.webp`,
  alt,
  width: 273,
  height: 110,
})

const typeImage = (file: string, alt: string): ImageCopy => ({
  src: `${dir}/${file}.webp`,
  alt,
  width: 400,
  height: 300,
})

export const hardDriveRecovery: ServiceCopy = {
  slug: 'hard-drive-recovery',
  name: 'Hard Drive Recovery',
  meta: {
    title: 'Hard Drive Recovery - PITS Data Recovery',
    description:
      'PITS Data Recovery recovers data from hard drives regardless of the data loss scenario. Recover data from your HDD with us.',
  },
  reviewDevices: ['hdd', 'external-hdd'],

  hero: {
    title: 'Hard Drive Recovery Services',
    text: 'Trust our experts for prompt and reliable hard drive data recovery. Whether facing physical damage, accidental deletions, or corruption, our specialized team is equipped to recover your valuable data efficiently and securely.',
    trust: [
      { icon: 'bar-chart', label: '99% Success Rate' },
      { icon: 'clock', label: 'Quick Estimate' },
      { icon: 'map-pin', label: 'Nationwide Drop-off' },
    ],
    image: {
      src: `${dir}/hero.webp`,
      alt: 'Technician in gloves working on an opened hard drive',
      width: 900,
      height: 700,
    },
  },

  intro: {
    heading: 'Expert Hard Drive Recovery',
    paragraphs: [
      'HDDs safeguard vital business data but can fail unexpectedly due to damage, corruption, or human error—putting critical files at risk.',
      'Wondering if lost data is beyond recovery? The right professional approach can often retrieve it. Attempting DIY solutions or using unverified recovery tools could result in permanent data loss or further damage.',
      'Professional data recovery utilizes specialized technology and advanced procedures to recover data from failed or malfunctioning hard drives. Our experts work in **ISO-certified cleanrooms** and employ cutting-edge equipment to resolve issues stemming from physical damage to complex logical failures. Protect your business data by entrusting recovery to experts with proven methodologies and the technology to maximize success.',
    ],
    image: {
      src: `${dir}/expert.webp`,
      alt: 'Failed external hard drive opened for recovery',
      width: 700,
      height: 500,
    },
  },

  brands: {
    heading: 'We Recover Data from All Hard Drive Brands',
    paragraphs: [
      'We recover data from all major hard drive brands, including Seagate, Western Digital, and Toshiba. Our specialists handle every type of HDD failure across laptops, desktops, NAS systems, and RAID arrays.',
      'No matter the drive’s size, capacity, or interface, we deliver secure, confidential recovery, even for unlisted brands, by quickly identifying proven failure patterns.',
    ],
    logos: [
      logo('western-digital', 'Western Digital'),
      logo('seagate', 'Seagate'),
      logo('samsung', 'Samsung'),
      logo('lacie', 'LaCie'),
      logo('hitachi', 'Hitachi'),
      logo('hp', 'HP'),
      logo('dell', 'Dell'),
      logo('maxtor', 'Maxtor'),
      logo('iomega', 'Iomega'),
      logo('hgst', 'HGST'),
      logo('g-technology', 'G-Technology'),
      logo('toshiba', 'Toshiba'),
    ],
  },

  types: {
    heading: 'Recovery Solutions for Various Hard Drive Types',
    text: 'We recover data from a wide range of hard drive types, including:',
    cards: [
      {
        title: 'SATA Drives',
        text: 'Recovery from failed SATA hard drives in desktops and laptops, for Seagate, WD, Toshiba, and others.',
        link: { label: 'SATA Hard Drive Recovery', href: '' },
        image: typeImage('type-sata', 'SATA hard drive with its circuit board visible'),
      },
      {
        title: 'SAS Drives',
        text: 'Recovery from damaged enterprise SAS drives in servers and storage arrays from Dell, HP, and others.',
        link: { label: 'SAS Hard Drive Recovery', href: '' },
        image: typeImage('type-sas', 'Two enterprise SAS hard drives in server caddies'),
      },
      {
        title: 'Helium Drives',
        text: 'Recovery from sealed high-capacity helium drives like HGST Ultrastar and WD Gold, with custom tools.',
        link: { label: 'Helium Drive Recovery', href: '' },
        image: typeImage('type-helium', 'Opened hard drive beside its platters'),
      },
      {
        title: 'Hybrid Drives',
        text: 'Recovery from SSHDs with failures in either the flash cache or the mechanical platter components.',
        link: { label: 'Hybrid Drive Recovery', href: '' },
        image: typeImage('type-hybrid', 'Hybrid solid-state hard drive (SSHD)'),
      },
    ],
  },

  failures: {
    heading: 'Recovery for All Hard Drive Failures',
    cards: [
      {
        icon: 'clicking',
        title: 'Clicking Hard Drive Recovery',
        text: 'Expertise in recovering data from physically compromised or worn-out hard drives.',
        link: { label: 'Clicking Hard Drive Recovery', href: '' },
      },
      {
        icon: 'dropped',
        title: 'Dropped Hard Drive Recovery',
        text: 'Complex recovery solutions for HDDs impaired by physical impact.',
        link: { label: 'Dropped Hard Drive Recovery', href: '' },
      },
      {
        icon: 'water',
        title: 'Water Damaged Hard Drive Recovery',
        text: 'Recovery services for hard drives exposed to liquids, with a focus on preserving critical data.',
        link: { label: 'Water Damaged Hard Drive Recovery', href: '' },
      },
      {
        icon: 'dead',
        title: 'Dead Hard Drive Recovery',
        text: 'Extracting data from non-functioning drives affected by mechanical failure, circuit issues, or firmware corruption.',
        link: { label: 'Dead Hard Drive Recovery', href: '' },
      },
      {
        icon: 'repair',
        title: 'Hard Drive Repair',
        text: 'Comprehensive diagnostics and repair to restore HDD functionality.',
        link: { label: 'Hard Drive Repair', href: '' },
      },
      {
        icon: 'crashed',
        title: 'Crashed Hard Drive Data Recovery',
        text: 'Advanced recovery procedures for hard drives that have suffered catastrophic failures.',
        link: { label: 'Crashed Hard Drive Data Recovery', href: '' },
      },
    ],
  },

  cleanroom: {
    heading: 'Professional Recovery in Clean Environments',
    paragraphs: [
      'Recovering hard drives requires a carefully maintained, **contaminant-free environment** to prevent further damage. Even minute particles, such as dust, can compromise the delicate platters within hard drives, making recovery difficult or unfeasible.',
      'Our **ISO-certified cleanroom** facilities are vital, especially when managing physically damaged hard drives, such as those affected by drops or impact. These cases often involve misaligned or broken internal components, demanding advanced tools and meticulous handling.',
      'With cleanroom standards in all our labs, we ensure your recovery operation is conducted in the most secure conditions possible, maximizing success while protecting your device.',
    ],
    video: {
      youtubeId: '6te_MMeq-Iw',
      title: 'Hard Drive Recovery – Initial Technical Evaluation Process',
      poster: {
        src: `${dir}/cleanroom-poster.webp`,
        alt: '',
        width: 960,
        height: 540,
      },
    },
  },

  blog: {
    posts: [
      {
        title: 'Common Hard Drive Problems: A Clear Guide to Symptoms & Recovery',
        readTime: '8 min read',
        href: '',
        image: {
          src: '/images/blog/common-hard-drive-problems.webp',
          alt: 'Hard drive being diagnosed on a workbench',
          width: 600,
          height: 400,
        },
      },
      {
        title: 'Fire Damaged Hard Drive? Critical Steps to Take Immediately',
        readTime: '6 min read',
        href: '',
        image: {
          src: '/images/blog/fire-damaged-hard-drive.webp',
          alt: 'Fire-damaged hard drive',
          width: 600,
          height: 400,
        },
      },
      {
        title: 'Hard Drive Making Grinding Noise? Urgent Steps for Critical Failure',
        readTime: '5 min read',
        href: '',
        image: {
          src: '/images/blog/hard-drive-grinding.webp',
          alt: 'Technician inspecting a hard drive with precision tweezers',
          width: 600,
          height: 400,
        },
      },
    ],
  },

  faq: {
    heading: 'Frequently Asked Questions',
    items: [
      {
        question: 'Can data on a hard drive be recovered?',
        answer:
          'Yes, data from a hard drive can often be recovered through professional services. To maximize the chances of recovery, stop using the drive immediately and consult our experts for an evaluation.',
      },
      {
        question: 'How do I start the hard drive recovery process?',
        answer:
          'Contact us at {phone} or fill out our online request form. Our team will guide you through the process and provide a detailed quote after assessing the drive.',
      },
      {
        question: 'What are common causes of hard drive failure?',
        answer:
          'Hard drives may fail due to mechanical wear and tear, water or fire damage, malware, power surges, or human error. Over time, regular use can lead to mechanical failure as hard drives have moving parts.',
      },
      {
        question: 'Can files be recovered from a formatted hard drive?',
        answer:
          'Yes, files from a formatted hard drive can often be recovered if no new data has overwritten the original files. Professional data recovery services use advanced techniques to retrieve these files.',
      },
      {
        question: 'Is it safe to attempt hard drive data recovery on my own?',
        answer:
          'Attempting data recovery without proper tools and expertise can lead to permanent data loss. It’s best to consult professionals who have the right equipment and experience to handle the process safely.',
      },
    ],
  },
}
