<template>
  <div class="text-xs font-ui w-66 select-none">
    <MenuBar :menus="menus" />

    <div class="fieldset m-px mt-3 relative p-2 pt-3 grid gap-2">
      <p class="absolute -top-2 left-2 bg-face px-1 font-semibold">Formation</p>

      <div class="flex items-center justify-between">
        <span class="text-ink-dim">Leader</span>
        <span>Your ship</span>
      </div>

      <div class="grid grid-cols-3 gap-0.5">
        <button
          v-for="s in SHAPE_NAMES"
          :key="s"
          class="btn-lg justify-center"
          :class="{ 'shadow-pressed! bg-well!': shape === s }"
          :aria-pressed="shape === s"
          @click="shape = s"
        >
          {{ s }}
        </button>
      </div>

      <div class="flex justify-between">
        <svg viewBox="-100 -100 200 200" class="size-44 bg-well shadow-sunken">
          <g v-for="(slot, i) in slots" :key="i" :transform="`translate(${slot.x} ${slot.y})`">
            <rect
              x="-9" y="-9" width="18" height="18"
              class="fill-none stroke-ink-dim"
              :stroke-dasharray="rowOf(members[i])?.state === 'HOLDING' ? undefined : '3 3'"
            />
            <text
              :x="i % 2 ? 12 : -12" y="4" font-size="11"
              :text-anchor="i % 2 ? 'start' : 'end'"
              class="fill-ink-dim font-mono"
            >
              {{ i + 1 }}
            </text>
          </g>
          <path
            d="M0 -13 L7 10 L0 6 L-7 10 Z"
            class="fill-ink"
            :transform="`rotate(${heading})`"
          />
          <path
            v-for="ship in ships"
            :key="ship.key"
            d="M0 -8 L4.5 6 L0 3.5 L-4.5 6 Z"
            :class="[
              ship.key === selectedKey ? 'stroke-select-ink' : 'stroke-none',
              stateOf(ship) === 'HOLDING' ? 'fill-select' : 'fill-ink-dim',
            ]"
            :transform="`translate(${ship.x} ${ship.y}) rotate(${ship.angle})`"
            @contextmenu.prevent.stop="openShipMenu($event, ship.key)"
          />
        </svg>
        <VerticalSlider v-model="spacing" label="GAP" class="mr-2" />
      </div>

      <div class="flex items-center gap-1">
        <button class="btn-lg" aria-label="Turn leader left" @click="turnLeader(-45)">◄</button>
        <button class="btn-lg" aria-label="Turn leader right" @click="turnLeader(45)">►</button>
        <span class="text-ink-dim pl-1">Try a turn</span>
        <span class="ml-auto font-mono">{{ headingLabel }}</span>
      </div>
    </div>

    <label class="flex items-center gap-1.5 px-1 py-1.5">
      <input v-model="joinOnLaunch" type="checkbox" class="peer sr-only" />
      <span class="size-3.5 bg-well shadow-sunken grid place-items-center text-[10px] leading-none outline-ink peer-focus-visible:outline peer-focus-visible:outline-dotted">
        {{ joinOnLaunch ? '✓' : '' }}
      </span>
      Drones join when launched
    </label>

    <div class="flex gap-0.5">
      <button class="btn-lg" :disabled="members.length === ships.length" @click="formUpAll">
        Form up all
      </button>
      <button class="btn-lg" :disabled="!members.length" @click="breakAll">Break all</button>
    </div>

    <DataTable
      :columns="columns"
      :rows="rows"
      @selected-row="selectedKey = $event"
      @row-contextmenu="(event, row) => openShipMenu(event, row.key)"
    />
    <p class="px-1 py-0.5 text-ink-dim">{{ statusLine }}</p>

    <Teleport to="body">
      <div
        v-if="menu && menuItems.length"
        ref="menuEl"
        class="fixed z-1001"
        :style="{ left: `${menu.x}px`, top: `${menu.y}px` }"
        @contextmenu.prevent
      >
        <ContextMenuItems :items="menuItems" @pick="pick" />
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import type { DroneState } from '@/types/game';
import type { Menu } from '../form/MenuSetup';
import type { TableColumn } from '../form/TableSetup';
import type { ContextMenuItem } from './ContextMenu/ContextMenu';
import ContextMenuItems from './ContextMenu/ContextMenuItems.vue';
import DataTable from '../form/DataTable.vue';
import MenuBar from '../form/MenuBar.vue';
import VerticalSlider from '../form/VerticalSlider.vue';
import { shortId } from './DroneTableSetup';
import { JOB_SECONDS, SHAPE_NAMES, useFormationMock, type ShipState } from './formationMock';

