import * as migration_20261201_160339_initial from './20261201_160339_initial';
import * as migration_20261203_090637_post_blocks_header_image_file_links from './20261203_090637_post_blocks_header_image_file_links';
import * as migration_20261203_104937_featuregrid_image_cards_resource_list from './20261203_104937_featuregrid_image_cards_resource_list';
import * as migration_20261204_101005_accordion_link_items from './20261204_101005_accordion_link_items';
import * as migration_20261204_101015_remove_resource_list from './20261204_101015_remove_resource_list';
import * as migration_20261204_105935_text_block_images from './20261204_105935_text_block_images';
import * as migration_20261204_143325_showcase_cards from './20261204_143325_showcase_cards';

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
    name: '20261203_104937_featuregrid_image_cards_resource_list',
  },
  {
    up: migration_20261204_101005_accordion_link_items.up,
    down: migration_20261204_101005_accordion_link_items.down,
    name: '20261204_101005_accordion_link_items',
  },
  {
    up: migration_20261204_101015_remove_resource_list.up,
    down: migration_20261204_101015_remove_resource_list.down,
    name: '20261204_101015_remove_resource_list',
  },
  {
    up: migration_20261204_105935_text_block_images.up,
    down: migration_20261204_105935_text_block_images.down,
    name: '20261204_105935_text_block_images',
  },
  {
    up: migration_20261204_143325_showcase_cards.up,
    down: migration_20261204_143325_showcase_cards.down,
    name: '20261204_143325_showcase_cards'
  },
];
