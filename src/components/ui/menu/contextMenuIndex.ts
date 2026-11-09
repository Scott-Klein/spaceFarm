import useUiStore from '@/stores/ui.ts';

export interface ContextMenu {
  click: () => void;
  label: string;
}


const useContextMenus = () => {
  const uiStore = useUiStore();
  const asteroidMenuItems: ContextMenu[] = [
    { click: () => uiStore.selectMenuItem('Align'), label: 'Align to' },
    { click: () => {}, label: 'Orbit' },
  ];

  const droneMenuItems = [
    { click: () => { }, label: 'Launch' },
    { click: () => { }, label: 'Recover'}
  ]
  return {
    asteroidMenuItems,
    droneMenuItems
  }
};


export default useContextMenus;