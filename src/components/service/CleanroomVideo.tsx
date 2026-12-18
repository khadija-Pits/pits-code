import { RichText } from '@/components/ui/rich-text'
import { YouTubeFacade } from '@/components/ui/youtube-facade'
import type { ImageCopy } from '@/content/types'

type Props = {
  heading: string
  paragraphs: string[]
  video: { youtubeId: string; title: string; poster: ImageCopy }
}

export function CleanroomVideo({ heading, paragraphs, video }: Props) {
  return (
    <section className="py-16" aria-labelledby="cleanroom-heading">
      <div className="container-site">
        <h2 id="cleanroom-heading" className="text-center text-[1.875rem] leading-tight font-bold md:text-h2">
          {heading}
        </h2>
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-2">
          <div className="space-y-4 text-[0.9375rem] leading-relaxed text-ink">
            {paragraphs.map((p, i) => (
              <p key={i}>
                <RichText text={p} />
              </p>
            ))}
          </div>
          <YouTubeFacade {...video} />
        </div>
      </div>
    </section>
  )
}
