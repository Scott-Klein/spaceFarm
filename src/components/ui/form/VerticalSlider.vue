<template>
  <div class="grid grid-cols-[auto_auto] gap-x-2 justify-start font-narrow text-ink-dim">
    <div class="flex flex-col justify-between font-semibold text-[9px]">
      <span v-for="n in [100, 75, 50, 25, 0]" :key="n" class="h-0 flex items-center justify-end">
        {{ n }}
      </span>
    </div>
    <div
      class="bg-well shadow-sunken h-40 w-3.5 justify-self-center relative touch-none"
      @pointerdown="onDown"
      @pointermove="onMove"
    >
      <div
        class="absolute left-1/2 -translate-x-1/2 translate-y-1/2 bg-face w-8 h-3.5 shadow-raised"
        :style="{ bottom: `${model}%` }"
      />
    </div>
    <div class="col-start-2 justify-self-center text-[10px] pt-2">{{ label }}</div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ label: string }>();
const model = defineModel<number>({ default: 0 });

const setFromY = (el: HTMLElement, clientY: number) => {
  const r = el.getBoundingClientRect();
  const v = ((r.bottom - clientY) / r.height) * 100;
  model.value = Math.min(100, Math.max(0, v));
}

const onDown = (e: PointerEvent) => {
  const el = e.currentTarget as HTMLElement;
  el.setPointerCapture(e.pointerId);
  setFromY(el, e.clientY);
}

const onMove = (e: PointerEvent) => {
  const el = e.currentTarget as HTMLElement;
  if (el.hasPointerCapture(e.pointerId)) setFromY(el, e.clientY);
}
</script>
