<template>
  <div class="bg-well shadow-sunken p-0.5 mt-px">
    <table class="w-full border-separate border-spacing-0">
      <thead ref="table" class="uppercase font-semibold font-narrow">
        <tr>
          <th
            class="bg-face relative select-none shadow-raised h-4.75 px-1.25 font-narrow font-semibold text-[10px] leading-3 tracking-[.06em] uppercase"
            :class="{ 'cursor-pointer': c.sort }"
            @click="c.sort?.sortable && triggerSort(c)"
            v-for="c in columns"
            :key="c.header"
            :style="{ width: `${c.width}px` }"
          >
            {{ c.header }}
            <span class="absolute top-0 -right-1 cursor-col-resize opacity-0">||</span>
          </th>
        </tr>
      </thead>
      <tbody class="font-ui text-xs">
        <tr v-for="row in rows" :key="row.key">
          <td v-for="col in columns" :key="col.header">{{  row.display }}</td>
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
export interface SortableConfig<T> {
  sortable: boolean;
  sortFunc: (a: T, b: T) => number;
  direction?: 'ASC' | 'DESC';
}
export interface TableColumn<T> {
  header: string;
  width: number;
  sort?: SortableConfig<T>;
}

export interface DroneData {
  unit: string;
  distance: string;
  state: string;
  class: string;
}

const table = ref<HTMLElement | null>(null);
const columns = ref<TableColumn<DroneData>[]>([
  { header: 'unit', width: 50 },
  {
    header: 'distance',
    width: 150,
    sort: {
      sortable: true,
      sortFunc: (a, b) => parseFloat(a.distance) - parseFloat(b.distance),
    },
  },
  { header: 'state', width: 50 },
  { header: 'class', width: 50 },
]);

const rows = ref<DroneData[]>([
  { unit: 'Test', distance: '13.1 KM', state: 'Mining', class: 'hx-01' },
  { unit: 'Test-1', distance: '43.1 KM', state: 'Mining', class: 'hx-02' },
]);

const triggerSort = (column: TableColumn<DroneData>) => {
  if (!column.sort) return;
  const fn = column.sort.sortFunc;

  column.sort.direction = column.sort.direction === 'ASC' ? 'DESC' : 'ASC';

  if (column.sort.direction === 'ASC') {
    rows.value.sort(fn);
  } else {
    rows.value.sort((a, b) => -fn(a, b));
  }
};

const tableUsableWidth = ref<number>(150);
onMounted(() => {
  if (table.value instanceof HTMLElement) {
    tableUsableWidth.value = table.value.clientWidth;
    const base = Math.floor(tableUsableWidth.value / columns.value.length);
    const rem = tableUsableWidth.value % columns.value.length;

    columns.value.forEach((col, i) => {
      col.width = base + (i < rem ? 1 : 0);
    });
  }
});
</script>
