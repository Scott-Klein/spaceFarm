<template>
  <div class="flex">
    <button ref="buttonEl" @click="toggle">
      <u class="underline-offset-2">{{ menu.label[0] }}</u>{{ menu.label.slice(1) }}
    </button>
    <Teleport v-if="open && menu.items?.length" to="body">
      <div
        ref="dropdownEl"
        class="fixed z-1001"
        :style="{ left: `${position.x}px`, top: `${position.y}px` }"
        @contextmenu.prevent
      >
        <ContextMenuItems :items="menu.items" @pick="pick" />
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import ContextMenuItems from '../windows/ContextMenu/ContextMenuItems.vue';
import type { ContextMenuItem } from '../windows/ContextMenu/ContextMenu';
import type { Menu } from './MenuSetup';

const props = defineProps<{ menu: Menu }>();
const open = defineModel<boolean>('open', { default: false });

const buttonEl = ref<HTMLElement>();
const dropdownEl = ref<HTMLElement>();
const position = ref({ x: 0, y: 0 });

const toggle = () => {
  if (!props.menu.items?.length) return;
  const rect = buttonEl.value!.getBoundingClientRect();
  position.value = { x: rect.left, y: rect.bottom };
  open.value = !open.value;
};

const pick = (item: Extract<ContextMenuItem, { type: 'BUTTON' }>) => {
  item.onClick('');
  open.value = false;
};

const onPointerDown = (ev: PointerEvent) => {
  const target = ev.target as Node;
  if (!open.value || buttonEl.value?.contains(target) || dropdownEl.value?.contains(target)) return;
  open.value = false;
};

const onKeydown = (ev: KeyboardEvent) => {
  if (open.value && ev.key === 'Escape') open.value = false;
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
