import type { CertificationCopy, FeatureCopy, FormCopy, ImageCopy, StepCopy } from './types'

/** Blocks reused on several pages (Home, services, About). English copy. */

export const certifications: CertificationCopy[] = [
  {
    label: 'SAM Approved',
    href: '',
    image: {
      src: '/images/certifications/sam-approved.png',
      alt: 'SAM Approved US Government Vendor badge',
      width: 60,
      height: 60,
    },
  },
  {
    label: 'PCI DSS',
    href: '',
    image: {
      src: '/images/certifications/pci-dss.webp',
      alt: 'PCI DSS Compliant certification logo',
      width: 60,
      height: 60,
    },
  },
  {
    label: 'HIPAA Compliant',
    href: '',
    image: {
      src: '/images/certifications/hipaa.webp',
      alt: 'HIPAA Compliant certification logo',
      width: 60,
      height: 60,
    },
  },
  {
    label: 'D&B Verified',
    href: '',
    image: {
      src: '/images/certifications/dnb-verified.webp',
      alt: 'Dun & Bradstreet Verified certification logo',
      width: 60,
      height: 60,
    },
  },
]

export const certificationsIntro = {
  highlight: 'Certified.',
  heading: 'Secure. Trusted Nationwide.',
  text: 'We operate under recognized security and compliance standards to safeguard your data with strict confidentiality from intake to recovery.',
}

export const processSteps: StepCopy[] = [
  {
    title: 'Free Consultation',
    text: 'We begin with a free consultation to understand your data loss situation and explain how the recovery process works.',
  },
  {
    title: 'Full Diagnostics',
    text: 'Drop off your device locally or ship it using our prepaid, insured label. Our engineers perform a full diagnostic to identify the issue and define the recovery approach.',
  },
  {
    title: 'Review & Decide',
    text: 'You receive a fixed-price quote based on recovery complexity and turnaround option. Approve the recovery or have your device returned with no obligation.',
  },
  {
    title: 'Secure Delivery',
    text: 'Recovered data is delivered via encrypted media or secure cloud transfer. Upon confirmation of delivery, all recovered data is permanently erased from our systems.',
  },
]

const story = (n: number, headline: string, videoUrl: string) => ({
  headline,
  videoUrl,
  poster: {
    src: `/images/stories/story-${n}.webp`,
    alt: `Video thumbnail: ${headline}`,
    width: 640,
    height: 360,
  },
})

const V = 'https://www.pitsdatarecovery.com/wp-content/uploads'

/** Customer video stories. Videos stay hosted on the live site for now. */
export const stories = [
  story(
    1,
    'PITS Recovered Everything When Others Couldn’t.',
    `${V}/2024/09/Unionsine-1TB-Hard-Drive-Fully-Recovered-_-Sophias-Data-Recovery-Success-Story.mp4`,
  ),
  story(
    2,
    'PITS Recovered 100% of the Photos I Couldn’t Afford to Lose.',
    `${V}/2026/05/Students-1TB-Hard-Drive-Failed-_-PITS-Recovered-100-of-Her-Photos.mp4`,
  ),
  story(
    3,
    'PITS Recovered 12TB of Client Data From Damaged Drives.',
    `${V}/2026/05/Video-Producer-Recovers-Client-Data-from-Failed-SSD-HDD-_-PITS-Review.mp4`,
  ),
  story(
    4,
    'PITS Recovered the Files That Meant Everything to Me.',
    `${V}/2026/06/Photographers-Failed-Crucial-SSD-Recovered-_-PITS-Data-Recovery-Review.mp4`,
  ),
  story(
    5,
    'PITS Helped Recover My External Drive When Nothing Else Worked.',
    `${V}/2026/05/Graphic-Designers-External-Hard-Drive-Failed-_-PITS-Recovered-His-Data.mp4`,
  ),
  story(
    6,
    'PITS Recovered All the Special Moments I Thought Were Gone.',
    `${V}/2026/05/Lost-Family-Photos-Recovered-from-Memory-Card-_-PITS-Data-Recovery-Review.mp4`,
  ),
  story(
    7,
    'PITS Recovered Critical Files Another Company Said Were Unrecoverable.',
    `${V}/2026/05/Another-Company-Said-It-Was-Unrecoverable.-We-Recovered-It-_-PITS-Data-Recovery.mp4`,
  ),
  story(
    8,
    'PITS Recovered 100% of My Data When My MacBook Died.',
    `${V}/2025/11/MacBook-Data-Recovery-in-the-UK-_-Lily-Grays-100-Data-Recovery-Success-Story.mp4`,
  ),
  story(
    9,
    'PITS Gave Me Back the Photos I Thought I Had Lost Forever.',
    `${V}/2026/08/Recovered-Precious-Photos-from-an-Old-Seagate-Hard-Drive-_-PITS-Data-Recovery-UK-Review.mp4`,
  ),
]

