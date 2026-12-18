import { MessageSquareText, Phone } from 'lucide-react'

import { buttonVariants } from '@/components/ui/button'
import { SmartLink } from '@/components/ui/smart-link'
import type { LinkCopy } from '@/content/types'
import { telHref } from '@/lib/phone'
import { cn } from '@/lib/utils'

/** Red "call" button + outlined "Contact Us" link, used beside section copy. */
export function CallButtons({ phone, contact, className }: { phone: string; contact?: LinkCopy; className?: string }) {
  return (
    <div className={cn('mt-6 flex flex-wrap gap-3', className)}>
      <a href={telHref(phone)} className={cn(buttonVariants({ size: 'sm' }))}>
        <Phone aria-hidden />
        {phone}
      </a>
      {contact?.href ? (
        <SmartLink href={contact.href} className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'bg-white')}>
          <MessageSquareText aria-hidden />
          {contact.label}
        </SmartLink>
      ) : null}
    </div>
  )
}
