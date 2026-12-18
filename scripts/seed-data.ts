/**
 * Seed data. Copy comes from the live pitsdatarecovery.com (December 2026).
 * Links: only the 5 pages in this build get an href; everything else stays
 * empty and renders as plain text until that page exists.
 */

import type { DeviceType } from '../src/lib/devices'
import type { NavIconName } from '../src/lib/nav-icons'

export const BUILT = {
  home: '/',
  hardDrive: '/services/hard-drive-recovery/',
  about: '/about/',
  locations: '/locations/',
  requestHelp: '/request-help/',
} as const

type Link = { label: string; href?: string; description?: string }
type IconLink = Link & { icon: NavIconName }
const l = (label: string, href = ''): Link => ({ label, href })
const d = (label: string, description: string, href = ''): Link => ({ label, description, href })
/** Mega-menu link with an icon. */
const di = (icon: NavIconName, label: string, description: string, href = ''): IconLink => ({ ...d(label, description, href), icon })

export const siteSettings = {
  phone: '888.611.0737',
  portalUrl: 'https://portal.pitsdatarecovery.com/',
  offices: [
    { label: 'London, UK', url: 'https://www.pitsdatarecovery.co.uk/' },
    { label: 'Düsseldorf, DE', url: 'https://www.pitsdatenrettung.de/' },
  ],
  socials: [],
  reviewRating: 4.9,
  reviewCount: 6900,
}

export const navigation = {
  header: [
    { ...l('Hard Drive', BUILT.hardDrive), columns: [] },
    { ...l('RAID'), columns: [] },
    { ...l('SSD'), columns: [] },
    {
      ...l('Services'),
      columns: [
        {
          heading: 'Featured Services',
          links: [
            di('hard-drive', 'Hard Drive Recovery', 'All HDD brands and models', BUILT.hardDrive),
            di('raid', 'RAID Data Recovery', 'Enterprise RAID arrays & servers'),
            di('ssd', 'SSD Data Recovery', 'All types of solid-state drives'),
            di('hard-drive', 'External Hard Drive Recovery', 'USB & portable hard drives.'),
            di('flash-drive', 'Flash Drive Recovery', 'USB flash & thumb drives'),
            di('sd-card', 'SD Card Data Recovery', 'SD, microSD, CF & more'),
          ],
          footerLink: l('View All Services'),
        },
      ],
      promo: {
        heading: 'Emergency Service',
        icon: 'timer' as const,
        theme: 'slate' as const,
        text: 'Critical data loss? Our emergency service provides priority handling with 24/7 support and expedited recovery.',
        bullets: [{ text: 'Priority handling' }, { text: '24/7 support' }, { text: 'Same-day evaluation' }],
        ctaLabel: "Let's Talk",
        ctaType: 'phone' as const,
      },
    },
    { ...l('Locations', BUILT.locations), columns: [] },
    {
      ...l('Company'),
      columns: [
        {
          heading: 'About',
          links: [
            di('info', 'About Us', 'Who we are', BUILT.about),
            di('users', 'Our Clients', 'Who we serve'),
            di('factory', 'Manufacturers', 'Expertise with leading brands'),
            di('star', 'Customer Reviews', 'Client testimonials'),
            di('phone', 'Contact Us', 'Get in touch with our team'),
          ],
        },
        {
          heading: 'Certifications & Compliance',
          links: [l('HIPAA Compliant'), l('PCI DSS Compliant'), l('Certified Cleanroom')],
          footerLink: l('View All Certifications'),
        },
      ],
    },
    {
      ...l('Resources'),
      columns: [
        {
          heading: 'Process & Support',
          links: [
            di('process', 'How The Process Works', 'Step-by-step recovery process'),
            di('help', 'Frequently Asked Questions', 'Common questions answered'),
            di('settings', 'Service Options', 'Choose your service level'),
            di('cost', 'Data Recovery Cost', 'How Our Pricing Works'),
          ],
        },
        {
          heading: 'Insights',
          links: [di('blog', 'Blog', 'Latest articles and guides'), di('case-study', 'Case Study', 'Real recovery success stories')],
        },
        { heading: 'Partner With Us', stack: true, links: [di('partner', 'Partnership Program', 'Become a partner')] },
      ],
      promo: {
        heading: 'What You Can Expect With PITS',
        theme: 'charcoal' as const,
        text: 'Whether it’s a failed hard drive or a critical enterprise RAID, our team delivers secure, high-success recovery with clarity and speed you can count on.',
        bullets: [
          { text: 'Confidential, secure handling of all devices' },
          { text: 'Clear diagnostics and upfront pricing' },
          { text: 'Expertise across HDDs, SSDs, RAID, and more' },
          { text: 'Fast turnaround with real-time updates' },
        ],
        ctaLabel: 'Get Started Today',
        ctaType: 'link' as const,
        ctaHref: BUILT.requestHelp,
      },
    },
  ],
  footerCtaHeading: 'Facing Data Loss? Contact Us Immediately',
  footerAbout:
    'Expert data recovery services for businesses and individuals. Professional solutions for all storage devices.',
  footerColumns: [
    {
      heading: 'Services',
      links: [
        l('Hard Drive Recovery', BUILT.hardDrive),
        l('RAID Data Recovery'),
        l('SSD Data Recovery'),
        l('Laptop Data Recovery'),
        l('NAS Data Recovery'),
      ],
    },
    {
      heading: 'Locations',
      links: [
        l('Manhattan, NY'),
        l('Los Angeles, CA'),
        l('Houston, TX'),
        l('All Locations', BUILT.locations),
      ],
    },
    {
      heading: 'Legal',
      links: [
        l('Privacy Policy'),
        l('Terms and Conditions'),
        l('Copyright Policy'),
        l('Cookie Policy'),
        l('Partnership Program'),
      ],
    },
  ],
}

