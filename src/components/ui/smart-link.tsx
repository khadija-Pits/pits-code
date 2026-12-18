import { Link } from '@/i18n/navigation'

type Props = Omit<React.ComponentProps<'a'>, 'href'> & {
  href?: string | null
  /** Element used when there is no href: 'div' for block cards that contain headings. */
  fallback?: 'span' | 'div'
}

const isExternal = (href: string) => /^(https?:|mailto:|tel:|#)/.test(href)

/**
 * One link component for CMS-driven hrefs:
 * - empty href   -> plain text (pages that are not built yet)
 * - internal     -> locale-aware next-intl <Link>
 * - external/tel -> <a> (external http(s) links open in the same tab, like the live site)
 */
export function SmartLink({ href, children, fallback = 'span', ...props }: Props) {
  if (!href) {
    const { className, id } = props
    const Tag = fallback
    return (
      <Tag className={className} id={id}>
        {children}
      </Tag>
    )
  }
  if (isExternal(href)) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    )
  }
  return (
    <Link href={href} {...props}>
      {children}
    </Link>
  )
}
