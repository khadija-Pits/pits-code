import {
  CircleQuestionMark,
  Factory,
  FilePen,
  FileSearch,
  Handshake,
  HardDrive,
  Info,
  type LucideProps,
  PhoneCall,
  ReceiptText,
  RefreshCw,
  Server,
  Settings,
  Star,
  Timer,
  Users,
} from 'lucide-react'

import type { NavIconName } from '@/lib/nav-icons'

/** Hard drive seen from the top: casing with the platter (lucide has no such icon). */
function HardDriveTop(props: LucideProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1" />
    </svg>
  )
}

/** USB stick (lucide has no such icon). */
function FlashDrive(props: LucideProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m15 3 6 6-2.5 2.5-6-6z" />
      <path d="M12.5 5.5 4.6 13.4a2 2 0 0 0 0 2.8l3.2 3.2a2 2 0 0 0 2.8 0l7.9-7.9" />
      <path d="m16 5 1 1M18 7l1 1" />
    </svg>
  )
}

/** Memory card with a notched corner (lucide has no such icon). */
function SdCardIcon(props: LucideProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M6 22a2 2 0 0 1-2-2V8l6-6h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2Z" />
      <path d="M10 6v3M13 6v3M16 6v3" />
    </svg>
  )
}

const icons: Record<NavIconName, React.ComponentType<LucideProps>> = {
  'hard-drive': HardDriveTop,
  raid: Server,
  ssd: HardDrive,
  'flash-drive': FlashDrive,
  'sd-card': SdCardIcon,
  info: Info,
  users: Users,
  factory: Factory,
  star: Star,
  phone: PhoneCall,
  process: RefreshCw,
  help: CircleQuestionMark,
  settings: Settings,
  cost: ReceiptText,
  blog: FilePen,
  'case-study': FileSearch,
  partner: Handshake,
  timer: Timer,
}

export function NavIcon({ name, ...props }: { name: NavIconName } & LucideProps) {
  const Cmp = icons[name]
  return <Cmp aria-hidden {...props} />
}
