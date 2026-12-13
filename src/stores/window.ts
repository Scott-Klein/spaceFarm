import { defineStore } from 'pinia';
import { computed, markRaw, ref, type Component } from 'vue';
import WindowDrones from '@/components/ui/windows/WindowDrones.vue';
export interface Window {
  id: string;
  title: string;
  type: windowTypes,
  component: Component;
  props: Record<string, unknown>;
  x: number;
  y: number;
  width: number;
  height: number;
  open: boolean;
}
const defaultWindows: Record<windowTypes, Window> = {
  DRONE: {
      id: 'changeme',
      title: 'Drones',
      type: 'DRONE',
      component: markRaw(WindowDrones),
      props: {},
      x: 50,
      y: 50,
      width: 500,
      height: 500,
      open: true,
    }
}

export const WINDOW_TYPES = ['DRONE'] as const
export type windowTypes = typeof WINDOW_TYPES[number];

const useWindowStore = defineStore('windowStore', () => {
  const windows = ref<Record<string, Window>>({});

  const openWindows = computed((): Window[] => {
    return Object.values(windows.value).filter(t => t.open);
  })

  const close = (win: string) => {
    windows.value[win].open = false;
  };

  const createWindow = (win: windowTypes) => {
    // copy the template so each window is its own object
    const newWindow: Window = { ...defaultWindows[win], id: crypto.randomUUID() };
    windows.value[newWindow.id] = newWindow;
  };

  return {
    close,
    createWindow,
    openWindows,
    windows,
  };
});

export default useWindowStore;
