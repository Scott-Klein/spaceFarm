<template>
  <div
    ref="frame"
    class="bg-face shadow-raised p-[3px] text-ink inline-block pointer-events-auto"
    :style="{ transform: `translate(${mouseX}px,${mouseY}px)` }"
  >
    <div
      class="flex justify-between bg-aux p-0.5 leading-2 text-xs items-start"
      @pointerdown="startDrag"
    >
      <div class="select-none font-narrow text-[10px] translate translate-y-[1px]">{{ title }}</div>
      <div class="flex gap-[2px]">
        <button class="btn-sm" @click="close"><IconMinimise :size="8" /></button>
        <button class="btn-sm" @click="close"><IconMaximise :size="8" /></button>
        <button class="btn-sm" @click="close"><IconClose :size="8" /></button>
      </div>
    </div>
    <div class="p-4">
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onUnmounted } from 'vue';
import IconClose from '@/components/icons/IconClose.vue';
import IconMaximise from '@/components/icons/IconMaximise.vue';
import IconMinimise from '@/components/icons/IconMinimise.vue';
defineProps<{ title: string }>();
const mouseX = ref<number>(0);
const mouseY = ref<number>(0);
const frame = ref<HTMLElement>();
const grabOffset = ref<[number, number]>([0, 0]);
const emit = defineEmits(['close']);

const close = () => {
  emit('close');
};

const pointerMove = (ev: PointerEvent) => {
  const offSet = [ev.clientX, ev.clientY];

  const result = [offSet[0] - grabOffset.value[0], offSet[1] - grabOffset.value[1]];
  mouseX.value = result[0];
  mouseY.value = result[1];
};

const endDrag = (_ev: PointerEvent) => {
  document.removeEventListener('pointermove', pointerMove);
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
</script>
