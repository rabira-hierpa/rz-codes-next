import * as migration_20260806_183831_initial from './20260806_183831_initial';

export const migrations = [
  {
    up: migration_20260806_183831_initial.up,
    down: migration_20260806_183831_initial.down,
    name: '20260806_183831_initial'
  },
];
