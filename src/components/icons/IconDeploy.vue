<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 8 8"
    shape-rendering="crispEdges"
    fill="currentColor"
  >
    <path d="M0 0h8v1H0zM3 2h2v3H3zM1 5h6v1H1zM2 6h4v1H2zM3 7h2v1H3z" />
  </svg>
</template>
<script setup lang="ts">
withDefaults(defineProps<{ size?: number }>(), { size: 10 });
</script>
