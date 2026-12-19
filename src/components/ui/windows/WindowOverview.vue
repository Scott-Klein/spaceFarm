<template>
  <div><DataTable :columns="overviewColumns" :rows="game.markers" @row-contextmenu="openMenu" /></div>
</template>

<script setup lang="ts">
import useGameStore from '@/stores/gameState';
import DataTable from '../form/DataTable.vue';
import { overviewColumns } from './OverviewTableSetup';
import useWindowStore from '@/stores/window.ts';
import type { Marker } from '@/types/game.ts';
import { kindFromKey } from './ContextMenu/ContextMenu.ts';
const game = useGameStore();
const window = useWindowStore();
const openMenu = (event: MouseEvent, entity: Marker) => {
  window.openContext(event, kindFromKey(entity.key), entity.key, 'overview')
}
</script>
