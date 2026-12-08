<template>
  <div
    ref="frame"
    class="bg-face shadow-raised text-white inline-block pointer-events-auto"
    :style="{ transform: `translate(${mouseX}px,${mouseY}px)` }"
  >
    <div class="flex justify-between bg-green-800 p-1" @pointerdown="startDrag">
      <div>I</div>
      <div class="select-none">{{ title }}</div>
      <div><PhX @click="close"/></div>
    </div>
    <div class="p-4">
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onUnmounted } from 'vue';
import { PhX } from '@phosphor-icons/vue';
defineProps<{title: string}>();
const mouseX = ref<number>(0);
const mouseY = ref<number>(0);
const frame = ref<HTMLElement>();
const grabOffset = ref<[number, number]>([0, 0]);
const emit = defineEmits(['close'])

const close = () => {
  emit('close')
}

const pointerMove = (ev: PointerEvent) => {
  const offSet = [ev.clientX, ev.clientY];

  const result = [offSet[0] - grabOffset.value[0], offSet[1] - grabOffset.value[1]];
  mouseX.value = result[0];
  mouseY.value = result[1];
}

const endDrag = (_ev:PointerEvent) => {
  document.removeEventListener('pointermove', pointerMove);
}

const startDrag = (ev:PointerEvent) => {
  const rect = frame.value?.getBoundingClientRect();
  if(!rect) return;
  grabOffset.value = [ev.clientX - rect.x, ev.clientY - rect.y];
  document.addEventListener('pointermove', pointerMove);
  document.addEventListener('pointerup', endDrag)
}


onUnmounted(() => {
  document.removeEventListener('pointermove',pointerMove);
  document.removeEventListener('pointerup', endDrag);
})
</script>
