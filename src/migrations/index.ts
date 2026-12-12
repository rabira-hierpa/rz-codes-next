import * as migration_20260806_183831_initial from './20260806_183831_initial';
import * as migration_20261211_103602_add_github_repos from './20261211_103602_add_github_repos';

export const migrations = [
  {
    up: migration_20260806_183831_initial.up,
    down: migration_20260806_183831_initial.down,
    name: '20260806_183831_initial',
  },
  {
    up: migration_20261211_103602_add_github_repos.up,
    down: migration_20261211_103602_add_github_repos.down,
    name: '20261211_103602_add_github_repos'
  },
];
