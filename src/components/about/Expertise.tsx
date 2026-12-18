import { YouTubeFacade } from '@/components/ui/youtube-facade'
import type { ImageCopy } from '@/content/types'

import { CheckList } from './CheckList'

type Props = {
  heading: string
  intro: string
  blocks: { title: string; text: string }[]
  listTitle: string
  list: string[]
  videoHeading: string
  video: { youtubeId: string; title: string; poster: ImageCopy }
}

/** "Industry-Leading Expertise": copy and checklist on the left, video on the right. */
export function Expertise({ heading, intro, blocks, listTitle, list, videoHeading, video }: Props) {
  return (
    <section className="py-16" aria-labelledby="expertise-heading">
      <div className="container-site">
        <h2 id="expertise-heading" className="text-center text-[1.875rem] leading-tight font-bold md:text-h2">
          {heading}
        </h2>
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-2">
          <div className="text-[0.9375rem] leading-relaxed text-ink">
            <p>{intro}</p>
            {blocks.map((b) => (
              <div key={b.title}>
                <h3 className="mt-5 text-lg font-bold text-heading">{b.title}</h3>
                <p className="mt-2">{b.text}</p>
              </div>
            ))}
            <h3 className="mt-5 text-lg font-bold text-heading">{listTitle}</h3>
            <CheckList items={list} />
          </div>
          <div>
            <h3 className="mb-4 text-lg font-bold text-heading">{videoHeading}</h3>
            <YouTubeFacade {...video} />
          </div>
        </div>
      </div>
    </section>
  )
}
