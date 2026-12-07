<template>
  <Teleport to="body">
    <div class="fixed inset-0 z-[1000]">
      <WindowFrame v-for="win in windows" :key="win.title"  :title="win.title">
        <component :is="win.component" v-bind="win.props" />
      </WindowFrame>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import WindowFrame from './WindowFrame.vue';
import useWindowStore from '@/stores/window.ts';
import { storeToRefs } from 'pinia';

const windowStore = useWindowStore();

const { windows } = storeToRefs(windowStore)
</script>