<template>
  <div class="text-xs grid gap-2">
    <MenuBar :menus="menus" />
    <!-- buttons will go here-->
    <div class="fieldset m-px relative p-4">
      <p class="absolute -top-2 left-2 bg-face text-xs px-1 font-ui font-semibold">Main engine</p>
      <div class="flex gap-2">
        <VerticalSlider label="ORD" v-model="throttleDemand" />
        <div class="flex flex-col items-center font-narrow text-ink-dim">
          <div class="w-2.5 h-40 p-0.5 flex items-end bg-well shadow-shallow">
            <span
              class="w-full bg-ink-dim"
              :style="{ height: `${smoothThrottle}%` }"
            />
          </div>
          <span class="text-[10px] pt-2">ACT</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import useGameStore from '@/stores/gameState.ts';
import VerticalSlider from '../form/VerticalSlider.vue';
import MenuBar from '../form/MenuBar.vue';
import type { Menu } from '../form/MenuSetup';
import { storeToRefs } from 'pinia';

const menus: Menu[] = [{ label: 'File' }, { label: 'Edit' }, { label: 'View' }, { label: 'Help' }];

const gameStore = useGameStore();
const { throttleDemand } = storeToRefs(gameStore);
const smoothThrottle = computed(() => {
  return Math.round(gameStore.player.throttle);
})
</script>
