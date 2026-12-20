<template>
  <div class="text-xs">
    <MenuBar :menus="menus" />
    <div class="flex gap-0.5">
      <button class="btn-lg"><IconDeploy :size="8" /> Deploy</button>
      <button class="btn-lg"><IconRecall :size="8" />Recall</button>
      <button class="btn-lg">Hold</button>
    </div>
    <DataTable
      :columns="droneColumns"
      :rows="game.drones"
      v-model:selected="selectedKey"
      @row-contextmenu="openMenu"
    />
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import IconDeploy from '@/components/icons/IconDeploy.vue';
import IconRecall from '@/components/icons/IconRecall.vue';
import DataTable from '../form/DataTable.vue';
import { droneColumns } from './DroneTableSetup.ts';
import useGameStore from '@/stores/gameState';
import useWindowStore from '@/stores/window';
import type { DroneState } from '@/types/game';
import MenuBar from '../form/MenuBar.vue';
import type { Menu } from '../form/MenuSetup';

const game = useGameStore();
const windowStore = useWindowStore();

const menus: Menu[] = [{ label: 'File' }, { label: 'Edit' }, { label: 'View' }, { label: 'Help' }];

/** Key of the selected drone, for Deploy/Recall/Hold to act on. */
const selectedKey = ref<string | null>(null);

const openMenu = (event: MouseEvent, drone: DroneState) => {
  windowStore.openContext(event, 'DRONE', drone.key, 'droneTable');
};
</script>
