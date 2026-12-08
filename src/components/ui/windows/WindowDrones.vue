<template>
  <div class="text-xs">
    <div class="font-ui font-light text-ink text-[9px] flex gap-2.5 px-1 py-0.5">
      <button class="underline-offset-2"><u class="underline-offset-2">F</u>ile</button>
      <button><u class="underline-offset-2">E</u>dit</button>
      <button><u class="underline-offset-2">V</u>iew</button>
      <button><u class="underline-offset-2">U</u>nit</button>
      <button><u class="underline-offset-2">F</u>leet</button>
      <button><u class="underline-offset-2">H</u>elp</button>
    </div>
    <HorizontalSeparator />
    <div class="flex gap-0.5">
      <button class="btn-lg">Deploy</button>
      <button class="btn-lg">Recall</button>
      <button class="btn-lg">Hold</button>
    </div>
  </div>
</template>
<script setup lang="ts">
import HorizontalSeparator from '../form/HorizontalSeparator.vue';
</script>