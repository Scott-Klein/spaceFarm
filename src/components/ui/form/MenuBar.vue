<template>
  <div>
    <div class="font-ui font-light text-ink flex gap-2.5 px-1 py-0.5">
      <MenuItem
        v-for="menu in menus"
        :key="menu.label"
        :menu="menu"
        :open="openLabel === menu.label"
        @update:open="openLabel = $event ? menu.label : null"
      />
    </div>
    <HorizontalSeparator />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import HorizontalSeparator from './HorizontalSeparator.vue';
import MenuItem from './MenuItem.vue';
import type { Menu } from './MenuSetup';

defineProps<{ menus: Menu[] }>();

//only one menu is open at a time
const openLabel = ref<string | null>(null);
</script>
