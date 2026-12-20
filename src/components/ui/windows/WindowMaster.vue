<template>
  <Teleport to="body">
    <div class="fixed inset-0 pointer-events-none z-1000">
      <WindowFrame
        v-for="win in openWindows"
        v-show="!win.minimised"
        :key="win.id"
        :ui="win.ui"
        :title="win.title"
        @close="windowStore.close(win.id)"
        @minimise="windowStore.minimise(win.id)"
      >
        <component :is="win.component" v-bind="propsFor(win)" />
      </WindowFrame>
      <div class="absolute bottom-0 inset-x-0 flex flex-wrap-reverse gap-0.5">
        <WindowMinimised
          v-for="win in minimisedWindows"
          :key="win.id"
          :ui="win.ui"
          :title="win.title"
          @close="windowStore.close(win.id)"
          @restore="windowStore.open(win.id)"
        />
      </div>
      <ContextMenu class="z-1001" v-if="windowStore.contextMenu" :context-menu="windowStore.contextMenu" />
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import WindowFrame from './WindowFrame.vue';
import WindowMinimised from './WindowMinimised.vue';
import useWindowStore from '@/stores/window.ts';
import useGameStore from '@/stores/gameState';
import type { Window } from '@/types/windows';
import { storeToRefs } from 'pinia';
import { onMounted } from 'vue';
import ContextMenu from '@/components/ui/windows/ContextMenu/ContextMenu.vue'

const windowStore = useWindowStore();

const { openWindows, minimisedWindows } = storeToRefs(windowStore);
const { launchedDrones } = storeToRefs(useGameStore());

const propsFor = (win: Window) =>
  win.type === 'FORMATION' ? { ...win.props, launchedDrones: launchedDrones.value } : win.props;

onMounted(()=> {
  windowStore.createWindow('DRONE');
  windowStore.createWindow('OVERVIEW');
  windowStore.createWindow('THRUST');
  windowStore.createWindow('FORMATION');
})
</script>
