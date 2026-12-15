<template>
  <div class="absolute inset-0 w-full h-full pointer-events-none text-white">
    <div
      class="cursor-pointer absolute -translate-y-1/2 pointer-events-auto hover:outline outline-white/50 overflow-hidden"
      v-for="m in gameStore.markers"
      :key="`${m.key}`"
      :style="{ left: `${m.x}px`, top: `${m.y}px` }"
      @contextmenu.prevent.stop="openMarkerMenu($event, m)"
    >
      x <span class="text-[9px] text-white/50">{{ formatDistance(m.distance) }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import useGameStore from '@/stores/gameState';
import useWindowStore from '@/stores/window';
import { kindFromLabel } from '@/components/ui/windows/ContextMenu/ContextMenu';
import type { Marker } from '@/types/game';
const gameStore = useGameStore();
const windowStore = useWindowStore();
const formatDistance = (num: number) =>
  num > 1000 ? `${(num / 1000).toFixed(1)}k` : num.toFixed(0);

const openMarkerMenu = (ev: MouseEvent, m: Marker) => {
  const kind = kindFromLabel(m.label);
  if (kind) windowStore.openContext(ev, kind, m.key);
};
</script>
