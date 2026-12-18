import * as migration_20261218_152839_initial from './20261218_152839_initial';
import * as migration_20261218_160440_nav_promo from './20261218_160440_nav_promo';
import * as migration_20261218_173143_nav_icons from './20261218_173143_nav_icons';

export const migrations = [
  {
    up: migration_20261218_152839_initial.up,
    down: migration_20261218_152839_initial.down,
    name: '20261218_152839_initial',
  },
  {
    up: migration_20261218_160440_nav_promo.up,
    down: migration_20261218_160440_nav_promo.down,
    name: '20261218_160440_nav_promo',
  },
  {
    up: migration_20261218_173143_nav_icons.up,
    down: migration_20261218_173143_nav_icons.down,
    name: '20261218_173143_nav_icons'
  },
];
