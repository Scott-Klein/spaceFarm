<template>
  <div
    class="flex items-center gap-1 h-5 pl-0.75 pr-0.5 text-select-ink select-none"
    :class="{ 'bg-aux': ui === 'green', 'bg-nav': ui === 'blue' }"
  >
    <div class="flex-1 font-narrow font-bold text-xs tracking-[.02em] whitespace-nowrap">
      {{ title }}
    </div>
    <slot />
  </div>
</template>

<script setup lang="ts">
defineProps<{ title: string; ui: 'green' | 'blue' }>();
</script>
