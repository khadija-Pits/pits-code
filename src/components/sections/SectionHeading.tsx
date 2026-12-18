import { cn } from '@/lib/utils'

type Props = {
  title: React.ReactNode
  text?: string
  align?: 'center' | 'left'
  /** Light text for dark sections. */
  invert?: boolean
  className?: string
  id?: string
}

export function SectionHeading({ title, text, align = 'center', invert, className, id }: Props) {
  return (
    <div className={cn(align === 'center' && 'mx-auto text-center', 'max-w-5xl', className)}>
      <h2 id={id} className={cn('text-[1.875rem] leading-tight font-bold md:text-h2', invert ? 'text-white' : 'text-heading')}>
        {title}
      </h2>
      {text ? (
        <p className={cn('mt-4 text-[0.9375rem] leading-relaxed', invert ? 'text-white/85' : 'text-ink')}>
          {text}
        </p>
      ) : null}
    </div>
  )
}
