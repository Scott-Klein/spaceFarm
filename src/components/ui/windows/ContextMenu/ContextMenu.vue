<template>
  <div
    v-if="items.length"
    ref="el"
    class="fixed pointer-events-auto"
    :style="{ left: `${contextMenu.x}px`, top: `${contextMenu.y}px` }"
    @contextmenu.prevent
  >
    <ContextMenuItems :items="items" @pick="pick" />
  </div>
</template>
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import {
  MENUS,
  resolveMenu,
  type ContextMenu,
  type ContextMenuItem,
} from '@/components/ui/windows/ContextMenu/ContextMenu.ts';



import ContextMenuItems from './ContextMenuItems.vue';
import useWindowStore from '@/stores/window.ts';

const props = defineProps<{ contextMenu: ContextMenu }>();
const windowStore = useWindowStore();
const el = ref<HTMLElement>();

// computed, so `when` gates follow live game state while the menu is open
const items = computed(() =>
  resolveMenu(MENUS[props.contextMenu.target.kind], props.contextMenu.target),
);

const pick = (item: Extract<ContextMenuItem, { type: 'BUTTON' }>) => {
  item.onClick(props.contextMenu.target.key);
  windowStore.closeContext();
};

// capture phase, so a click still closes the menu when its target stops propagation
const onPointerDown = (ev: PointerEvent) => {
  if (!el.value?.contains(ev.target as Node)) windowStore.closeContext();
};

const onKeydown = (ev: KeyboardEvent) => {
  if (ev.key === 'Escape') windowStore.closeContext();
};

onMounted(() => {
  window.addEventListener('pointerdown', onPointerDown, true);
  window.addEventListener('keydown', onKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener('pointerdown', onPointerDown, true);
  window.removeEventListener('keydown', onKeydown);
});
</script>
