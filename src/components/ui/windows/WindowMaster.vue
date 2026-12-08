<template>
  <Teleport to="body">
    <div class="fixed inset-0 pointer-events-none z-[1000]">
      <WindowFrame v-for="win in openWindows" :key="win.title"  :title="win.title" @close="windowStore.close(win.id)">
        <component :is="win.component" v-bind="win.props" />
      </WindowFrame>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import WindowFrame from './WindowFrame.vue';
import useWindowStore from '@/stores/window.ts';
import { storeToRefs } from 'pinia';
import { onMounted } from 'vue';

const windowStore = useWindowStore();

const { openWindows } = storeToRefs(windowStore);

onMounted(()=> {
  windowStore.createWindow('DRONE');
})
</script>