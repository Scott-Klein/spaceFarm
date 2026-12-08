<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 8 8"
    shape-rendering="crispEdges"
    fill="currentColor"
  >
    <path d="M0 0h8v1H0zM3 2h2v1H3zM2 3h4v1H2zM1 4h6v1H1zM3 5h2v3H3z" />
  </svg>
</template>
<script setup lang="ts">
withDefaults(defineProps<{ size?: number }>(), { size: 10 });
</script>
