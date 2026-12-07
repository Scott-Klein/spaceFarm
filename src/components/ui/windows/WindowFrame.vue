<template>
  <div
    ref="frame"
    class="bg-gray-900 text-white outline outline-yellow-500 inline-block"
    :style="{ transform: `translate(${mouseX}px,${mouseY}px)` }"
  >
    <div class="flex justify-between bg-gray-800 p-1" @pointerdown="startDrag">
      <div>I</div>
      <div>{{ mouseX }}</div>
      <div>controlls</div>
    </div>
    <div class="p-4">
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
const mouseX = ref<number>(0);
const mouseY = ref<number>(0);
const frame = ref<HTMLElement>();
const grabOffset = ref<[number, number]>([0, 0]);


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

onMounted(() => {
});

onUnmounted(() => {
  document.removeEventListener('pointermove',pointerMove);
  document.removeEventListener('pointerup', endDrag);
})
</script>
