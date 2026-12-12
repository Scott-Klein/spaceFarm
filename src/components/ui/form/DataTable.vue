<template>
  <div class="bg-well shadow-sunken p-0.5 mt-px">
    <table class="w-full border-separate border-spacing-0">
      <thead ref="table" class="uppercase font-semibold font-narrow">
        <tr>
          <th
            class="bg-face select-none shadow-raised h-4.75 px-1.25 font-narrow font-semibold text-[10px] leading-3 tracking-[.06em] uppercase"
            v-for="c in columns"
            :key="c.header"
            :style="{ width: `${c.width}px` }"
          >
            {{ c.header }}
          </th>
        </tr>
      </thead>
      <tbody class="font-ui text-xs">
        <tr v-for="row in rows" :key="row.unit">
          <td class="px-1.25 py-px">{{ row.unit }}</td>
          <td class="px-1.25 py-px">{{ row.distance }}</td>
          <td class="px-1.25 py-px">{{ row.state }}</td>
          <td class="px-1.25 py-px">{{ row.class }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';

export interface TableColumn {
  header: string;
  width: number;
}

export interface DroneData {
  unit: string;
  distance: string;
  state: string;
  class: string;
}

const table = ref<HTMLElement | null>(null);
const columns = ref<TableColumn[]>([
  { header: 'unit', width: 50 },
  { header: 'distance', width: 150 },
  { header: 'state', width: 50 },
  { header: 'class', width: 50 },
]);

const rows = ref<DroneData[]>([
  { unit: 'Test', distance: '13.1 KM', state: 'Mining', class: 'hx-01' },
]);

const debugWidth = ref<number>(150);
onMounted(() => {
  if (table.value instanceof HTMLElement) {
    debugWidth.value = table.value.clientWidth;
    const base = Math.floor(debugWidth.value / columns.value.length);
    const rem = debugWidth.value % columns.value.length;

    columns.value.forEach((col, i) => {
      col.width = base + (i < rem ? 1 : 0);
    });
  }
});
</script>
