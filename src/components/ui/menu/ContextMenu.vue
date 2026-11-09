<template>
  <div
    v-if="uiStore.contextMenuOpen"
    class="fixed pointer-events-auto bg-gray-900/90 w-24 text-[9px] z-10"
    :style="{ left: `${uiStore.contextMenuCords.x}px`, top: `${uiStore.contextMenuCords.y}px` }"
    @pointerdown.stop
  >
    <ul class="list-disc-none cursor-pointer">
      <li
        class="px-1 py-0.5 hover:bg-white/10 transition-colors"
        v-for="i in activeMenuItems"
        :key="i.label"
        @click="i.click"
      >
        {{ i.label }}
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import useUiStore from '@/stores/ui';
import useContextMenus from './contextMenuIndex';
import { computed } from 'vue';
const uiStore = useUiStore();
const { droneMenuItems, asteroidMenuItems } = useContextMenus();

export interface ContextMenu {
  click: () => void;
  label: string;
}

const activeMenuItems = computed((): ContextMenu[] => {
  if (uiStore.menuMarker) {
    if (uiStore.menuMarker.label === 'Asteroid') {
      return asteroidMenuItems;
    } else if (uiStore.menuMarker.label === 'Drone') {
      return droneMenuItems;
    }
  }
  return [];
});
</script>
