<template>
  <div class="fixed top-18 right-8 bg-slate-800 text-white">
    <p>drones: {{ game.launchedDrones.length + game.dockedDrones.length }}</p>
    <p
      @contextmenu.prevent.stop="openMenu($event, d)"
      v-for="d in game.launchedDrones"
      :key="d.key"
    >
      {{ d.type }} hp:{{ d.health }} cargo:{{ d.cargo }} LAUNCHED
    </p>
    <p @contextmenu.prevent.stop="openMenu($event, d)" v-for="d in game.dockedDrones" :key="d.key">
      {{ d.type }} hp:{{ d.health }} cargo:{{ d.cargo }} DOCKED
    </p>
  </div>
</template>

<script setup lang="ts">
import useGameStore from '@/stores/gameState';
import useUiStore from '@/stores/ui';
import type { DroneState, Marker } from '@/types/game';

const ui = useUiStore();
const game = useGameStore();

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
