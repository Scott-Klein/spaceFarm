<template>
  <div class="text-xs">
    <div class="font-ui font-light text-ink flex gap-2.5 px-1 py-0.5">
      <button class="underline-offset-2"><u class="underline-offset-2">F</u>ile</button>
      <button><u class="underline-offset-2">E</u>dit</button>
      <button><u class="underline-offset-2">V</u>iew</button>
      <button><u class="underline-offset-2">U</u>nit</button>
      <button><u class="underline-offset-2">F</u>leet</button>
      <button><u class="underline-offset-2">H</u>elp</button>
    </div>
    <HorizontalSeparator />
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
import HorizontalSeparator from '../form/HorizontalSeparator.vue';
import IconRecall from '@/components/icons/IconRecall.vue';
import DataTable from '../form/DataTable.vue';
import { droneColumns } from '../DroneTableSetup';
import useGameStore from '@/stores/gameState';
import useUiStore from '@/stores/ui';
import type { DroneState, Marker } from '@/types/game';

const game = useGameStore();
const ui = useUiStore();

/** Key of the selected drone, for Deploy/Recall/Hold to act on. */
const selectedKey = ref<string | null>(null);

const openMenu = (event: MouseEvent, drone: DroneState) => {
  const m: Marker = {
    x: event.clientX,
    y: event.clientY,
    label: 'Drone',
    distance: 0,
    key: drone.key,
  };

  ui.openMenu(event, m);
};
</script>
