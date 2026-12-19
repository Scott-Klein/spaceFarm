<template>
  <div>
    <p>menu here</p>
    <div class="fieldset m-px relative p-4">
      <p class="absolute -top-2 left-2 bg-face text-xs px-1 font-ui font-semibold">Main engine</p>
      <VerticalSlider label="ORD"/>
      <p>actual thrust</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import VerticalSlider from '../form/VerticalSlider.vue';
</script>
