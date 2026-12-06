<template>
  <Teleport to="body">
    <div class="fixed inset-0 pointer-events-none z-[1000]">
      <WindowFrame v-for="win in windows" :key="win.title">
        <component :is="win.component" v-bind="win.props" />
      </WindowFrame>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import WindowFrame from './WindowFrame.vue';
import WindowDrones from './WindowDrones.vue';
import { ref, type Component } from 'vue';
export interface Window {
  title: string;
  component: Component;
  props: Record<string, unknown>;
}

const windows = ref<Window[]>([
  { title: 'FUck whatever',
    component: WindowDrones,
    props: { key: 'test'}
  }
]);

</script>