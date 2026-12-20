<template>
  <div
    class="bg-face shadow-raised p-0.75 text-ink w-40 cursor-pointer pointer-events-auto"
    @click="emit('restore')"
  >
    <WindowTitleBar :title="title" :ui="ui">
      <button class="btn-sm" aria-label="Restore"><IconMaximise :size="9" /></button>
      <button class="btn-sm ml-0.5" aria-label="Close" @click.stop="emit('close')">
        <IconClose :size="8" />
      </button>
    </WindowTitleBar>
  </div>
</template>

<script setup lang="ts">
import IconClose from '@/components/icons/IconClose.vue';
import IconMaximise from '@/components/icons/IconMaximise.vue';
import WindowTitleBar from './WindowTitleBar.vue';

defineProps<{ title: string; ui: 'green' | 'blue' }>();
const emit = defineEmits(['restore', 'close']);
</script>
