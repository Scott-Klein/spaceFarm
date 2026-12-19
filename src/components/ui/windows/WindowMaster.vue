<template>
  <Teleport to="body">
    <div class="fixed inset-0 pointer-events-none z-1000">
      <WindowFrame v-for="win in openWindows" :key="win.id" :ui="win.ui" :title="win.title" @close="windowStore.close(win.id)">
        <component :is="win.component" v-bind="win.props" />
      </WindowFrame>
      <ContextMenu class="z-1001" v-if="windowStore.contextMenu" :context-menu="windowStore.contextMenu" />
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import WindowFrame from './WindowFrame.vue';
import useWindowStore from '@/stores/window.ts';
import { storeToRefs } from 'pinia';
import { onMounted } from 'vue';
import ContextMenu from '@/components/ui/windows/ContextMenu/ContextMenu.vue'

const windowStore = useWindowStore();

const { openWindows } = storeToRefs(windowStore);

onMounted(()=> {
  windowStore.createWindow('DRONE');
  windowStore.createWindow('OVERVIEW');
  windowStore.createWindow('THRUST');
})
</script>
