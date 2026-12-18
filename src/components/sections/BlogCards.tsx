import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Image from 'next/image'

import { SmartLink } from '@/components/ui/smart-link'
import type { BlogCardCopy, LinkCopy } from '@/content/types'

type Props = { heading: string; text: string; all: LinkCopy; readMore: string; posts: BlogCardCopy[] }

export function BlogCards({ heading, text, all, readMore, posts }: Props) {
  return (
    <section className="bg-surface py-16" aria-labelledby="blog-heading">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="blog-heading" className="text-[1.875rem] leading-tight font-bold md:text-h2">
              {heading}
            </h2>
            <p className="mt-3 text-[0.9375rem] text-ink">{text}</p>
          </div>
          {all.href ? (
            <SmartLink
              href={all.href}
              className="inline-flex items-center gap-1 border-b-2 border-brand-red pb-0.5 text-sm font-bold text-brand-red"
            >
              {all.label}
              <ArrowRight aria-hidden className="size-4" />
            </SmartLink>
          ) : null}
        </div>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {posts.map((post) => (
            <li key={post.title}>
              <SmartLink
                href={post.href}
                fallback="div"
                className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-white"
              >
                <div className="relative aspect-[16/9] bg-line">
                  <Image
                    src={post.image.src}
                    alt={post.image.alt}
                    fill
                    sizes="(min-width: 768px) 365px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <p className="text-xs text-muted">{post.readTime}</p>
                  <h3 className="mt-2 flex-1 text-base leading-snug font-bold group-hover:text-brand-red">
                    {post.title}
                  </h3>
                  <p className="mt-4 flex items-center justify-between border-t border-line pt-3 text-sm text-muted">
                    {readMore}
                    <ArrowUpRight aria-hidden className="size-4" />
                  </p>
                </div>
              </SmartLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
