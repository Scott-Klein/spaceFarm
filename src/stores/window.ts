import { defineStore } from 'pinia';
import { computed, markRaw, ref, type Component } from 'vue';
import WindowDrones from '@/components/ui/windows/WindowDrones.vue';
import useGameStore from './gameState';
export interface Window {
  id: string;
  title: string;
  type: windowTypes;
  component: Component;
  props: Record<string, unknown>;
  open: boolean;
}
export type MenuContext = 'world' | 'droneTable';
interface Gate {
  in?: MenuContext[];
  when?: (t: MenuTarget) => boolean;
}

export interface MenuTarget {
  kind: EntityKind;
  key: string;
  context: MenuContext;
}
export type EntityKind = 'DRONE' | 'ASTEROID';

export type ContextMenuItem =
  | ({ type: 'BUTTON'; label: string; onClick: (key: string) => void } & Gate)
  | ({ type: 'SUBMENU'; label: string; children: ContextMenuItem[] } & Gate)
  | ({ type: 'DIVIDER' } & Gate);

/** The open menu: what was clicked and where. Items are resolved from MENUS at render time. */
export interface ContextMenu {
  target: MenuTarget;
  x: number;
  y: number;
}

export const MENUS: Record<EntityKind, ContextMenuItem[]> = {
  DRONE: [
    { type: 'BUTTON', label: 'Launch', onClick: (t) => useGameStore().pushAction(t, 'LAUNCH') },
    { type: 'BUTTON', label: 'Recover', onClick: (t) => useGameStore().pushManeuver(t, 'RECOVER') },
    { type: 'DIVIDER' },
    { type: 'BUTTON', label: 'Watch', onClick: (t) => useGameStore().pushAction(t, 'WATCH') },
  ],
  ASTEROID: [
    { type: 'BUTTON', label: 'Align to', onClick: (t) => useGameStore().pushManeuver(t, 'ALIGN') },
    { type: 'BUTTON', label: 'Orbit', onClick: (t) => useGameStore().pushManeuver(t, 'ORBIT') },
    { type: 'DIVIDER' },
    { type: 'BUTTON', label: 'Watch', onClick: (t) => useGameStore().pushAction(t, 'WATCH') },
  ],
};

/** Marker labels come from the engine's getLabel(); only these kinds have a menu. */
const KIND_BY_LABEL: Partial<Record<string, EntityKind>> = {
  Drone: 'DRONE',
  Asteroid: 'ASTEROID',
};
export const kindFromLabel = (label: string): EntityKind | undefined => KIND_BY_LABEL[label];

const isVisible = (item: ContextMenuItem, t: MenuTarget) =>
  (!item.in || item.in.includes(t.context)) && (!item.when || item.when(t));

/** Filters items by their gates, then drops empty submenus and leading, trailing or doubled dividers. */
export const resolveMenu = (items: ContextMenuItem[], t: MenuTarget): ContextMenuItem[] => {
  const out: ContextMenuItem[] = [];
  for (const item of items) {
    if (!isVisible(item, t)) continue;
    if (item.type === 'DIVIDER') {
      if (out.length && out[out.length - 1].type !== 'DIVIDER') out.push(item);
    } else if (item.type === 'SUBMENU') {
      const children = resolveMenu(item.children, t);
      if (children.length) out.push({ ...item, children });
    } else {
      out.push(item);
    }
  }
  if (out[out.length - 1]?.type === 'DIVIDER') out.pop();
  return out;
};

const defaultWindows: Record<windowTypes, Window> = {
  DRONE: {
    id: 'changeme',
    title: 'Drones',
    type: 'DRONE',
    component: markRaw(WindowDrones),
    props: {},

    open: true,
  },
};

export const WINDOW_TYPES = ['DRONE'] as const;
export type windowTypes = (typeof WINDOW_TYPES)[number];

const useWindowStore = defineStore('windowStore', () => {
  const windows = ref<Record<string, Window>>({});
  const contextMenu = ref<ContextMenu | null>(null);
  const openWindows = computed((): Window[] => {
    return Object.values(windows.value).filter((t) => t.open);
  });

  const close = (win: string) => {
    windows.value[win].open = false;
  };

  const open = (win: string) => {
    windows.value[win].open = true;
  };

  /** Opens the menu for one entity at the cursor. `context` is where the click happened. */
  const openContext = (
    ev: MouseEvent,
    kind: EntityKind,
    key: string,
    context: MenuContext = 'world',
  ) => {
    contextMenu.value = { target: { kind, key, context }, x: ev.clientX, y: ev.clientY };
  };

  const closeContext = () => {
    contextMenu.value = null;
  };

  const createWindow = (win: windowTypes) => {
    // copy! if we don't copy then you get a nasty bug.
    const newWindow: Window = { ...defaultWindows[win], id: crypto.randomUUID() };
    windows.value[newWindow.id] = newWindow;
  };

  return {
    close,
    open,
    createWindow,
    openContext,
    closeContext,
    openWindows,
    windows,
    contextMenu,
  };
});

export default useWindowStore;
