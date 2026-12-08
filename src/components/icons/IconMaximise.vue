<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 8 8"
    shape-rendering="crispEdges"
    fill="currentColor"
    fill-rule="evenodd"
  >
    <path d="M0 0h8v8H0zM1 2v5h6V2z" />
  </svg>
</template>
<script setup lang="ts">
withDefaults(defineProps<{ size?: number }>(), { size: 10 });
</script>
