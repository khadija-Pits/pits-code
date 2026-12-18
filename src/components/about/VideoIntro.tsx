import { RichText } from '@/components/ui/rich-text'
import { YouTubeFacade } from '@/components/ui/youtube-facade'
import type { ImageCopy } from '@/content/types'

type Props = { heading: string; text: string; video: { youtubeId: string; title: string; poster: ImageCopy } }

/** Centered heading and text with a wide video below ("Who We Are"). */
export function VideoIntro({ heading, text, video }: Props) {
  return (
    <section className="py-16" aria-labelledby="who-heading">
      <div className="container-site">
        <h2 id="who-heading" className="text-center text-[1.875rem] leading-tight font-bold md:text-h2">
          {heading}
        </h2>
        <p className="mx-auto mt-5 max-w-5xl text-center text-[0.9375rem] leading-relaxed text-ink">
          <RichText text={text} />
        </p>
        <YouTubeFacade {...video} className="mx-auto mt-8 max-w-5xl" />
      </div>
    </section>
  )
}