export const storiesIntro = {
  heading: 'Client Success Stories',
  subheading: '100,000+ drives recovered',
}

export const requestHelpBlock = {
  heading: 'Request Help',
  eyebrow: 'Professional Data Recovery',
  title: 'We’re Here to Help',
  text: 'Our experienced team is committed to helping you recover your critical data. No matter the situation, we work diligently to ensure the best possible outcome. Take action now and let us restore what’s important to you.',
  image: {
    src: '/images/shared/request-help.webp',
    alt: 'Data recovery engineer working at a microscope in the lab',
    width: 900,
    height: 700,
  },
}

/** "Why Choose Us" (Home and service pages). */
export const whyChooseUs = {
  heading: 'Why Choose Us',
  features: [
    {
      icon: 'headset',
      title: '24/7 Emergency Service',
      text: 'Data loss can happen at any time. Our expert recovery team is available 24/7, every day of the year, to provide immediate support whenever you need it.',
      link: { label: 'Get Emergency Help Now', href: '' },
    },
    {
      icon: 'shield',
      title: 'Risk-Free Evaluation',
      text: 'We begin with a no-obligation evaluation. Our technicians assess the device, diagnose the issue, and outline a clear recovery plan so you can decide with confidence.',
      link: { label: 'See How Our Process Works', href: '' },
    },
    {
      icon: 'star',
      title: 'Trusted By Our Customers',
      text: 'Your satisfaction is our priority. With years of experience, we’re committed to successful recoveries and reliable, professional service.',
      link: { label: 'Read Customer Reviews', href: '' },
    },
    {
      icon: 'file-lock',
      title: 'Confidential Data Handling',
      text: 'Your files stay private from intake to delivery. Recovered data is sent via encrypted media or secure transfer, then permanently erased from our systems.',
    },
    {
      icon: 'map-pin',
      title: '50+ Locations Across The US',
      text: 'We offer over 50 drop-off locations across the U.S., making it simple and convenient to submit your device for recovery, no matter where you’re located.',
      link: { label: 'Find Your Nearest Location', href: '/locations/' },
    },
    {
      icon: 'award',
      title: 'Certified & Proven Services',
      text: 'Our team is certified and uses proven recovery methods, giving you confidence in the safety and success of your data recovery.',
      link: { label: 'View Our Certifications', href: '' },
    },
  ] satisfies FeatureCopy[],
}

/** Red "Need Data Recovery? Start Here." block with the lead form. */
export const startHere = {
  eyebrow: 'Professional Data Recovery',
  heading: 'Need Data Recovery? Start Here.',
  text: 'From evaluation to recovery, our process is secure, transparent, and built for maximum success.',
  bullets: ['99% Success Rate', '100% Secure Process', '24/7 Support'],
  form: { title: 'Start Recovery Process', subtitle: 'All fields are required' } satisfies FormCopy,
}

/** Customer dashboard promo. */
export const dashboardPromo = {
  heading: 'Dedicated Data Recovery Dashboard',
  text: 'Stay informed and in control with real-time updates throughout the entire recovery process.',
  features: [
    {
      icon: 'layout-dashboard',
      title: 'Case Overview',
      text: 'View all recovery cases and their current status at a glance.',
    },
    {
      icon: 'activity',
      title: 'Case Progress Tracking',
      text: 'Follow recovery progress as your case moves through each stage.',
    },
    {
      icon: 'message-square',
      title: 'Direct Case Communication',
      text: 'Contact your assigned case manager for updates or questions.',
    },
  ] satisfies FeatureCopy[],
  cta: 'Access Dashboard',
  image: {
    src: '/images/shared/dashboard.webp',
    alt: 'PITS Data Recovery customer dashboard showing active recovery cases, case status and manager details',
    width: 800,
    height: 518,
  } satisfies ImageCopy,
}

/** "Our Blogs" heading copy; posts differ per page. */
export const blogIntro = {
  heading: 'Our Blogs',
  text: 'Explore expert insights, guides, and tips on keeping your data safe.',
  all: { label: 'View All Blogs', href: '' },
  readMore: 'Read More',
}

/** Shared "Contact Us" link next to the phone button under Our Data Recovery Process. */
export const contactLink = { label: 'Contact Us', href: '/request-help/' }

/** Hero badge and call label used by every service hero. */
export const heroShared = {
  badge: { lead: 'Lost data?', rest: 'We can help recover it.' },
  callLabel: 'Call Us:',
}
