import type { ServiceCopy } from '../../types'

import { hardDriveRecovery } from './hard-drive-recovery'

/**
 * Every service page that is built. The service route generates one static
 * page per entry; add a data file here to publish a new service.
 */
export const services: Record<string, ServiceCopy> = {
  [hardDriveRecovery.slug]: hardDriveRecovery,
}

export const serviceSlugs = Object.keys(services)
