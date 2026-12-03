import * as migration_20261201_160339_initial from './20261201_160339_initial';
import * as migration_20261203_090637_post_blocks_header_image_file_links from './20261203_090637_post_blocks_header_image_file_links';
import * as migration_20261203_104937_featuregrid_image_cards_resource_list from './20261203_104937_featuregrid_image_cards_resource_list';

export const migrations = [
  {
    up: migration_20261201_160339_initial.up,
    down: migration_20261201_160339_initial.down,
    name: '20261201_160339_initial',
  },
  {
    up: migration_20261203_090637_post_blocks_header_image_file_links.up,
    down: migration_20261203_090637_post_blocks_header_image_file_links.down,
    name: '20261203_090637_post_blocks_header_image_file_links',
  },
  {
    up: migration_20261203_104937_featuregrid_image_cards_resource_list.up,
    down: migration_20261203_104937_featuregrid_image_cards_resource_list.down,
    name: '20261203_104937_featuregrid_image_cards_resource_list'
  },
];
