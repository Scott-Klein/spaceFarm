<template>
  <div class="bg-well shadow-sunken p-0.5 mt-px">
    <table class="w-full table-fixed border-separate border-spacing-0">
      <thead class="uppercase font-semibold font-narrow">
        <tr>
          <th
            class="bg-face relative select-none shadow-raised h-4.75 px-1.25 font-narrow font-semibold text-[10px] leading-3 tracking-[.06em] uppercase"
            :class="{ 'cursor-pointer': c.sort }"
            @click="toggleSort(c)"
            v-for="c in columns"
            :key="c.header"
            :style="c.width ? { width: `${c.width}px` } : undefined"
          >
            {{ c.header }}
            <span class="absolute top-0 -right-1 cursor-col-resize opacity-0">||</span>
          </th>
        </tr>
      </thead>
      <tbody class="font-ui text-xs">
        <tr
          v-for="row in sortedRows"
          :key="row.key"
          :class="{ 'bg-aux text-select-ink': row.key === selected }"
          @click="selected = row.key"
          @contextmenu.prevent.stop="onContextMenu($event, row)"
        >
          <td v-for="col in columns" :key="col.header" class="px-1.25 py-px truncate">
            {{ col.cell(row) }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts" generic="T extends { key: string }">
import { computed, ref } from 'vue';
import type { TableColumn } from './TableSetup';

const props = defineProps<{
  columns: TableColumn<T>[];
  rows: T[];
}>();

const emit = defineEmits<{
  rowContextmenu: [event: MouseEvent, row: T];
}>();

/** Key of the selected row, or null. */
const selected = defineModel<string | null>('selected', { default: null });

// Sort state lives here rather than on the column config, and rows are never
// sorted in place: the engine replaces the row array every frame.
const sortHeader = ref<string | null>(null);
const sortDir = ref<1 | -1>(1);

const toggleSort = (column: TableColumn<T>) => {
  if (!column.sort) return;
  if (sortHeader.value === column.header) {
    sortDir.value = sortDir.value === 1 ? -1 : 1;
  } else {
    sortHeader.value = column.header;
    sortDir.value = 1;
  }
};

const sortedRows = computed((): T[] => {
  const fn = props.columns.find((c) => c.header === sortHeader.value)?.sort;
  if (!fn) return props.rows;
  return [...props.rows].sort((a, b) => sortDir.value * fn(a, b));
});

// Right-click selects the row too, like a Win95 list view.
const onContextMenu = (event: MouseEvent, row: T) => {
  selected.value = row.key;
  emit('rowContextmenu', event, row);
};
</script>
