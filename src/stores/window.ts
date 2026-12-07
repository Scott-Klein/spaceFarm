import { defineStore } from 'pinia';
import { markRaw, ref, type Component } from 'vue';
import WindowDrones from '@/components/ui/windows/WindowDrones.vue';
export interface Window {
  title: string;
  component: Component;
  props: Record<string, unknown>;
  x: number;
  y: number;
  width: number;
  height: number;
  open: boolean;
}

type windowTypes = 'DRONE';

const useWindowStore = defineStore('windowStore', () => {
  const windows = ref<Record<windowTypes, Window>>({
    DRONE: {
      title: 'Drones',
      component: markRaw(WindowDrones),
      props: {},
      x: 50,
      y: 50,
      width: 500,
      height: 500,
      open: true,
    },
  });

  return {
    windows,
  };
});

export default useWindowStore;