const props = defineProps<{ launchedDrones: DroneState[] }>();

const {
  ships, members, slots, rows, shape, spacing, joinOnLaunch, heading, stateOf,
  formUp, breakOff, formUpAll, breakAll, moveToSlot, giveJob, turnLeader,
} = useFormationMock(() => props.launchedDrones.map((d) => d.key));

const selectedKey = ref<string | null>(null);

const rowOf = (key: string) => rows.value.find((r) => r.key === key);

type Row = { key: string; slot: number | null; state: ShipState };
const columns: TableColumn<Row>[] = [
  { header: 'slot', cell: (r) => r.slot ?? '-', sort: (a, b) => (a.slot ?? 99) - (b.slot ?? 99) },
  { header: 'track', cell: (r) => shortId(r.key) },
  { header: 'state', cell: (r) => r.state, sort: (a, b) => a.state.localeCompare(b.state) },
];

const headingLabel = computed(() => {
  const h = ((Math.round(heading.value) % 360) + 360) % 360;
  return `HDG ${String(h).padStart(3, '0')}`;
});

const statusLine = computed(() => {
  if (!ships.value.length) return 'No drones launched';
  if (!members.value.length) return 'No ships in formation';
  const holding = rows.value.filter((r) => r.state === 'HOLDING').length;
  return `${holding} of ${members.value.length} holding formation`;
});

type MenuButton = Extract<ContextMenuItem, { type: 'BUTTON' }>;
const button = (label: string, onClick: () => void): MenuButton => ({ type: 'BUTTON', label, onClick });
const ticked = (on: boolean, label: string) => `${on ? '✓' : '\u2003'} ${label}`;

const menus = computed((): Menu[] => [
  {
    label: 'Formation',
    items: [
      button('Form up all', formUpAll),
      button('Break all', breakAll),
      { type: 'DIVIDER' },
      button(ticked(joinOnLaunch.value, 'Drones join when launched'), () => {
        joinOnLaunch.value = !joinOnLaunch.value;
      }),
    ],
  },
  {
    label: 'Shape',
    items: SHAPE_NAMES.map((s) =>
      button(ticked(shape.value === s, s), () => { shape.value = s; }),
    ),
  },
]);

const shipMenu = (key: string): ContextMenuItem[] => {
  const ship = rowOf(key);
  if (!ship) return [];
  if (ship.state === 'FREE') return [button('Form up', () => formUp(key))];

  const items: ContextMenuItem[] = [button('Break formation', () => breakOff(key))];
  if (members.value.length > 1) {
    items.push({
      type: 'SUBMENU',
      label: 'Move to slot',
      children: members.value.map((_, i) =>
        button(ticked(ship.slot === i + 1, `${i + 1}`), () => moveToSlot(key, i)),
      ),
    });
  }
  items.push({ type: 'DIVIDER' });
  items.push(
    ship.state === 'AWAY'
      ? button('Return to formation', () => giveJob(key, 0))
      : button(`Other order (${JOB_SECONDS}s)`, () => giveJob(key)),
  );
  return items;
};

const menu = ref<{ key: string; x: number; y: number } | null>(null);
const menuItems = computed(() => (menu.value ? shipMenu(menu.value.key) : []));
const menuEl = ref<HTMLElement>();

const openShipMenu = (event: MouseEvent, key: string) => {
  menu.value = { key, x: event.clientX, y: event.clientY };
};

const pick = (item: MenuButton) => {
  item.onClick('');
  menu.value = null;
};

const onPointerDown = (ev: PointerEvent) => {
  if (!menuEl.value?.contains(ev.target as Node)) menu.value = null;
};
const onKeydown = (ev: KeyboardEvent) => {
  if (ev.key === 'Escape') menu.value = null;
};
onMounted(() => {
  window.addEventListener('pointerdown', onPointerDown, true);
  window.addEventListener('keydown', onKeydown);
});
onBeforeUnmount(() => {
  window.removeEventListener('pointerdown', onPointerDown, true);
  window.removeEventListener('keydown', onKeydown);
});
</script>
