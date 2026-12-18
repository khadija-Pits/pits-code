/** Device types, in the order the live consultation form lists them. */
export const deviceTypes = [
  { value: 'hdd', label: 'Hard Disk Drive (HDD)' },
  { value: 'ssd', label: 'Solid State Drive (SSD)' },
  { value: 'usb', label: 'USB Flash Drive' },
  { value: 'external-hdd', label: 'External Hard Drive' },
  { value: 'raid', label: 'RAID Array' },
  { value: 'nas', label: 'NAS Device' },
  { value: 'desktop', label: 'Desktop Computer' },
  { value: 'laptop', label: 'Laptop' },
  { value: 'server', label: 'Server' },
  { value: 'tape', label: 'Tape Drive' },
  { value: 'san', label: 'SAN System' },
  { value: 'camera', label: 'Digital Camera' },
  { value: 'memory-card', label: 'Memory Card' },
  { value: 'optical', label: 'CD/DVD/Blu-ray Disc' },
  { value: 'vm', label: 'Virtual Machine' },
  { value: 'console', label: 'Gaming Console' },
  { value: 'other', label: 'Other' },
] as const

export type DeviceType = (typeof deviceTypes)[number]['value']

export const deviceValues = deviceTypes.map((d) => d.value) as [DeviceType, ...DeviceType[]]

export const deviceLabel = (value: string | null | undefined) =>
  deviceTypes.find((d) => d.value === value)?.label ?? value ?? ''