/** [name, code]; slug is derived (lowercase, hyphens). DC uses the live slug. */
export const states: Array<[string, string, string?]> = [
  ['Alabama', 'AL'], ['Alaska', 'AK'], ['Arizona', 'AZ'], ['Arkansas', 'AR'],
  ['California', 'CA'], ['Colorado', 'CO'], ['Connecticut', 'CT'], ['Delaware', 'DE'],
  ['Florida', 'FL'], ['Georgia', 'GA'], ['Hawaii', 'HI'], ['Idaho', 'ID'],
  ['Illinois', 'IL'], ['Indiana', 'IN'], ['Iowa', 'IA'], ['Kansas', 'KS'],
  ['Kentucky', 'KY'], ['Louisiana', 'LA'], ['Maine', 'ME'], ['Maryland', 'MD'],
  ['Massachusetts', 'MA'], ['Michigan', 'MI'], ['Minnesota', 'MN'], ['Mississippi', 'MS'],
  ['Missouri', 'MO'], ['Montana', 'MT'], ['Nebraska', 'NE'], ['Nevada', 'NV'],
  ['New Hampshire', 'NH'], ['New Jersey', 'NJ'], ['New Mexico', 'NM'], ['New York', 'NY'],
  ['North Carolina', 'NC'], ['North Dakota', 'ND'], ['Ohio', 'OH'], ['Oklahoma', 'OK'],
  ['Oregon', 'OR'], ['Pennsylvania', 'PA'], ['Rhode Island', 'RI'], ['South Carolina', 'SC'],
  ['South Dakota', 'SD'], ['Tennessee', 'TN'], ['Texas', 'TX'], ['Utah', 'UT'],
  ['Vermont', 'VT'], ['Virginia', 'VA'], ['Washington', 'WA'], ['West Virginia', 'WV'],
  ['Wisconsin', 'WI'], ['Wyoming', 'WY'], ['Washington, D.C.', 'DC', 'washington-dc'],
]

/**
 * Real Google reviews as published on pitsdatarecovery.com. Device type is set
 * only where the review names the device. Dates are not shown on the live
 * site, so they are left empty rather than guessed.
 */
