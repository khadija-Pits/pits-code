import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

/** Button styles, shared by <button>, <a> and <Link> (use `buttonVariants`). */
export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-btn font-bold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary: 'bg-brand-red text-white hover:bg-brand-red-dark focus-visible:outline-brand-navy',
        navy: 'bg-brand-navy text-white hover:bg-brand-navy-dark focus-visible:outline-brand-navy',
        white: 'bg-white text-ink hover:bg-surface focus-visible:outline-white',
        outlineLight:
          'border-2 border-white/80 text-white hover:bg-white hover:text-dark focus-visible:outline-white',
        outline:
          'border border-brand-red text-brand-red hover:bg-brand-red hover:text-white focus-visible:outline-brand-navy',
      },
      size: {
        xs: 'h-7 px-3 text-sm',
        sm: 'h-9 px-4 text-[0.9375rem]',
        md: 'h-11 px-5 text-base',
        lg: 'h-13 px-7 text-lg',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
)

export type ButtonVariants = VariantProps<typeof buttonVariants>

export function Button({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<'button'> & ButtonVariants) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />
}
