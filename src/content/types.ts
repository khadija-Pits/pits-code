/**
 * Shared shapes for page copy in src/content/<locale>/.
 * `href: ''` means "page not built yet": SmartLink renders plain text, and
 * standalone buttons with an empty href are not rendered.
 */

export type LinkCopy = { label: string; href: string }

export type ImageCopy = { src: string; alt: string; width: number; height: number }

export type IconName =
  | 'thumbs-up'
  | 'calendar-check'
  | 'headset'
  | 'shield'
  | 'star'
  | 'file-lock'
  | 'map-pin'
  | 'award'
  | 'bar-chart'
  | 'clock'
  | 'badge-check'
  | 'layout-dashboard'
  | 'activity'
  | 'message-square'

export type ServiceCardCopy = {
  title: string
  text: string
  href: string
  image: ImageCopy
}

export type FeatureCopy = { icon: IconName; title: string; text: string; link?: LinkCopy }

export type StepCopy = { title: string; text: string }

export type FaqCopy = { question: string; answer: string }

export type StoryCopy = { headline: string; poster: ImageCopy; videoUrl: string }

export type BlogCardCopy = { title: string; readTime: string; href: string; image: ImageCopy }

export type CertificationCopy = { label: string; href: string; image: ImageCopy }

export type FormCopy = { title: string; subtitle: string }

/** A paragraph of copy; `**text**` marks bold runs. */
export type RichParagraph = string

export type CardCopy = { title: string; text: string; link?: LinkCopy }

export type FailureIconName = 'clicking' | 'dropped' | 'water' | 'dead' | 'repair' | 'crashed' | 'fire' | 'firmware' | 'logical'

/**
 * Everything one service page needs. The service template renders any
 * ServiceCopy; optional sections are skipped when absent.
 */
export type ServiceCopy = {
  slug: string
  /** Short name for breadcrumbs and JSON-LD, e.g. "Hard Drive Recovery". */
  name: string
  meta: { title: string; description: string }
  /** Review device types to show; empty = all Google reviews. */
  reviewDevices: string[]
  hero: {
    title: string
    text: string
    trust: ReadonlyArray<{ icon: IconName; label: string }>
    image: ImageCopy
  }
  intro: { heading: string; paragraphs: RichParagraph[]; image: ImageCopy }
  brands?: { heading: string; paragraphs: RichParagraph[]; logos: ImageCopy[] }
  types?: { heading: string; text: string; cards: Array<CardCopy & { image: ImageCopy }> }
  failures?: { heading: string; cards: Array<CardCopy & { icon: FailureIconName }> }
  cleanroom?: { heading: string; paragraphs: RichParagraph[]; video: { youtubeId: string; title: string; poster: ImageCopy } }
  blog: { posts: BlogCardCopy[] }
  faq: { heading: string; items: FaqCopy[] }
}
