<template>
  <div>
    <p>menu here</p>
    <div class="fieldset m-px relative p-4">
      <p class="absolute -top-2 left-2 bg-face text-xs px-1 font-ui font-semibold">Main engine</p>
      <div class="flex gap-2">
        <VerticalSlider label="ORD" />
        <div class="flex flex-col items-center font-narrow text-ink-dim">
          <div class="w-2.5 h-40 p-0.5 flex items-end bg-well shadow-shallow">
            <span class="w-full bg-ink-dim" :style="{ height: `${act}%` }" />
          </div>
          <span class="text-[10px] pt-2">ACT</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import VerticalSlider from '../form/VerticalSlider.vue';
const act = ref<number>(45);
</script>
