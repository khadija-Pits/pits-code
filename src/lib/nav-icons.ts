/** Icons an editor can pick for a menu link or promo box (Navigation global). Rendered by NavIcon. */
export const navIconOptions = [
  { label: 'Hard drive', value: 'hard-drive' },
  { label: 'RAID / server', value: 'raid' },
  { label: 'SSD', value: 'ssd' },
  { label: 'Flash drive', value: 'flash-drive' },
  { label: 'SD card', value: 'sd-card' },
  { label: 'Info', value: 'info' },
  { label: 'People', value: 'users' },
  { label: 'Factory', value: 'factory' },
  { label: 'Star', value: 'star' },
  { label: 'Phone', value: 'phone' },
  { label: 'Process', value: 'process' },
  { label: 'Question', value: 'help' },
  { label: 'Settings', value: 'settings' },
  { label: 'Price', value: 'cost' },
  { label: 'Article', value: 'blog' },
  { label: 'Case study', value: 'case-study' },
  { label: 'Partner', value: 'partner' },
  { label: 'Timer', value: 'timer' },
] as const

export type NavIconName = (typeof navIconOptions)[number]['value']
