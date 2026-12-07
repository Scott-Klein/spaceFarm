<template>
  <div class="h-dvh flex flex-col">
    <WindowMaster />
    <RouterView />
  </div>
</template>
<script setup lang="ts">
import { RouterView } from 'vue-router';
import WindowMaster from './components/ui/windows/WindowMaster.vue';
</script>
