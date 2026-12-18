import { CircleCheck } from 'lucide-react'

/** Red check-mark list used in About sections. */
export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-[0.9375rem] text-ink">
          <CircleCheck aria-hidden className="mt-0.5 size-[18px] shrink-0 text-brand-red" />
          {item}
        </li>
      ))}
    </ul>
  )
}
