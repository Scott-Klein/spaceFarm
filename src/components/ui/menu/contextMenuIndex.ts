import useUiStore from '@/stores/ui.ts';

export interface ContextMenu {
  click: () => void;
  label: string;
}

const useContextMenus = () => {
  const uiStore = useUiStore();
  const asteroidMenuItems: ContextMenu[] = [
    { click: () => uiStore.selectManeuver('ALIGN'), label: 'Align to' },
    { click: () => {}, label: 'Orbit' },
    { click: () => uiStore.selectAction('WATCH'), label: 'Watch' },
  ];

  const droneMenuItems = [
    { click: () => uiStore.selectAction('LAUNCH'), label: 'Launch' },
    { click: () => uiStore.selectManeuver('RECOVER'), label: 'Recover' },
    { click: () => uiStore.selectAction('WATCH'), label: 'Watch' },
  ];
  return {
    asteroidMenuItems,
    droneMenuItems,
  };
};

export default useContextMenus;
