import {
  CalendarCheck,
  ThumbsUp,
  Activity,
  Award,
  BadgeCheck,
  ChartColumn,
  Clock,
  FileLock2,
  Headset,
  LayoutDashboard,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Star,
  type LucideProps,
} from 'lucide-react'

import type { IconName } from '@/content/types'

const icons = {
  'thumbs-up': ThumbsUp,
  'calendar-check': CalendarCheck,
  headset: Headset,
  shield: ShieldCheck,
  star: Star,
  'file-lock': FileLock2,
  'map-pin': MapPin,
  award: Award,
  'bar-chart': ChartColumn,
  clock: Clock,
  'badge-check': BadgeCheck,
  'layout-dashboard': LayoutDashboard,
  activity: Activity,
  'message-square': MessageSquare,
} satisfies Record<IconName, React.ComponentType<LucideProps>>

/** Content files name icons by string; this maps them to lucide components. */
export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Cmp = icons[name]
  return <Cmp aria-hidden {...props} />
}
