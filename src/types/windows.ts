import { markRaw, type Component } from "vue";
import WindowDrones from '@/components/ui/windows/WindowDrones.vue';
import WindowOverview from "@/components/ui/windows/WindowOverview.vue";
import WindowEngine from "@/components/ui/windows/WindowEngine.vue";
import WindowFormation from "@/components/ui/windows/WindowFormation.vue";

export interface Window {
  id: string;
  title: string;
  type: windowTypes;
  component: Component;
  props: Record<string, unknown>;
  open: boolean;
  minimised?: boolean;
  ui: 'green' | 'blue';
}

export const WINDOW_TYPES = ['DRONE', 'OVERVIEW', 'THRUST', 'FORMATION'] as const;

export type windowTypes = (typeof WINDOW_TYPES)[number];

export const defaultWindows: Record<windowTypes, Window> = {
  DRONE: {
    id: 'changeme',
    title: 'Drones',
    type: 'DRONE',
    component: markRaw(WindowDrones),
    props: {},
    ui: 'green',
    open: true,
  },
  OVERVIEW: {
    id: 'overview',
    title: 'Overview',
    type: 'OVERVIEW',
    component: markRaw(WindowOverview),
    props: {},
    ui: 'green',
    open: true
  },
  THRUST: {
    id: 'thrust',
    title: 'Main Engine',
    type: 'THRUST',
    component: markRaw(WindowEngine),
    props: {},
    ui: 'blue',
    open: true
  },
  FORMATION: {
    id: 'formation',
    title: 'Formations',
    type: 'FORMATION',
    component: markRaw(WindowFormation),
    props: {},
    ui: 'blue',
    open: true
  }
};

