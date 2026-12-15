<template>
  <ul class="bg-face shadow-raised p-0.75 min-w-24 font-ui text-xs text-ink select-none whitespace-nowrap">
    <template v-for="(item, i) in items" :key="i">
      <li v-if="item.type === 'DIVIDER'"><HorizontalSeparator /></li>
      <li
        v-else-if="item.type === 'SUBMENU'"
        class="relative"
        @mouseenter="openSub = i"
        @mouseleave="openSub = null"
      >
        <div
          class="flex justify-between gap-3 px-2 py-0.5 cursor-default"
          :class="{ 'bg-select text-select-ink': openSub === i }"
        >
          {{ item.label }}<span>▸</span>
        </div>
        <ContextMenuItems
          v-if="openSub === i"
          class="absolute left-full -top-0.75"
          :items="item.children"
          @pick="emit('pick', $event)"
        />
      </li>
      <li
        v-else
        class="px-2 py-0.5 cursor-pointer hover:bg-select hover:text-select-ink"
        @click="emit('pick', item)"
      >
        {{ item.label }}
      </li>
    </template>
  </ul>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { ContextMenuItem } from '@/components/ui/windows/ContextMenu/ContextMenu.ts';
import HorizontalSeparator from '@/components/ui/form/HorizontalSeparator.vue';

defineProps<{ items: ContextMenuItem[] }>();
const emit = defineEmits<{ pick: [item: Extract<ContextMenuItem, { type: 'BUTTON' }>] }>();

/** Index of the submenu under the cursor. Kept per list, so nested submenus don't all open together. */
const openSub = ref<number | null>(null);
</script>