export const reviews: Array<{
  name: string
  text: string
  deviceType?: DeviceType
  featured?: boolean
}> = [
  {
    name: 'Alicia Hritsko',
    featured: true,
    deviceType: 'external-hdd',
    text: 'I did a lot of research before I chose PITS Global, and I am so glad I did!! Zack kept me informed throughout the whole process & even let me send an external hard drive that I had already purchased to put my recovered data on so that I wouldn’t be charged for another. Their prices are competitive & actually lower than other data recovery places that I researched. Most importantly, they were able to recover ALL my data, so they not only saved my photos, videos & music, but my precious memories as well, which are priceless to me. I will definitely be recommending them to anyone & everyone I know! Thanks guys for saving this Hulk!!',
  },
  {
    name: 'Juan Gutierrez',
    featured: true,
    text: 'Customer service (Emma) was extremely kind and helpful, especially the virtual call for the review. Price was fair and was able to get a 100% recovery of my files (all the ones I cared about were family pictures from the last 25 years).',
  },
  {
    name: 'Jim Morgan',
    featured: true,
    deviceType: 'raid',
    text: 'My RAID system failed many years ago, and I thought everything was gone forever. Back when it happened, I got a quote from another company, and it was so astronomically expensive that I thought I’d never be able to do it. Then, recently, I moved, and I was reminded of all that I lost, and so I contacted PITS. Amazingly, about a decade after the drives failed, they were able to recover 100% of the data, and at a much more reasonable price! It’s not cheap, but at least it was an amount I could make work, and I really can’t describe how it felt to look at all the pictures and videos that I thought were lost forever. My baby pictures, my daughter’s baby pictures, so many memories, and I had no backup. I will also say that I know I was a bit of a pain-in-the-neck customer at times, but throughout the process they were really amazing to work with–always professional and helpful, not to mention flexible. I’m glad I found them and decided to work with them. It was a very positive experience.',
  },
  {
    name: 'B Londagin',
    text: 'Service was quick and data were returned seemlessly. Highly recommend.',
  },
  {
    name: 'Antonio Branham',
    text: 'What can I say, everything went smoothly and I had no issues at all. The team was fast, and the recovery process was completed faster than the expected timeline. I remember talking to John and not being sure if it was possible to recover my data, but during the verification session, I saw all my files once again and could scroll through each of them. At my request, they sent me both a cloud link and shipped a new hard drive. I will definitely use them again if needed.',
  },
  {
    name: 'Tammy Heick',
    deviceType: 'external-hdd',
    text: 'I was beside myself and sick to my stomach….as my external hard drive with many years of pictures….failed! Unfortunately, I did not have them all saved elsewhere! I am so happy with PITS Data Recovery! Not only where they able to recover all files, they were reasonable in price and has awesome customer service! They keep me well informed on the progress and ensured I was fully satisfied! If you experience the need for data recovery, I highly recommend PITS Data Recovery!',
  },
  {
    name: 'Bruce Williams',
    deviceType: 'hdd',
    text: 'I had a 4TB drive that was dropped. PITS recovered 100% of my data, faster than estimated. Excellent service, very accommodating and professional. I couldn’t be happier',
  },
  {
    name: 'Erin Paulsen',
    deviceType: 'hdd',
    text: 'I cannot speak highly enough about the outstanding data recovery services provided by PITS Global. Facing a critical situation with a damaged hard drive, I turned to them, and they exceeded all expectations. The efficiency and precision with which they handled my case were remarkable. I wholeheartedly give them a well-deserved five stars!',
  },
  {
    name: 'Samantha Rocha',
    deviceType: 'external-hdd',
    text: 'I am so happy that I found PITS and sent them my external hard drive. Before making a decision, they explained everything on the call, providing me with a clear understanding of the process and the available options. It was really nice to have multiple choices, and when it comes to recovery as a whole, they did a fantastic job. I got all my files, photos, and videos back. Will definitely use them again!',
  },
  {
    name: 'David Lee',
    deviceType: 'usb',
    text: 'My partner and I share one USB flash drive to store all of our data, whether it’s work-related or family pictures and videos. We basically use it daily and pass it back and forth whenever one of us needs it. On my birthday, we got a new puppy who loves to chew on everything he finds. I think you can guess what happened next. The second I wasn’t paying attention, he got his teeth on the flash drive and absolutely destroyed it. It was bent, cracked, and completely unrecognizable. I panicked because it was my fault for leaving it unattended, so I had to find a way to fix the mess. I found PITS nearby, explained my situation to them, and dropped off the device. I was so anxious—this tiny flash drive held years of memories and important work files. I was honestly preparing myself for the worst, thinking there was no way they could recover anything from such a badly damaged device. But to my surprise, the team at PITS was incredibly reassuring and professional. They examined the flash drive and explained the recovery process, which helped calm my nerves a bit. A few days later, I got the call—they recovered our data! Every single photo, video, and file was there as if nothing had ever happened. That was definitely our most expensive “puppy-related” expense, but in the end, It was absolutely worth the cost!)',
  },
]
