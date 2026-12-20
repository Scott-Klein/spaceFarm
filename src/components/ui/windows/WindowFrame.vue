<template>
  <div
    ref="frame"
    class="bg-face fixed top-0 left-0 shadow-raised p-0.75 text-ink inline-block pointer-events-auto"
    :style="{ transform: `translate(${mouseX}px,${mouseY}px)` }"
  >
    <WindowTitleBar :title="title" :ui="ui" @pointerdown="startDrag">
      <button class="btn-sm" @pointerdown.stop @click="minimise"><IconMinimise :size="8" /></button>
      <button class="btn-sm" @pointerdown.stop @click="close"><IconMaximise :size="9" /></button>
      <button class="btn-sm ml-0.5" @pointerdown.stop @click="close">
        <IconClose :size="8" />
      </button>
    </WindowTitleBar>
    <slot />
  </div>
</template>

<script setup lang="ts">
import { ref, onUnmounted, computed } from 'vue';
import IconClose from '@/components/icons/IconClose.vue';
import IconMaximise from '@/components/icons/IconMaximise.vue';
import IconMinimise from '@/components/icons/IconMinimise.vue';
import WindowTitleBar from './WindowTitleBar.vue';
const props = defineProps<{ title: string, ui: 'green' | 'blue' }>();
const mouseX = ref<number>(0);
const mouseY = ref<number>(0);
const frame = ref<HTMLElement>();
const grabOffset = ref<[number, number]>([0, 0]);
const emit = defineEmits(['close', 'minimise']);

const windowPos = computed(() => {
  return { x: mouseX.value, y: mouseY.value };
});

const close = () => {
  emit('close');
};

const minimise = () => {
  emit('minimise');
};

const pointerMove = (ev: PointerEvent) => {
  const offSet = [ev.clientX, ev.clientY];

  const result = [offSet[0] - grabOffset.value[0], offSet[1] - grabOffset.value[1]];
  mouseX.value = result[0];
  mouseY.value = result[1];
};

const endDrag = (_ev: PointerEvent) => {
  document.removeEventListener('pointermove', pointerMove);
  document.removeEventListener('pointerup', endDrag);
  localStorage.setItem(`windowPost:${props.title}`, JSON.stringify(windowPos.value));
};

const startDrag = (ev: PointerEvent) => {
  const rect = frame.value?.getBoundingClientRect();
  if (!rect) return;
  grabOffset.value = [ev.clientX - rect.x, ev.clientY - rect.y];
  document.addEventListener('pointermove', pointerMove);
  document.addEventListener('pointerup', endDrag);
};

onUnmounted(() => {
  document.removeEventListener('pointermove', pointerMove);
  document.removeEventListener('pointerup', endDrag);
});

const saved = localStorage.getItem(`windowPost:${props.title}`);
if (saved) {
  const windowPos = JSON.parse(saved) as { x: number; y: number };
  mouseX.value = windowPos.x;
  mouseY.value = windowPos.y;
}
</script>
