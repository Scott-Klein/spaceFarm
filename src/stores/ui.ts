import { ref } from 'vue';
import { defineStore } from 'pinia';
import type { Vec2 } from '@babylonjs/lite';
import type { ActionType, ManeuverType, Marker } from '@/types/game';
import useGameStore from './gameState';

const useUiStore = defineStore('ui', () => {
  const gameState = useGameStore();
  const contextMenuOpen = ref<boolean>(false);
  const contextMenuCords = ref<Vec2>({ x: 0, y: 0 });
  const menuMarker = ref<Marker | null>(null);

  const openMenu = (event: MouseEvent, marker: Marker) => {
    menuMarker.value = marker;
    contextMenuCords.value = { x: event.clientX, y: event.clientY };
    contextMenuOpen.value = true;
  };

  const closeMenu = () => {
    contextMenuOpen.value = false;
    menuMarker.value = null;
  };

  const selectManeuver = (command: ManeuverType) => {
    if (menuMarker.value) gameState.pushManeuver(menuMarker.value.key, command);
    contextMenuOpen.value = false;
  };

  const selectAction = (command: ActionType) => {
    if (menuMarker.value) gameState.pushAction(menuMarker.value.key, command);
    contextMenuOpen.value = false;
  };

  

  return {
    contextMenuOpen,
    contextMenuCords,
    openMenu,
    closeMenu,
    menuMarker,
    selectManeuver,
    selectAction,
  };
});

export default useUiStore;
